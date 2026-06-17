"use client";



import React, { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors, getGoldButton } from "@/utils/glamourTheme";
// Import dummy data as fallback
import {
  sampleEmployeeIssueTypes,
  sampleEmployeeIssues,
  sampleEmployeeOptionTree
} from '@/dummy-data/dashboard/forms-data';
import { getAuthHeaders } from "@/utils/api";



type EmployeeTicketFormProps = {
  open?: boolean;
  onClose?: () => void;
  onSwitchType?: (type: "customer" | "employee") => void;
};



const EmployeeTicketForm = ({ open = false, onClose, onSwitchType }: EmployeeTicketFormProps) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  // Options state - Initialize with dummy data
  const [issueTypeOptions, setIssueTypeOptions] = useState<string[]>(sampleEmployeeIssueTypes);
  const [issueOptions, setIssueOptions] = useState<string[]>(sampleEmployeeIssues);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const [optionsError, setOptionsError] = useState("");
  const [optionTree, setOptionTree] = useState<{ parent: string; children: string[] }[]>(sampleEmployeeOptionTree);



  // Alert state
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState<"success" | "error" | "">("");
  const [showAlert, setShowAlert] = useState(false);



  // Form state
  const [form, setForm] = useState({
    employeeId: "",
    issueType: "",
    issue: "",
    message: "",
  });



  // Validation / loading
  const [employeeIdError, setEmployeeIdError] = useState("");
  const [messageError, setMessageError] = useState("");
  const [issueTypeError, setIssueTypeError] = useState("");
  const [issueError, setIssueError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");



  // Employee details
  const [employeeDetails, setEmployeeDetails] = useState<{
    name: string;
    email: string;
    phone: string;
  } | null>(null);
  const [fetchingEmployee, setFetchingEmployee] = useState(false);



  // Fetch options from API on mount
  useEffect(() => {
    if (!open) return;
    setOptionsLoading(true);
    setOptionsError("");
    fetch((process.env.NEXT_PUBLIC_API_URL) + "/api/v1/helpdesk/employee/options", { headers: getAuthHeaders() })
      .then((res) => res.json())
      .then((data: unknown) => {
        // Support hierarchical schema: [{ type: 'parent', label, children: (string|{label})[] }]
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
          // Initialize empty; a separate effect updates issues when issueType changes
          setIssueOptions([]);
        } else if (Array.isArray(data)) {
          const flat = data as { option_label?: string; list_label: string }[];
          const typeOpts = flat.filter((o) => o.option_label?.toLowerCase() === "type").map((o) => o.list_label);
          const issueOpts = flat.filter((o) => o.option_label?.toLowerCase() === "issue").map((o) => o.list_label);
          setIssueTypeOptions(typeOpts.length > 0 ? typeOpts : sampleEmployeeIssueTypes);
          setIssueOptions(issueOpts.length > 0 ? issueOpts : sampleEmployeeIssues);
          setOptionTree([]);
        } else {
          // Use dummy data if response format is unexpected
          setOptionTree(sampleEmployeeOptionTree);
          setIssueTypeOptions(sampleEmployeeIssueTypes);
          setIssueOptions(sampleEmployeeIssues);
        }
      })
      .catch(() => {
        setOptionsError("Failed to load options");
        // Use dummy data on error
        setOptionTree(sampleEmployeeOptionTree);
        setIssueTypeOptions(sampleEmployeeIssueTypes);
        setIssueOptions(sampleEmployeeIssues);
      })
      .finally(() => setOptionsLoading(false));
  }, [open]);

  // Update issues when selected type changes (hierarchical schema)
  useEffect(() => {
    if (optionTree.length === 0) return;
    if (!form.issueType) {
      setIssueOptions([]);
      return;
    }
    const match = optionTree.find((n) => n.parent.toLowerCase() === form.issueType.toLowerCase());
    setIssueOptions(match ? match.children : []);
  }, [form.issueType, optionTree]);



  // Auto-hide alert after 5 seconds
  useEffect(() => {
    if (showAlert) {
      const t = setTimeout(() => {
        setShowAlert(false);
        setAlertMessage("");
        setAlertType("");
      }, 5000);
      return () => clearTimeout(t);
    }
  }, [showAlert]);



  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



  const fetchEmployeeDetails = async (employeeId: string) => {
    if (!employeeId.trim()) {
      setEmployeeDetails(null);
      return;
    }
    setFetchingEmployee(true);
    try {
      const response = await fetch((process.env.NEXT_PUBLIC_API_URL) + "/api/v1/employees/?page=1&size=1000", { headers: getAuthHeaders() }
      );
      if (response.ok) {
        const raw: unknown = await response.json();
        type ApiEmployee = {
          emp_id?: string | number;
          full_name?: string;
          name?: string;
          email?: string;
          mobile?: string;
          phone?: string;
        };
        const employees: ApiEmployee[] = Array.isArray((raw as { data?: unknown }).data)
          ? ((raw as { data: unknown[] }).data as ApiEmployee[])
          : (Array.isArray(raw) ? (raw as ApiEmployee[]) : []);
        const found = employees.find((emp) => String(emp.emp_id ?? '') === String(employeeId)) || null;
        if (found) {
          setEmployeeDetails({
            name: found.full_name || found.name || "",
            email: found.email || "",
            phone: found.mobile || found.phone || "",
          });
          setEmployeeIdError("");
        } else {
          setEmployeeDetails(null);
          setEmployeeIdError("Employee not found with this ID");
        }
      } else {
        setEmployeeDetails(null);
        setEmployeeIdError("Failed to fetch employee details");
      }
    } catch {
      setEmployeeDetails(null);
      setEmployeeIdError("Failed to fetch employee details");
    } finally {
      setFetchingEmployee(false);
    }
  };



  const handleEmployeeIdBlur = () => {
    setEmployeeIdError(
      form.employeeId.trim() === "" ? "Employee ID is required." : ""
    );
    if (form.employeeId.trim()) {
      fetchEmployeeDetails(form.employeeId);
    }
  };



  const handleIssueTypeBlur = () => {
    setIssueTypeError(form.issueType ? "" : "Issue Type is required.");
  };



  const handleIssueBlur = () => {
    setIssueError(form.issue ? "" : "Issue is required.");
  };



  const handleMessageBlur = () => {
    setMessageError(form.message.trim() === "" ? "Message is required." : "");
  };



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");



    if (!employeeDetails) {
      setEmployeeIdError("Please enter a valid Employee ID");
      setLoading(false);
      return;
    }
    if (!form.issueType) {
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
      const ticketPayload = {
        name: employeeDetails.name,
        email: employeeDetails.email,
        phone: employeeDetails.phone,
        issue_type: form.issueType,
        issue: form.issue,
        device: "",
        severity: "",
        message: form.message,
      };



      // Use py-aiagent for ticket creation to align with dashboard counts
      const response = await fetch((process.env.NEXT_PUBLIC_API_URL) + "/api/v1/helpdesk/employee/tickets",
        {
          method: "POST",
          headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
          body: JSON.stringify(ticketPayload),
        }
      );



      if (!response.ok) throw new Error("Failed to submit ticket");



      // Background confirmation email
      (async () => {
        try {
          let confirmationMessage = "";
          try {
            const confirmationRes = await fetch((process.env.NEXT_PUBLIC_API_URL) + "/api/v1/helpdesk/confirmation-message/employee", { headers: getAuthHeaders() }
            );
            const confirmationData: { message?: string } = await confirmationRes.json();
            if (confirmationData?.message) {
              confirmationMessage = "Dear " + employeeDetails.name + ",\n\n" + confirmationData.message;
            }
          } catch { }



          const emailPayload = {
            to_email: employeeDetails.email,
            subject: "Thank you for your ticket submission",
            body:
              confirmationMessage ||
              `Dear ${employeeDetails.name},\n\nThank you for submitting your ticket. We have received your inquiry and will get back to you soon.\n\nBest regards,\nYour Support Team`,
          };
          await fetch((process.env.NEXT_PUBLIC_API_URL) + "/send-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(emailPayload),
          });
        } catch { }
      })();



      setLoading(false);



      // Reset and alert
      setForm({ employeeId: "", issueType: "", issue: "", message: "" });
      setEmployeeDetails(null);
      setEmployeeIdError("");
      setIssueTypeError("");
      setIssueError("");
      setMessageError("");



      setAlertMessage("Employee ticket created successfully!");
      setAlertType("success");
      setShowAlert(true);
    } catch {
      setLoading(false);
      setError("Failed to submit ticket. Try again.");
    }
  };



  const isFormValid =
    !!form.employeeId &&
    !!employeeDetails &&
    !!form.message &&
    !employeeIdError &&
    !messageError &&
    !!form.issueType &&
    !!form.issue;



  if (!open) return null;



  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]"
        onClick={onClose}
      />
      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-md bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">
              Create Employee Ticket
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              aria-label="Close"
            >
              <svg className="w-5 h-5" aria-hidden="true" fill="none" viewBox="0 0 14 14">
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
            </button>
          </div>



          {/* Toggle */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden">
              <button
                type="button"
                className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
                onClick={() => onSwitchType && onSwitchType("customer")}
              >
                Customer
              </button>
              <button
                type="button"
                className="px-3 py-1.5 text-sm text-white"
                style={getGoldButton(theme, "primary")}
              >
                Employee
              </button>
            </div>
          </div>



          {/* Alert */}
          {showAlert && (
            <div className="fixed top-4 right-4 z-[99999] w-auto max-w-sm">
              <div
                className={`flex items-center p-4 mb-4 rounded-lg shadow-lg transition-all duration-300 ${alertType === "success"
                  ? "text-green-800 bg-green-50 border border-green-300 dark:bg-gray-800 dark:text-green-400 dark:border-green-800"
                  : alertType === "error"
                    ? "text-red-800 bg-red-50 border border-red-300 dark:bg-gray-800 dark:text-red-400 dark:border-red-800"
                    : ""
                  }`}
                role="alert"
              >
                <svg
                  className="shrink-0 inline w-4 h-4 me-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                </svg>
                <span className="sr-only">Info</span>
                <div>
                  <span className="font-medium">{alertMessage}</span>
                </div>
                <button
                  type="button"
                  className={`ms-auto -mx-1.5 -my-1.5 rounded-lg focus:ring-2 p-1.5 hover:bg-opacity-80 inline-flex items-center justify-center h-8 w-8 ${alertType === "success"
                    ? "bg-green-50 text-green-500 focus:ring-green-400 hover:bg-green-200 dark:bg-gray-800 dark:text-green-400 dark:hover:bg-gray-700"
                    : "bg-red-50 text-red-500 focus:ring-red-400 hover:bg-red-200 dark:bg-gray-800 dark:text-red-400 dark:hover:bg-gray-700"
                    }`}
                  onClick={() => {
                    setShowAlert(false);
                    setAlertMessage("");
                    setAlertType("");
                  }}
                  aria-label="Close"
                >
                  <span className="sr-only">Close</span>
                  <svg
                    className="w-3 h-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 14"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}



          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
                Employee ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="employeeId"
                placeholder="Enter Employee ID"
                value={form.employeeId}
                onChange={handleChange}
                onBlur={handleEmployeeIdBlur}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              {employeeIdError && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium mt-1">
                  {employeeIdError}
                </div>
              )}
              {fetchingEmployee && (
                <div
                  className="border rounded px-4 py-2 text-sm font-medium mt-1"
                  style={{
                    background: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.1)",
                    borderColor: colors.borderGold,
                    color: colors.iconGold,
                  }}
                >
                  Fetching employee details...
                </div>
              )}
              {employeeDetails && (
                <div className="bg-green-50 border border-green-200 text-green-600 rounded px-4 py-2 text-sm font-medium mt-1">
                  Employee found: {employeeDetails.name}
                </div>
              )}
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
                Issue Type <span className="text-red-500">*</span>
              </label>
              <select
                name="issueType"
                value={form.issueType}
                onChange={handleChange}
                onBlur={handleIssueTypeBlur}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                disabled={optionsLoading || !!optionsError}
              >
                <option value="">
                  {optionsLoading
                    ? "Loading..."
                    : optionsError
                      ? "Failed to load"
                      : "Select Issue Type"}
                </option>
                {issueTypeOptions.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {issueTypeError && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium mt-1">
                  {issueTypeError}
                </div>
              )}
            </div>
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
                  {optionsLoading
                    ? "Loading..."
                    : optionsError
                      ? "Failed to load"
                      : "Select Issue"}
                </option>
                {issueOptions.map((opt, i) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {issueError && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium mt-1">
                  {issueError}
                </div>
              )}
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-200 mb-1 font-medium">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                placeholder="Message"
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
            <button
              type="submit"
              className={`w-full text-white py-2 rounded-lg flex items-center justify-center transition ${loading ? "cursor-not-allowed" : ""
                } ${isFormValid && !loading ? "" : "opacity-50"}`}
              style={getGoldButton(theme, "primary")}
              disabled={loading || !isFormValid}
            >
              {loading ? (
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : null}
              {loading ? "Submitting..." : "Submit Ticket"}
            </button>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded px-4 py-2 text-sm font-medium">
                {error}
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
};



export default EmployeeTicketForm;
