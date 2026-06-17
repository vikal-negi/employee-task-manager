'use client'
import React, { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors, getGoldButton } from "@/utils/glamourTheme";
// Import dummy data as fallback
import {
  sampleCustomerIssueTypes,
  sampleCustomerIssues,
  sampleCustomerOptionTree
} from '@/dummy-data/dashboard/forms-data';



type CustomerTicketFormProps = {
  open?: boolean;
  onClose?: () => void;
  onSwitchType?: (type: 'customer' | 'employee') => void;
};



const CustomerTicketForm = ({ open, onClose, onSwitchType }: CustomerTicketFormProps) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  // Options state - Initialize with dummy data
  const [issueTypeOptions, setIssueTypeOptions] = useState<string[]>(sampleCustomerIssueTypes);
  const [issueOptions, setIssueOptions] = useState<string[]>(sampleCustomerIssues);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const [optionsError, setOptionsError] = useState("");
  const [optionTree, setOptionTree] = useState<{ parent: string; children: string[] }[]>(sampleCustomerOptionTree);



  // Alert state
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState<'success' | 'error' | ''>("");
  const [showAlert, setShowAlert] = useState(false);



  // Form state
  const [form, setForm] = useState({
    email: "",
    issue_type: "",
    issue: "",
    message: ""
  });



  // Validation states
  const [emailError, setEmailError] = useState("");
  const [customerDetails, setCustomerDetails] = useState<{
    name: string;
    email: string;
    phone: string;
  } | null>(null);
  const [fetchingCustomer, setFetchingCustomer] = useState(false);
  const [messageError, setMessageError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [issueTypeError, setIssueTypeError] = useState("");
  const [issueError, setIssueError] = useState("");
  const [formKey, setFormKey] = useState(0);

  // Reliability IDs
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [sessionId, setSessionId] = useState("");

  // Generate IDs for reliability and idempotency
  const generateIds = () => {
    const newSessionId = `sess_tkt_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;
    const newIdempotencyKey = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `idem_tkt_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;

    setSessionId(newSessionId);
    setIdempotencyKey(newIdempotencyKey);
  };

  useEffect(() => {
    generateIds();
  }, [formKey]);



  // Local open state for uncontrolled usage---
  const [showForm, setShowForm] = useState(false);
  const isOpen = open !== undefined ? open : showForm;



  // Auto-hide alert after 5 seconds
  useEffect(() => {
    if (showAlert) {
      const timer = setTimeout(() => {
        setShowAlert(false);
        setAlertMessage("");
        setAlertType("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showAlert]);



  // Fetch options from API on mount
  useEffect(() => {
    setOptionsLoading(true);
    setOptionsError("");
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/helpdesk/customer/options`)
      .then(res => res.json())
      .then((data: unknown) => {
        // Handle both legacy flat schema and new hierarchical schema
        // Legacy expected: [{ option_label: "type"|"issue", list_label: string }]
        // New schema example: [{ type: "parent", label: string, children: [{ label: string }, ...] }]
        if (Array.isArray(data) && data.length > 0 && (data[0] as Record<string, unknown>).type === "parent") {
          const tree = (data as Array<{ label?: string; children?: Array<{ label?: string } | string> }>)
            .map((node) => ({
              parent: String(node.label || "").trim(),
              children: Array.isArray(node.children)
                ? node.children
                  .map((c) => typeof c === 'string' ? c : String((c as { label?: string }).label || ""))
                  .map((s) => String(s || "").trim())
                  .filter(Boolean)
                : []
            }))
            .filter((n) => n.parent);
          setOptionTree(tree);
          setIssueTypeOptions(tree.map((n) => n.parent));
          // Initialize empty; a separate effect updates issues when issue_type changes
          setIssueOptions([]);
        } else if (Array.isArray(data)) {
          const flat = data as { option_label?: string; list_label: string }[];
          const typeOpts = flat.filter((o) => o.option_label?.toLowerCase() === "type").map((o) => o.list_label);
          const issueOpts = flat.filter((o) => o.option_label?.toLowerCase() === "issue").map((o) => o.list_label);
          setIssueTypeOptions(typeOpts.length > 0 ? typeOpts : sampleCustomerIssueTypes);
          setIssueOptions(issueOpts.length > 0 ? issueOpts : sampleCustomerIssues);
          setOptionTree([]);
        } else {
          // Use dummy data if response format is unexpected
          setOptionTree(sampleCustomerOptionTree);
          setIssueTypeOptions(sampleCustomerIssueTypes);
          setIssueOptions(sampleCustomerIssues);
        }
      })
      .catch(() => {
        setOptionsError("Failed to load options");
        // Use dummy data on error
        setOptionTree(sampleCustomerOptionTree);
        setIssueTypeOptions(sampleCustomerIssueTypes);
        setIssueOptions(sampleCustomerIssues);
      })
      .finally(() => setOptionsLoading(false));
  }, []);

  // When using hierarchical options, update issues when issue_type changes
  useEffect(() => {
    if (optionTree.length === 0) return;
    if (!form.issue_type) {
      setIssueOptions([]);
      return;
    }
    const match = optionTree.find((n) => n.parent.toLowerCase() === form.issue_type.toLowerCase());
    setIssueOptions(match ? match.children : []);
  }, [form.issue_type, optionTree]);



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



  // Fetch customer details by email
  const fetchCustomerDetails = async (email: string) => {
    if (!email.trim()) {
      setCustomerDetails(null);
      return;
    }
    setFetchingCustomer(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/customers/?page=1&size=1000`);
      if (response.ok) {
        const data: unknown = await response.json();
        console.log('Customer API response:', data);
        type ApiCustomer = { email?: unknown; full_name?: unknown; name?: unknown; phone?: unknown };
        const list: ApiCustomer[] = Array.isArray((data as { data?: unknown }).data)
          ? ((data as { data: unknown[] }).data as ApiCustomer[])
          : [];
        const found: ApiCustomer | null = list.find((cust) => String(cust.email ?? '').toLowerCase() === String(email).toLowerCase()) || null;
        console.log('Found customer:', found);
        if (found) {
          const name = String((found.full_name ?? found.name ?? '') as string);
          const emailStr = String((found.email ?? '') as string);
          const phone = String((found.phone ?? '') as string);
          console.log('Customer phone:', phone);
          console.log('Customer phone type:', typeof phone);
          console.log('Customer phone length:', phone ? phone.length : 'undefined');
          setCustomerDetails({
            name,
            email: emailStr,
            phone
          });
          setEmailError("");
        } else {
          setCustomerDetails(null);
          setEmailError("Customer does not exist with this mail id");
        }
      } else {
        setCustomerDetails(null);
        setEmailError("Failed to fetch customer details");
      }
    } catch {
      setCustomerDetails(null);
      setEmailError("Failed to fetch customer details");
    } finally {
      setFetchingCustomer(false);
    }
  };



  const handleEmailBlur = () => {
    if (!form.email.trim()) {
      setEmailError("Email is required.");
      setCustomerDetails(null);
      return;
    }
    // Basic email format check
    if (!form.email.includes("@")) {
      setEmailError("Invalid email format");
      setCustomerDetails(null);
      return;
    }
    fetchCustomerDetails(form.email);
  };



  const handleIssueTypeBlur = () => {
    setIssueTypeError(form.issue_type ? "" : "Issue Type is required.");
  };



  const handleIssueBlur = () => {
    setIssueError(form.issue ? "" : "Issue is required.");
  };



  const handleMessageBlur = () => {
    setMessageError(form.message.trim() === "" ? "Message is required." : "");
  };



  const isFormValid = form.email && customerDetails && form.message && !emailError && !messageError && form.issue_type && form.issue;



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");



    if (!customerDetails) {
      setEmailError("Customer does not exist with this mail id");
      setLoading(false);
      return;
    }



    if (!form.issue_type) {
      setIssueTypeError("Issue Type is required.");
      setLoading(false);
      return;
    }



    if (!form.issue) {
      setIssueError("Issue is required.");
      setLoading(false);
      return;
    }



    try {
      const ticketData = {
        name: customerDetails.name,
        email: customerDetails.email,
        phone: customerDetails.phone,
        issue_type: form.issue_type,
        issue: form.issue,
        device: '',
        severity: '',
        message: form.message,
        status: "New",
        session_id: sessionId,
        idempotency_key: idempotencyKey
      };



      console.log('Submitting ticket with data:', ticketData);
      console.log('Customer details phone:', customerDetails.phone);
      console.log('Ticket data phone:', ticketData.phone);



      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/helpdesk/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticketData),
      });



      if (!response.ok) throw new Error("Failed to submit ticket");

      const responseData = await response.json();
      console.log('Ticket creation response:', responseData);

      setLoading(false);

      // Reset form
      setForm({
        email: "",
        issue_type: "",
        issue: "",
        message: ""
      });
      setCustomerDetails(null);
      setEmailError("");
      setIssueTypeError("");
      setIssueError("");
      setMessageError("");
      setFormKey(prev => prev + 1);

      // Show success alert
      setAlertMessage("Customer ticket created successfully!");
      setAlertType("success");
      setShowAlert(true);
    } catch {
      setLoading(false);
      setError("Failed to submit ticket. Try again.");
    }
  };



  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      {/* Alert */}
      {showAlert && (
        <div className="fixed top-4 right-4 z-50 w-auto max-w-sm">
          <div
            className={`flex items-center p-4 mb-4 rounded-lg shadow-lg transition-all duration-300 ${alertType === 'success'
                ? 'text-green-800 bg-green-50 border border-green-300 dark:bg-gray-800 dark:text-green-400 dark:border-green-800'
                : alertType === 'error'
                  ? 'text-red-800 bg-red-50 border border-red-300 dark:bg-gray-800 dark:text-red-400 dark:border-red-800'
                  : ''
              }`}
            role="alert"
          >
            <svg className="shrink-0 inline w-4 h-4 me-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
            </svg>
            <span className="sr-only">Info</span>
            <div>
              <span className="font-medium">{alertMessage}</span>
            </div>
            <button
              type="button"
              className={`ms-auto -mx-1.5 -my-1.5 rounded-lg focus:ring-2 p-1.5 hover:bg-opacity-80 inline-flex items-center justify-center h-8 w-8 ${alertType === 'success'
                  ? 'bg-green-50 text-green-500 focus:ring-green-400 hover:bg-green-200 dark:bg-gray-800 dark:text-green-400 dark:hover:bg-gray-700'
                  : alertType === 'error'
                    ? 'bg-red-50 text-red-500 focus:ring-red-400 hover:bg-red-200 dark:bg-gray-800 dark:text-red-400 dark:hover:bg-gray-700'
                    : ''
                }`}
              onClick={() => {
                setShowAlert(false);
                setAlertMessage('');
                setAlertType('');
              }}
              aria-label="Close"
            >
              <span className="sr-only">Close</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
              </svg>
            </button>
          </div>
        </div>
      )}



      {/* Trigger button for uncontrolled mode */}
      {open === undefined && (
        <div className="mb-4">
          <button
            onClick={() => setShowForm(true)}
            className="text-white font-medium py-2 px-4 rounded-lg transition-colors"
            style={getGoldButton(theme, "primary")}
          >
            Create Customer Ticket
          </button>
        </div>
      )}



      {/* Main Form (modal) */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]"
            onClick={() => {
              if (onClose) onClose();
              if (open === undefined) setShowForm(false);
            }}
          />
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4"
            onClick={() => {
              if (onClose) onClose();
              if (open === undefined) setShowForm(false);
            }}
          >
            <div
              className="w-full max-w-md bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">
                  Create Support Ticket
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    if (onClose) onClose();
                    if (open === undefined) setShowForm(false);
                  }}
                  className="text-gray-400 dark:text-gray-500 bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100 rounded-lg text-lg sm:text-xl w-8 h-8 flex justify-center items-center"
                  aria-label="Close"
                >
                  <svg className="w-4 sm:w-5 h-4 sm:h-5" aria-hidden="true" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                  </svg>
                </button>
              </div>



              {/* Toggle */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden">
                  <button
                    type="button"
                    className="px-3 py-1.5 text-sm text-white"
                    style={getGoldButton(theme, "primary")}
                  >
                    Customer
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
                    onClick={() => onSwitchType && onSwitchType('employee')}
                  >
                    Employee
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {/* Email Field */}
                <div>
                  <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleEmailBlur}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                  {emailError && (
                    <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium mt-1">
                      {emailError}
                    </div>
                  )}
                  {fetchingCustomer && (
                    <div
                      className="border rounded px-4 py-2 text-sm font-medium mt-1"
                      style={{
                        background: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.1)",
                        borderColor: colors.borderGold,
                        color: colors.iconGold,
                      }}
                    >
                      Fetching customer details...
                    </div>
                  )}
                  {customerDetails && (
                    <div className="bg-green-50 border border-green-200 text-green-600 rounded px-4 py-2 text-sm font-medium mt-1">
                      Customer found: {customerDetails.name}
                    </div>
                  )}
                </div>



                {/* Issue Type Field */}
                <div>
                  <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
                    Issue Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="issue_type"
                    value={form.issue_type}
                    onChange={handleChange}
                    onBlur={handleIssueTypeBlur}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    disabled={optionsLoading || !!optionsError}
                  >
                    <option value="">
                      {optionsLoading ? "Loading..." : optionsError ? "Failed to load" : "Select Issue Type"}
                    </option>
                    {issueTypeOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {issueTypeError && (
                    <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium mt-1">
                      {issueTypeError}
                    </div>
                  )}
                </div>



                {/* Issue Field */}
                <div>
                  <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
                    Issue <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="issue"
                    value={form.issue}
                    onChange={handleChange}
                    onBlur={handleIssueBlur}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    disabled={optionsLoading || !!optionsError}
                  >
                    <option value="">
                      {optionsLoading ? "Loading..." : optionsError ? "Failed to load" : "Select Issue"}
                    </option>
                    {issueOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {issueError && (
                    <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium mt-1">
                      {issueError}
                    </div>
                  )}
                </div>



                {/* Message Field */}
                <div>
                  <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    placeholder="Describe your issue in detail"
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleMessageBlur}
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                  {messageError && (
                    <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium mt-1">
                      {messageError}
                    </div>
                  )}
                </div>



                {/* Submit Button */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  className={`w-full text-white py-2 rounded-lg flex items-center justify-center transition ${loading ? 'cursor-not-allowed' : ''
                    } ${isFormValid && !loading ? '' : 'opacity-50'
                    }`}
                  style={getGoldButton(theme, "primary")}
                  disabled={loading || !isFormValid}
                >
                  {loading ? (
                    <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                    </svg>
                  ) : null}
                  {loading ? 'Submitting...' : 'Submit Ticket'}
                </button>



                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium">
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};



export default CustomerTicketForm;