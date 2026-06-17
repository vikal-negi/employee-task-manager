"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";

import { useParams, useRouter } from "next/navigation";

import Alert from "@/components/ui/alert/Alert";



type Lead = {

  id: string;

  _id?: string;

  name: string;

  email: string;

  phone: string;

  source: string;

  interest: string;

  message: string;

  status: string;

  created_at: string;

  lead_metadata?: Record<string, unknown>;

  score?: number;

  // Optional fields that may be present for real-estate leads

  property_area?: string;

  lead_type?: string;

  price_range?: string;

  preferred_area_city?: string;

  listing_url?: string;

  agent?: string;

  [key: string]: unknown;

};



type ThreadMessage = {

  message_id?: string;

  sender_type: string;

  sender_name?: string;

  sender_email?: string;

  message: string;

  timestamp?: string;

  status?: string;

};



// Raw API message shape that may include additional/optional fields

type RawThreadMessage = Partial<ThreadMessage> & { created_at?: string };



type ThreadResponse = {

  lead_id: string;

  messages: ThreadMessage[];

  current_status: string;

  thread_status: string;

  last_updated: string;

  total_messages: number;

  status_history_count: number;

};



export default function LeadChatPage() {

  // NOTE: Previously we used: const { id } = useParams();
  // That raised a type error: Property 'id' does not exist on type 'Record<string, string | string[]> | null'.
  // Keeping the older pattern here for reference:
  // const { id } = useParams();
  const params = useParams<{ id: string }>();

  const id = params?.id;

  const router = useRouter();

  const [lead, setLead] = useState<Lead | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [thread, setThread] = useState<ThreadMessage[]>([]);

  const [replyText, setReplyText] = useState("");

  const replyInputRef = useRef<HTMLTextAreaElement>(null);

  const [isSending, setIsSending] = useState(false);

  const [selectedStatus, setSelectedStatus] = useState<string>('');

  const threadEndRef = useRef<HTMLDivElement | null>(null);

  // Add saving state for status updates

  const [isSavingStatus, setIsSavingStatus] = useState(false);

  // Add ref to track if status has been updated to "In Process"

  const statusUpdatedToInProcessRef = useRef<boolean>(false);



  // Alert state management

  const [alerts, setAlerts] = useState<Array<{ id: string; type: 'success' | 'error' | 'info' | 'warning'; message: string }>>([]);



  const normalizeMessage = (m: RawThreadMessage): ThreadMessage => ({

    message_id: m.message_id,

    sender_type: m.sender_type ?? '',

    sender_name: m.sender_name,

    sender_email: m.sender_email,

    message: m.message ?? '',

    timestamp: m.timestamp ?? m.created_at,

    // Default: Admin messages become Pending, others no status (hide "Open")

    status: m.status ?? (m.sender_type && String(m.sender_type).toLowerCase() === 'admin' ? 'Pending' : ''),

  });



  // Status options loaded from backend options (optionid === 3)

  const [statusOptions, setStatusOptions] = useState<string[]>([]);



  useEffect(() => {

    // Old endpoint (missing /api in path) kept here for reference:
    // fetch('/api/v1/leads/options')
    fetch('/api/v1/leads/options')

      .then(res => res.json())

      .then((data: Array<{ optionid?: number; list_label?: string }>) => {

        const statuses = Array.isArray(data)

          ? data

            .filter(item => Number(item.optionid) === 3 && (item.list_label ?? '').toString().trim().length > 0)

            .map(item => String(item.list_label))

          : [];

        setStatusOptions(statuses);

      })

      .catch(() => setStatusOptions([]));

  }, []);



  useEffect(() => {

    setLoading(true);

    setError("");

    // First fetch all leads and find the specific lead by ID
    // Old endpoint (missing /api in path) kept here for reference:
    // fetch("/api/v1/leads/")
    fetch("/api/v1/leads/")

      .then((res) => {

        if (!res.ok) throw new Error("Failed to fetch leads");

        return res.json();

      })

      .then((data) => {

        if (Array.isArray(data)) {

          const foundLead = data.find((lead: Lead) => lead.id === id);

          if (foundLead) {

            setLead(foundLead);

          } else {

            setError("Lead not found.");

          }

        } else {

          setError("Invalid data format.");

        }

      })

      .catch(() => setError("Lead not found."))

      .finally(() => setLoading(false));

  }, [id]);



  useEffect(() => {

    if (lead && typeof lead.status === 'string') {

      setSelectedStatus(statusOptions.includes(lead.status) ? lead.status : '');

    }

  }, [lead, statusOptions]);

  // Derive extended fields from lead_metadata with safe fallbacks

  const derived = React.useMemo(() => {

    const empty = {

      interest: '',

      lead_type: '',

      property_area: '',

      price_range: '',

      preferred_area_city: '',

      listing_url: '',

      agent: '',

    };

    if (!lead) return empty;

    let meta: Record<string, unknown> = {};

    try {

      meta = typeof lead.lead_metadata === 'string' ? (JSON.parse(lead.lead_metadata) as Record<string, unknown>) : (lead.lead_metadata as Record<string, unknown> | undefined) || {};

    } catch {

      meta = lead.lead_metadata || {};

    }

    return {

      interest: (lead.interest && String(lead.interest).trim()) || String(meta?.interest || ''),

      lead_type: (lead.lead_type && String(lead.lead_type).trim()) || String(meta?.lead_type || ''),

      property_area: (lead.property_area && String(lead.property_area).trim()) || String(meta?.property_area || ''),

      price_range: (lead.price_range && String(lead.price_range).trim()) || String(meta?.price_range || ''),

      preferred_area_city: (lead.preferred_area_city && String(lead.preferred_area_city).trim()) || String(meta?.preferred_area_city || ''),

      listing_url: (lead.listing_url && String(lead.listing_url).trim()) || String(meta?.listing_url || ''),

      agent: (lead.agent && String(lead.agent).trim()) || String(meta?.agent || ''),

    };

  }, [lead]);



  const fetchThread = useCallback(async () => {

    if (!lead) return;



    try {

      console.log('Fetching thread for lead:', lead.id);

      // Fetch thread messages for this lead using the correct endpoint
      // Old endpoint (missing /api in path) kept here for reference:
      // const res = await fetch(`/api/v1/leads/${lead.id}/thread`);
      const res = await fetch(`/api/v1/leads/${lead.id}/thread`);

      console.log('Thread response status:', res.status);



      if (res.ok) {

        const data: ThreadResponse | ThreadMessage[] = await res.json();

        console.log('Thread data received:', data);



        // Handle both response formats: direct array or object with messages property

        if (Array.isArray(data)) {

          // Direct array format (as shown in your curl response)

          const normalized = data.map((m: RawThreadMessage) => normalizeMessage(m));

          setThread(normalized);

        } else if ('messages' in data && Array.isArray(data.messages)) {

          // Object format with messages property

          const normalized = data.messages.map((m: RawThreadMessage) => normalizeMessage(m));

          setThread(normalized);



          // Update lead status if it's different

          if (data.current_status && data.current_status !== lead.status) {

            setLead({ ...lead, status: data.current_status });

            if (statusOptions.includes(data.current_status)) {

              setSelectedStatus(data.current_status);

            }

          }

        } else {

          setThread([]);

        }

      } else {

        console.log('Thread API returned error status:', res.status);

        // If thread API doesn't exist, use empty array

        setThread([]);

      }

    } catch (error) {

      console.error('Error fetching thread:', error);

      // If thread API doesn't exist, use empty array

      setThread([]);

    }

  }, [lead, statusOptions]);



  useEffect(() => {

    if (lead && (lead._id || lead.id)) fetchThread();

  }, [lead, fetchThread]);



  // Alert management functions

  const showAlert = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {

    const id = Date.now().toString();

    setAlerts(prev => [...prev, { id, type, message }]);



    // Auto remove after 5 seconds

    setTimeout(() => {

      hideAlert(id);

    }, 5000);

  };



  const hideAlert = (id: string) => {

    setAlerts(prev => prev.filter(alert => alert.id !== id));

  };





  const handleReply = async () => {

    if (!replyText.trim() || !lead) return;



    try {

      setIsSending(true);

      const messageToSend = replyText;

      // Clear input immediately so it doesn't linger after delivery

      setReplyText('');

      const tempId = `temp-${Date.now()}`;

      // Optimistically append message for instant UI feedback

      setThread(prev => ([

        ...prev,

        {

          message_id: tempId,

          sender_type: 'Admin',

          message: messageToSend,

          timestamp: new Date().toISOString(),

          status: 'Pending',

        }

      ]));

      // First update status to "Pending" when admin clicks Reply
      // Old endpoint (missing /api in path) kept here for reference:
      // const statusResponse = await fetch(`/api/v1/leads/${lead.id}/status`, {
      const statusResponse = await fetch(`/api/v1/leads/${lead.id}/status`, {

        method: 'PUT',

        headers: {

          'accept': 'application/json',

          'Content-Type': 'application/json',

        },

        body: JSON.stringify({

          status: 'Pending',

          updated_by: 'Admin',

          notes: 'Status changed to Pending when admin sent reply',

          timestamp: new Date().toISOString(),

        }),

      });



      if (statusResponse.ok) {

        const statusData = await statusResponse.json().catch(() => ({}));

        const newStatus = statusData?.new_status || 'Pending';

        setLead(prev => prev ? { ...prev, status: newStatus } : null);

        setSelectedStatus(newStatus);

        console.log('Status updated to Pending when reply sent');

      }



      // Then send the reply using the new endpoint

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/customer-chat/lead-thread/start`, {

        method: 'POST',

        headers: {

          'Content-Type': 'application/json',

          'accept': 'application/json'

        },

        body: JSON.stringify({

          customer_name: lead.name || 'Unknown',
          customer_email: lead.email || '',
          subject: `Lead Thread - ${lead.id}`,
          message: messageToSend

        }),

      });



      if (!response.ok) throw new Error('Failed to send reply');



      const result = await response.json();

      console.log('Reply sent successfully:', result);

      showAlert('Reply sent successfully!', 'success');





      // Reset the ref so that next time admin types, it can change to "In Process" again

      statusUpdatedToInProcessRef.current = false;



      // Refresh the thread to show the new message

      await fetchThread();



    } catch (error) {

      console.error('Error sending reply:', error);

      showAlert('Failed to send reply. Please try again.', 'error');

      // Rollback optimistic message

      setThread(prev => prev.filter(m => m.message_id && !String(m.message_id).startsWith('temp-')));

    }

    finally {

      setIsSending(false);

    }

  };



  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {

    setSelectedStatus(e.target.value);

  };



  // Function to handle status change to "In Process" when typing

  const handleReplyTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {

    const newText = e.target.value;

    setReplyText(newText);



    // If user starts typing and status is not "In Process", automatically change it (only once)

    if (newText.trim().length > 0 && lead && lead.status !== 'In Process' && !statusUpdatedToInProcessRef.current) {

      // Update status to "In Process" when admin starts typing (only once)
      // Old endpoint (missing /api in path) kept here for reference:
      // fetch(`/api/v1/leads/${lead.id}/status`, {
      fetch(`/api/v1/leads/${lead.id}/status`, {

        method: 'PUT',

        headers: {

          'accept': 'application/json',

          'Content-Type': 'application/json',

        },

        body: JSON.stringify({

          status: 'In Process',

          updated_by: 'Admin',

          notes: 'Status automatically changed to In Process when admin started typing reply',

          timestamp: new Date().toISOString(),

        }),

      })

        .then(response => {

          if (response.ok) {

            return response.json();

          }

          throw new Error('Failed to update status');

        })

        .then(data => {

          const newStatus = data?.new_status || 'In Process';

          // Update frontend state immediately

          setLead(prev => prev ? { ...prev, status: newStatus } : null);

          setSelectedStatus(newStatus);

          // Mark that status has been updated to "In Process" (one-time only)

          statusUpdatedToInProcessRef.current = true;

          console.log('Status automatically updated to In Process (one-time) - Frontend and Backend updated');

        })

        .catch(error => {

          console.error('Error auto-updating status to In Process:', error);

        });

    }

  };



  const handleSaveStatus = async () => {

    if (!lead || !selectedStatus || selectedStatus === lead.status) return;



    try {

      setIsSavingStatus(true);

      // Old endpoint (missing /api in path) kept here for reference:
      // const response = await fetch(`/api/v1/leads/${lead.id}/status`, {
      const response = await fetch(`/api/v1/leads/${lead.id}/status`, {

        method: 'PUT',

        headers: {

          'accept': 'application/json',

          'Content-Type': 'application/json',

        },

        body: JSON.stringify({

          status: selectedStatus,

          updated_by: 'Admin',

          notes: 'Status updated from CRM UI',

          timestamp: new Date().toISOString(),

        }),

      });



      const data = await response.json().catch(() => ({}));

      if (!response.ok) {

        throw new Error((data && (data.message || data.detail)) || 'Failed to update status');

      }



      const newStatus: string = data?.new_status || selectedStatus;

      setLead({ ...lead, status: newStatus });

      if (statusOptions.includes(newStatus)) {

        setSelectedStatus(newStatus);

      }

      showAlert('Status updated successfully!', 'success');

    } catch (err) {

      console.error('Error updating status:', err);

      showAlert('Failed to update status. Please try again.', 'error');

    } finally {

      setIsSavingStatus(false);

    }

  };



  function getInitials(name: string) {

    if (!name) return 'U';

    const parts = name.trim().split(' ');

    if (parts.length === 1) return parts[0][0].toUpperCase();

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();

  }



  if (loading) {

    return (

      <div className="flex items-center justify-center h-[60vh]">

        <div className="text-center">

          <div role="status">

            <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">

              <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />

              <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />

            </svg>

            <span className="sr-only">Loading...</span>

          </div>

          <div className="mt-2 text-lg text-gray-500">Loading thread...</div>

        </div>

      </div>

    );

  }



  if (error || !lead) {

    return (

      <div className="flex flex-col items-center justify-center ">

        <span className="text-lg text-red-500">{error || "Lead not found."}</span>

        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded" onClick={() => router.back()}>Go Back</button>

      </div>

    );

  }



  return (

    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 py-0 overflow-hidden">

      {/* Back button */}

      <div className="w-full max-w-7xl mx-auto pt-1 pb-2 px-2 sticky top-0 bg-gray-50 dark:bg-gray-900 z-20">

        <button

          onClick={() => router.back()}

          className="text-blue-600 hover:text-blue-700 text-base font-semibold cursor-pointer mt-2 z-10"

          aria-label="Back"

        >

          ← Back

        </button>

      </div>



      {/* Ticket ID and Status Controls */}

      <div className="w-full max-w-7xl mx-auto flex items-center justify-between pb-4 px-2">

        <div className="flex items-center gap-3">

          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">Ticket ID #{lead.id}</h2>

        </div>

        <div className="flex items-center gap-2">

          <select

            className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 font-semibold text-base focus:outline-none focus:ring-2 focus:ring-blue-500 transition"

            value={statusOptions.includes(selectedStatus) ? selectedStatus : ''}

            onChange={handleStatusChange}

          >

            <option value="" disabled>Select status</option>

            {statusOptions.map((opt) => (

              <option key={opt} value={opt}>{opt}</option>

            ))}

          </select>

          <button

            className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base transition disabled:opacity-50"

            disabled={!selectedStatus || selectedStatus === lead.status || isSavingStatus}

            onClick={handleSaveStatus}

          >

            {isSavingStatus ? 'Saving...' : 'Save'}

          </button>

        </div>

      </div>



      {/* Lead details card - compact row layout with all fields */}

      <div className="w-full max-w-7xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-4 mb-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" style={{ fontSize: '14px' }}>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Name:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {lead.name}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Email:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-all whitespace-normal text-gray-800 dark:text-gray-200"> {lead.email}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Phone:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {lead.phone}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Source:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {lead.source || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Interest:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {derived.interest || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Property Area:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {derived.property_area || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Lead Type:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {derived.lead_type || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Price:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {derived.price_range || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Preferred Area/City:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {derived.preferred_area_city || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Listing URL:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-all whitespace-normal text-gray-800 dark:text-blue-200">

              {derived.listing_url ? (

                <a href={derived.listing_url} target="_blank" rel="noopener noreferrer" className="hover:underline">

                  {derived.listing_url}

                </a>

              ) : '-'}

            </span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Agent:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {derived.agent || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Status:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {lead.status || '-'}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Date:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {new Date(lead.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })}</span>

          </div>

          <div className="min-w-0">

            <span className="font-bold block sm:inline">Message:</span>

            <span className="block sm:inline text-xs sm:text-[14px] break-words whitespace-normal text-gray-800 dark:text-gray-200"> {lead.message || '-'}</span>

          </div>

        </div>

      </div>



      {/* Thread UI - message bubbles */}

      <div className="w-full flex justify-center">

        <div className="w-full max-w-7xl mb-26">

          <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-0 flex flex-col flex-1 min-h-[500px] max-h-[60vh] min-h-0">

            {/* Scrollable thread area */}

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 min-h-0">

              {/* Always show original customer message first */}

              {lead && lead.message && (

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">

                    {getInitials(lead.name)}

                  </div>

                  <div className="max-w-[70%] w-fit">

                    <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 inline-block">

                      <div className="font-semibold text-sm text-blue-800 dark:text-blue-200 mb-1">Customer Message:</div>

                      <div className="text-gray-900 dark:text-white text-sm">{lead.message}</div>

                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">

                        {new Date(lead.created_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true })}

                      </div>

                    </div>

                  </div>

                </div>

              )}



              {/* Show all admin replies from thread */}

              {thread.length > 0 && thread.map((msg, idx) => (

                <div key={msg.message_id || idx} className="flex items-start gap-3 justify-end">

                  <div className="max-w-[70%] w-fit">

                    <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3 ml-auto inline-block">

                      <div className="font-semibold text-sm text-green-800 dark:text-green-200 mb-1">

                        {msg.sender_type && msg.sender_type.toLowerCase() === 'admin' ? 'Admin Reply:' : 'Customer Message:'}

                      </div>

                      <div className="text-gray-900 dark:text-white text-sm">{msg.message}</div>

                      {msg.sender_type && msg.sender_type.toLowerCase() === 'admin' && (msg.status || lead.status) && String(msg.status || lead.status).toLowerCase() !== 'open' && (

                        <div className={`mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${String(msg.status || lead.status).toLowerCase() === 'in process'

                            ? 'bg-purple-100 text-purple-800 border border-purple-200'

                            : String(msg.status || lead.status).toLowerCase() === 'pending'

                              ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'

                              : String(msg.status || lead.status).toLowerCase() === 'close'

                                ? 'bg-green-100 text-green-800 border border-green-200'

                                : 'bg-blue-100 text-blue-800 border border-blue-200'

                          }`}>

                          <span>Status: {msg.status || lead.status}</span>

                          <span className="text-[11px] text-red-500/80">

                            {msg.timestamp ? new Date(msg.timestamp).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true }) : ''}

                          </span>

                        </div>

                      )}

                    </div>

                  </div>

                  <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">

                    {msg.sender_type && msg.sender_type.toLowerCase() === 'admin' ? 'AD' : (msg.sender_name && msg.sender_name[0] ? msg.sender_name[0].toUpperCase() : getInitials(lead?.name || 'U'))}

                  </div>

                </div>

              ))}



              {/* Status change notifications */}

              {lead && lead.status && (

                <div className="flex items-start gap-3 justify-end">

                  <div className="flex-1 max-w-md">

                    <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3 ml-auto">

                      <div className="font-semibold text-sm text-green-800 dark:text-green-200 mb-1">Admin Reply:</div>

                      <div className="text-gray-900 dark:text-white text-sm">

                        Status automatically changed from New to {lead.status}

                      </div>

                      <div className="text-gray-900 dark:text-white text-sm mt-1">-</div>

                      <div className="text-gray-900 dark:text-white text-sm">

                        Status: {lead.status} {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })}, {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true })}

                      </div>

                    </div>

                  </div>

                  <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">

                    AD

                  </div>

                </div>

              )}



              <div ref={threadEndRef} />

            </div>

            {/* Reply box fixed at the bottom of the thread container */}

            {lead && (selectedStatus || lead.status || '').toLowerCase() !== 'closed' && (

              <div className="sticky bottom-0 left-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg p-4 z-10">

                <form className="w-full" onSubmit={e => { e.preventDefault(); handleReply(); }}>

                  <div className="flex gap-2 items-center">

                    <textarea

                      id="editor"

                      rows={2}

                      className="flex-1 block w-full px-4 py-3 text-sm text-gray-800 dark:text-white bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none disabled:opacity-60"

                      placeholder="Type your reply…  •  Enter to send, Shift+Enter for new line"

                      required

                      value={replyText}

                      onChange={handleReplyTextChange}

                      disabled={isSending}

                      onKeyDown={(e) => {

                        if (e.key === 'Enter' && !e.shiftKey) {

                          e.preventDefault();

                          if (replyText.trim()) {

                            handleReply();

                          }

                        }

                      }}

                      ref={replyInputRef}

                    />

                    <button type="submit" disabled={isSending || !replyText.trim()} className={`inline-flex items-center px-6 py-3 text-sm font-medium text-center text-white rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-900 transition ${isSending || !replyText.trim() ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}>

                      {isSending ? 'Sending...' : 'Reply'}

                    </button>

                  </div>

                </form>

              </div>

            )}

          </div>

        </div>

      </div>



      {/* Alerts */}

      {alerts.length > 0 && (

        <div className="fixed top-4 right-4 z-[999999] space-y-2">

          {alerts.map((alert) => (

            <Alert

              key={alert.id}

              variant={alert.type}

              title={alert.type === 'success' ? 'Success' : alert.type === 'error' ? 'Error' : alert.type === 'warning' ? 'Warning' : 'Info'}

              message={alert.message}

              showLink={false}

              showCloseButton={true}

              onClose={() => hideAlert(alert.id)}

            />

          ))}

        </div>

      )}

    </div>

  );

} 