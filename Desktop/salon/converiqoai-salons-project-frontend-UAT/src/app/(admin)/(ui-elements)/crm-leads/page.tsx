"use client";

// import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import DashboardHeader from "@/components/header/DashboardHeader";

import React, { useEffect, useState, useRef } from "react";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { exportService } from "@/utils/exportService";
import LeadTable from "@/components/leads/LeadTable";
import LeadFilterBar from "@/components/leads/LeadFilterBar";
import { useLeadFilters } from "@/hooks/useLeadFilters";

// import {

// Table,

// TableBody,

// TableHeader,

// TableRow,

// } from "@/components/ui/table";

// import { ArrowDown, ArrowUp } from "lucide-react";
// import { FaTimes, FaCalendarAlt, FaClock } from 'react-icons/fa';

// import * as XLSX from "xlsx";

// import PhoneInput2 from 'react-phone-input-2';

// import 'react-phone-input-2/lib/style.css';

// // import DatePicker from "@/components/form/date-picker";

// import { isValidPhoneNumber } from 'libphonenumber-js';


// import Loader from "@/components/Loader";

// import Alert from "@/components/ui/alert/Alert";
// import { fetchIPGeolocation } from "@/GPS/gps";

// type Lead = {

// id: number;

// name: string;

// email: string;

// phone: string;

// company_name?: string; // <-- User-provided company name from form (same as L_S_A)

// lead_metadata: string;

// source: string;

// score?: number;

// created_at: string;

// status: string; // <-- add status

// interest?: string; // <-- add interest field

// message?: string; // <-- add message field

// appointment_count?: number; // <-- add appointment count field

// agent?: string; // <-- add agent field

// appointment?: {
// date: string;
// time: string;
// status: string;
// notes?: string;
// }; // <-- add appointment field

// assigned_agent_name?: string; // <-- add assigned agent name (same as L_S_A)
// _id?: string; // <-- MongoDB ID (same as L_S_A)

// // Assignment-related fields (to mirror Lead Integration page rendering)
// assignment?: any;
// assignment_results?: any;
// assigned_to_name?: string;

// };

// // Add Appointment interface for modal
// interface Appointment {
//   id: string;
//   date: string;
//   time: string;
//   status: string;
//   service_name: string;
//   reason?: string;
//   created_at: string;
//   source: string;
//   display_name: string;
// }

// // Add LeadScore interface

// interface LeadScore {

// _id?: string;

// id?: number;

// category: string;

// value: string;

// score: number;

// label?: string;

// }

// // Add Employee interface

// interface Employee {

// emp_id: string;

// full_name: string;

// email: string;

// phone: string;

// department: string;

// created_at: string;

// id: string;

// }

// // --- Embedded LeadsForm component start ---

// // Removed unused LeadOption interface

// type LeadsFormProps = {

// showAlertMessage: (message: string, type: 'success' | 'error') => void;

// onSuccess?: () => void;

// onClose?: () => void;

// };

// const LeadsForm = ({ showAlertMessage, onSuccess, onClose }: LeadsFormProps): React.JSX.Element => {

// const [formData, setFormData] = React.useState({

// name: '',

// email: '',

// phone: '',

// interest: '',

// source: '',

// message: '',

// company_name: '', // Added to match L_S_A

// agent: '',

// });

// const [messageError, setMessageError] = React.useState('');
// const [companyNameError, setCompanyNameError] = React.useState(''); // Added to match L_S_A

// const [serviceOptions, setServiceOptions] = React.useState<string[]>([]);

// const [sourceOptions, setSourceOptions] = React.useState<string[]>([]);


// const [loading, setLoading] = React.useState(false);

// const [formKey, setFormKey] = React.useState(0);

// const [mobile, setMobile] = React.useState("");

// const [dialCode, setDialCode] = React.useState<string>('91');

// const [emailError, setEmailError] = React.useState('');

// const [emailTouched, setEmailTouched] = React.useState(false);

// const [showEmailExample, setShowEmailExample] = React.useState(false);

// const [phoneError, setPhoneError] = React.useState('');

// const [phoneTouched, setPhoneTouched] = React.useState(false);


// const [nameError, setNameError] = React.useState('');

// const [sourceError, setSourceError] = React.useState('');

// const [serviceError, setServiceError] = React.useState('');

// // Employee suggestions state

// const [employees, setEmployees] = React.useState<Employee[]>([]);

// const [showAgentSuggestions, setShowAgentSuggestions] = React.useState(false);

// const [agentSuggestions, setAgentSuggestions] = React.useState<Employee[]>([]);

// const [loadingEmployees, setLoadingEmployees] = React.useState(false);

// // Function to fetch employees

// const fetchEmployees = React.useCallback(async () => {

// if (employees.length > 0) return; // Don't fetch if already loaded

// setLoadingEmployees(true);

// try {

// const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/employees/?page=1&size=100`);

// const data = await response.json();

// if (data.data && Array.isArray(data.data)) {

//   setEmployees(data.data);

// }

// } catch (error) {

// console.error('Error fetching employees:', error);

// } finally {

// setLoadingEmployees(false);

// }

// }, [employees.length]);

// // Function to handle agent input changes

// const handleAgentChange = (e: React.ChangeEvent<HTMLInputElement>) => {

// const value = e.target.value;

// setFormData({ ...formData, agent: value });

// if (value.length > 0) {

// // Filter employees based on input

// const filtered = employees.filter(emp =>

//   emp.full_name.toLowerCase().includes(value.toLowerCase()) ||

//   emp.email.toLowerCase().includes(value.toLowerCase()) ||

//   emp.emp_id.toLowerCase().includes(value.toLowerCase())

// );

// setAgentSuggestions(filtered.slice(0, 5)); // Show max 5 suggestions

// setShowAgentSuggestions(true);

// } else {

// setShowAgentSuggestions(false);

// setAgentSuggestions([]);

// }

// };

// // Function to select an agent suggestion

// const selectAgent = (employee: Employee) => {

// setFormData({ ...formData, agent: employee.email });

// setShowAgentSuggestions(false);

// setAgentSuggestions([]);

// };

// // Alert states

// // Auto-hide alert after 5 seconds

// React.useEffect(() => {

// if (showEmailExample) {

// const timer = setTimeout(() => {

// setShowEmailExample(false);

// }, 5000);

// return () => clearTimeout(timer);

// }

// }, [showEmailExample]);

// React.useEffect(() => {

// if (phoneError) {

// const timer = setTimeout(() => {

// setPhoneError('');

// }, 5000);

// return () => clearTimeout(timer);

// }

// }, [phoneError]);

// // Prefill when editing

// // Removed edit functionality to match L_S_A (no lead prop)

// // After options load, ensure prefilled values are present in options

// React.useEffect(() => {

// const valuesToEnsure = {

// interest: formData.services,

// source: formData.source,

// // lead_type: '',

// };

// // Interest

// if (valuesToEnsure.interest && !serviceOptions.includes(valuesToEnsure.interest)) {

// setServiceOptions(prev => [valuesToEnsure.interest, ...prev]);

// }

// // Source

// if (valuesToEnsure.source && !sourceOptions.includes(valuesToEnsure.source)) {

// setSourceOptions(prev => [valuesToEnsure.source, ...prev]);

// }


// }, [serviceOptions, sourceOptions, formData.services, formData.source]);

// // Removed lead-related useEffect to match L_S_A (no edit functionality)

// React.useEffect(() => {

// fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/options`)

// .then(async (res) => {

// if (!res.ok) {

//  const text = await res.text().catch(() => '');

//  throw new Error(`Options fetch failed ${res.status}: ${text}`);

// }

// return res.json();

// })

// .then((data: unknown) => {

// type LeadOptionItem = { optionid?: number; option_label?: string; list_label?: string };

// const arr: LeadOptionItem[] = Array.isArray(data) ? (data as LeadOptionItem[]) : [];

// const getId = (item: LeadOptionItem) => Number(item?.optionid);

// const getLabel = (item: LeadOptionItem) => String(item?.option_label || '').toLowerCase();

// const getValue = (item: LeadOptionItem) => String(item?.list_label ?? '').trim();

// const interests = arr

//  .filter((item: LeadOptionItem) => getValue(item) && (getLabel(item) === 'interest' || getId(item) === 1))

//  .map((item: LeadOptionItem) => getValue(item));

// const sources = arr

//  .filter((item: LeadOptionItem) => getValue(item) && (getLabel(item) === 'source' || getId(item) === 2))

//  .map((item: LeadOptionItem) => getValue(item));


// // Ensure preselected values are included

// const withEnsured = <T extends string>(opts: T[], v?: string) => v && v.trim() ? Array.from(new Set([v, ...opts])) as T[] : opts;

// const ensuredInterests = withEnsured(interests, undefined);
// const ensuredSources = withEnsured(sources, undefined);


// setServiceOptions(ensuredInterests);

// setSourceOptions(ensuredSources);

// // setLeadTypeOptions(ensuredLeadTypes);

// })

// .catch((err) => console.error('â Œ Dropdown load error:', err));

// }, []);

// // Fetch employees on component mount

// React.useEffect(() => {

// fetchEmployees();
// // eslint-disable-next-line react-hooks/exhaustive-deps
// }, []);

// const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {

// setFormData({ ...formData, [e.target.name]: e.target.value });

// // Validate message field if it's being changed
// if (e.target.name === 'message') {
// const messageValue = e.target.value;
// if (messageValue.trim() && messageValue.trim().length < 5) {
//    setMessageError('Message must be at least 5 characters long');
// } else {
//    setMessageError('');
// }
// }

// // Validate company name field if it's being changed (matching L_S_A)
// if (e.target.name === 'company_name') {
// const companyValue = e.target.value;
// if (!companyValue.trim()) {
//   setCompanyNameError('Company name is required');
// } else {
//   setCompanyNameError('');
// }
// }

// // Enforce max 30 digits and validate price_range (both create and edit forms)

// if (false) {

// const raw = e.target.value;

// const digitsOnly = raw.replace(/[^\d]/g, '');

// // If more than 30 digits, trim extra digits while keeping non-digits

// if (digitsOnly.length > 30) {

//  let digitCount = 0;

//  const trimmed = raw

//    .split('')

//    .filter((ch) => {

//      if (/\d/.test(ch)) {

//        if (digitCount < 30) {

//          digitCount += 1;

//          return true;

//        }

//        return false;

//      }

//      return true;

//    })

//    .join('');

//  setFormData(prev => ({ ...prev, price_range: trimmed }));

// }

// const effectiveDigitsLen = Math.min(digitsOnly.length, 30);

// if (raw.trim() && effectiveDigitsLen < 3) {

//  // setPriceError('Price must contain at least 3 digits');

// } else {

//  // setPriceError('');

// }

// }

// // Validate listing URL if it's being changed

// if (false) {

// const urlValidationResult = validateUrl(e.target.value);

// if (urlValidationResult !== true) {

//  // setListingUrlError(urlValidationResult);

// } else {

//  // setListingUrlError('');

// }

// }

// };

// const validateEmail = (email: string): string | true => {

// // Check if email is empty

// if (!email.trim()) return "Email is required.";

// // Check maximum length (256 characters)

// if (email.length > 256) return "Email must be maximum 256 characters.";

// // Check for blank spaces

// if (email.includes(' ')) return "Email should not contain blank spaces.";

// // Check if starts with special character

// if (/^[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(email)) {

// return "Email should not start with a special character.";

// }

// // Check for exactly one @ symbol

// const atCount = (email.match(/@/g) || []).length;

// if (atCount === 0) return "Email must contain exactly one @ symbol.";

// if (atCount > 1) return "Email must contain exactly one @ symbol.";

// // Check domain format (must have at least one dot after @)

// const parts = email.split('@');

// if (parts.length !== 2) return "Invalid email format.";

// const domain = parts[1];

// if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) {

// return "Invalid domain format.";

// }

// // Enhanced domain validation

// const domainParts = domain.split('.');

// if (domainParts.length < 2) return "Invalid domain format.";

// // Check each domain part

// for (let i = 0; i < domainParts.length; i++) {

// const part = domainParts[i];



// // Domain part cannot be empty

// if (!part || part.length === 0) return "Invalid domain format.";



// // Domain part cannot start or end with hyphen

// if (part.startsWith('-') || part.endsWith('-')) return "Domain parts cannot start or end with hyphen.";



// // Domain part can only contain letters, numbers, and hyphens

// if (!/^[a-zA-Z0-9-]+$/.test(part)) return "Domain can only contain letters, numbers, and hyphens.";



// // Domain part cannot be longer than 63 characters

// if (part.length > 63) return "Domain parts cannot exceed 63 characters.";

// }

// // Check TLD (top-level domain) - must be at least 2 characters

// const tld = domainParts[domainParts.length - 1];

// if (tld.length < 2) return "Top-level domain must be at least 2 characters.";

// // Check if TLD contains only letters

// if (!/^[a-zA-Z]+$/.test(tld)) return "Top-level domain must contain only letters.";

// // Check local part (before @)

// const localPart = parts[0];

// // Local part cannot be empty

// if (!localPart || localPart.length === 0) return "Local part cannot be empty.";

// // Local part cannot be longer than 64 characters

// if (localPart.length > 64) return "Local part cannot exceed 64 characters.";

// // Local part can contain letters, numbers, and specific special characters

// if (!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(localPart)) {

// return "Local part contains invalid characters.";

// }

// // Local part cannot start or end with dot

// if (localPart.startsWith('.') || localPart.endsWith('.')) {

// return "Local part cannot start or end with a dot.";

// }

// // Local part cannot have consecutive dots

// if (localPart.includes('..')) return "Local part cannot have consecutive dots.";

// return true;

// };

// const validateUrl = (url: string): string | true => {

// // Check if URL is empty (optional field)

// if (!url.trim()) return true;

// // Basic URL pattern validation

// const urlPattern = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;

// if (!urlPattern.test(url)) {

// return "Please enter a valid URL";

// }

// return true;

// };

// const handleSubmit = async (e?: React.FormEvent) => {
// if (e) e.preventDefault();

// // Clear all previous errors
// setNameError('');
// setEmailError('');
// setPhoneError('');
// setSourceError('');
// setServiceError('');
// setMessageError('');
// // setPriceError('');
// // setListingUrlError('');

// // Validate required fields first
// if (!formData.name.trim()) {
//   setNameError('Name is required');
//   showAlertMessage('Please enter your name', 'error');
//   return;
// }

// if (formData.name.length > 50) {
//   setNameError('Name must be 50 characters or less');
//   showAlertMessage('Name is too long (max 50 characters)', 'error');
//   return;
// }

// if (!formData.services.trim()) {
//   setServiceError('Interest is required');
//   showAlertMessage('Please select your interest', 'error');
//   return;
// }

// if (!formData.source.trim()) {
//   setSourceError('Source is required');
//   showAlertMessage('Please select a source', 'error');
//   return;
// }

// // Validate company name (matching L_S_A)
// if (!formData.company_name.trim()) {
//   setCompanyNameError('Company name is required');
//   showAlertMessage('Company name is required', 'error');
//   return;
// }

// setLoading(true);

// // Clean and validate mobile

// // Clean and validate mobile for global numbers
// const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');

// // Basic validation: Check if we have at least a country code and some digits
// const digitsOnly = mobile.replace(/[^\d]/g, '');
// if (digitsOnly.length < 7) {
// setPhoneError('Mobile number is too short');
// showAlertMessage('Mobile number is too short', 'error');
// setLoading(false);
// return;
// }

// if (digitsOnly.length > 15) {
// setPhoneError('Mobile number is too long (max 15 digits)');
// showAlertMessage('Mobile number is too long (max 15 digits)', 'error');
// setLoading(false);
// return;
// }

// // Use international phone library validation
// if (!isValidPhoneNumber(cleanMobile)) {
// setPhoneError('Please enter a valid mobile number with country code');
// showAlertMessage('Please enter a valid mobile number with country code', 'error');
// setLoading(false);
// return;
// }

// if (!validateEmail(formData.email)) {

// const emailValidationResult = validateEmail(formData.email);

// setEmailError(typeof emailValidationResult === 'string' ? emailValidationResult : 'Invalid email address');

// showAlertMessage('Invalid email address. Please check the format and try again.', 'error');

// setLoading(false);

// return;

// }

// // Validate message if provided

// if (formData.message.trim() && formData.message.trim().length < 5) {

// setMessageError('Message must be at least 5 characters long');

// showAlertMessage('Message must be at least 5 characters long', 'error');

// setLoading(false);

// return;

// }

// // Validate price if provided

// if (false) {

// const priceDigitsLen = ''.replace(/[^\d]/g, '').length;

// if (priceDigitsLen < 3) {

//  // setPriceError('Price must contain at least 3 digits');

//  showAlertMessage('Price must contain at least 3 digits', 'error');

//  setLoading(false);

//  return;

// }

// if (priceDigitsLen > 30) {

//  // setPriceError('Price must not exceed 30 digits');

//  showAlertMessage('Price must not exceed 30 digits', 'error');

//  setLoading(false);

//  return;

// }

// }

// // Validate listing URL if provided


// // Fetch client IP geolocation and include in metadata
// let ipGeo = null as Awaited<ReturnType<typeof fetchIPGeolocation>>;
// try { ipGeo = await fetchIPGeolocation(); } catch { ipGeo = null; }

// // Match L_S_A format exactly - use JSON.stringify for lead_metadata and include company_name
// const payload = {
// name: formData.name,
// email: formData.email,
// phone: cleanMobile,
// source: formData.source,
// interest: formData.services,
// message: formData.message,
// company_name: formData.company_name, // Added to match L_S_A
// // Match lead-integration API: send stringified metadata (same as L_S_A)
// lead_metadata: JSON.stringify({
//   interest: formData.services,
//   message: formData.message,
//   source: formData.source,
//   company_name: formData.company_name,
//   agent: formData.stylist,
//    ip_information: ipGeo ? {
//      ip: ipGeo.ip,
//      country: ipGeo.country,
//      city: ipGeo.city,
//      region: ipGeo.region || ipGeo.state,
//      state: ipGeo.state || ipGeo.region,
//      timezone: ipGeo.timezone,
//      isp: ipGeo.isp,
//      organization: ipGeo.organization,
//      country_code: ipGeo.country_code,
//      latitude: ipGeo.latitude,
//      longitude: ipGeo.longitude,
//    } : null,
// }),
// };

// try {

// // Save lead to backend (creation only, same as L_S_A)
// const leadRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads-integration/`, {
// method: 'POST',
// headers: { 
//   'accept': 'application/json',
//   'Content-Type': 'application/json' 
// },
// body: JSON.stringify(payload),
// });

// let leadResData: unknown = {};

// try { leadResData = await leadRes.json(); } catch {}

// if (!leadRes.ok) {
// setLoading(false);
// showAlertMessage('Lead save failed: ' + ((leadResData as { error?: string }).error || leadRes.statusText), 'error');
// return;
// }

// // Show success and reset form immediately
// setLoading(false);
// showAlertMessage('Lead submitted successfully!', 'success');

// // Notify parent/listeners to refresh leads
// try { window.dispatchEvent(new Event('leads-updated')); } catch {}

// // Reset form (matching L_S_A format)
// setFormData({
//  name: '',
//  email: '',
//  phone: '',
//  interest: '',
//  source: '',
//  message: '',
//  company_name: '', // Added to match L_S_A
//  agent: '',
// });
// setMobile('');
// setFormKey(k => k + 1);

// // Send emails in background (same as L_S_A)
// (async () => {
// try {
//   // Extract lead data from response (same as L_S_A)
//   const responseData = leadResData as { lead?: Lead; message?: string };
//   const createdLead = responseData.lead;

//   // Check if agent was assigned (same as L_S_A)
//   const assignmentStatus = (createdLead as Lead & { assigned_agent_name?: string })?.assigned_agent_name ? 'assign' : 'not assign';
//   const assignedAgentName = (createdLead as Lead & { assigned_agent_name?: string })?.assigned_agent_name || null;

//   // Fetch confirmation message from API (same as L_S_A)
//   let confirmationMessage = '';
//   try {
//     const confirmationRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/confirmation-message`);
//     const confirmationData = await confirmationRes.json();
//     if (confirmationData?.message) {
//       confirmationMessage = `Dear ${formData.name},\n\n${confirmationData.message}`;
//     }
//   } catch {}

//   // User confirmation email (same as L_S_A)
//   const emailPayload = {
//     to_email: formData.email,
//     subject: 'Thank you for your inquiry',
//     body: confirmationMessage
//   };
//   await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-email`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(emailPayload),
//   });

//   // Alert emails to subscribers (same as L_S_A)
//   const alertsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/email-alerts`);
//   const alertsData = await alertsRes.json();
//   const alertEmails = Array.isArray(alertsData) ? alertsData.map(e => e.email) : [];
//   const leadScore = (leadResData as { score?: string | number }).score ?? '—';
//   const interest = payload.interest || '';
//   const alertBody = `🚀 New Lead Submitted:\n\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nSource: ${payload.source}\nInterest: ${interest}\nLead Score: ${leadScore}`;

//   for (const to_email of alertEmails) {
//     await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-email`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         to_email,
//         subject: '🚀 New Lead Submitted',
//         body: alertBody,
//       }),
//     });
//   }

//   // Send assignment email if agent was assigned (same logic as L_S_A)
//   if (assignmentStatus === 'assign' && assignedAgentName && formData.agent?.trim()) {
//     const assignedAgentEmail = formData.agent.trim();
//     const isValidAssignedAgent = assignedAgentEmail && validateEmail(assignedAgentEmail) === true;

//     if (isValidAssignedAgent) {
//      // Try to find agent name from employees list
//       const matchedEmployee = employees.find(emp => emp.email?.toLowerCase() === assignedAgentEmail.toLowerCase());
//       const agentName = matchedEmployee?.full_name || assignedAgentEmail;

//       // Get lead ID from response (same as L_S_A)
//       const leadId = String((leadResData as { lead_id?: string; id?: string })?.lead_id || (leadResData as { id?: string })?.id || createdLead?.id || (createdLead as Lead & { _id?: string })?._id || '—');

//      const leadName = payload.name || '—';

//      const leadPhone = payload.phone || '—';

//      const leadEmail = payload.email || '—';

//      const leadInterest = payload.interest || ((payload.lead_metadata as unknown as Record<string, unknown>)?.['interest'] as string) || '—';


//      const remarks = (formData.message && formData.message.trim()) ? formData.message.trim() : '—';

//      const subject = `New Lead Assigned — Lead ID: ${leadId}`;

//      const body = [

//        `Dear ${agentName},`,

//        '',

//        'A new lead has been assigned to you. Please find the details below:',

//        '',

//        `Lead ID: ${leadId}`,

//        '',

//        `Name: ${leadName}`,

//        `Contact: ${leadPhone} | ${leadEmail}`,

//        `Interest: ${leadInterest}`,

//        `Preferred Area: ${'—'}`,

//        `Remarks: ${remarks}`,

//        '',

//        'Kindly reach out to the lead at the earliest and update the system with the progress.',

//        '',

//        'If you face any issues, please connect with me directly.',

//        '',

//        'Best regards,',

//        'Admin — Lead Management Team'

//      ].join('\n');

//      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-email`, {

//        method: 'POST',

//        headers: { 'Content-Type': 'application/json' },

//        body: JSON.stringify({

//          to_email: assignedAgentEmail,

//          subject,

//          body,

//          is_html: false,

//        }),

//      });

//     }
//   }
// } catch {
//   // Silent fail for email
// }
// })();

// if (onSuccess) onSuccess();

// } catch {

// setLoading(false);

// showAlertMessage('Server error. Please try again later.', 'error');

// }

// };

// const isFormValid = () => {
// const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');

// return (
//   formData.name.trim() !== '' &&
//   formData.name.length <= 50 &&
//   validateEmail(formData.email) === true &&
//   isValidPhoneNumber(cleanMobile) &&
//   !phoneError &&
//   formData.company_name.trim() !== '' && // Added to match L_S_A
//   !companyNameError && // Added to match L_S_A
//   formData.services.trim() !== '' &&
//   formData.source.trim() !== '' &&
//   (formData.message.trim() === '' || formData.message.trim().length >= 5)
// );
// };

// return (

// <div className="relative flex items-center justify-center px-4 bg-transparent">

// <div className="w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl relative max-h-[85vh] flex flex-col overflow-hidden">

// {/* Sticky Header */}
// <div className="sticky top-0 z-10 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
// <div>
//     <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//     Create Lead
//   </h2>
//   <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//     Fields marked with <span className="text-[#D4AF37]">*</span> are required
//   </p>
// </div>
// {onClose && (
//    <button
//     type="button"
//      onClick={onClose}
//     className="text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100 rounded-lg w-10 h-10 flex items-center justify-center transition-all shadow-sm hover:shadow"
//     aria-label="Close dialog"
//   >
//     <svg className="w-5 h-5" fill="none" viewBox="0 0 14 14">
//       <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
//     </svg>
//    </button>
// )}
//  </div>



// {/* Scrollable Content */}
// <div className="flex-1 overflow-y-auto px-6 py-6">

// <form id={`lead-form-${formKey}`} key={formKey} onSubmit={handleSubmit} className="space-y-6" noValidate onKeyDown={(e) => {
// if (e.key === 'Escape' && onClose) {
//   e.preventDefault();
//   onClose();
// }
// }}>

// {/* Basic Info Section */}
// <div className="space-y-4">
//   <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
//     <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//     </svg>
//     Basic Information
//   </h3>

//  {/* First Row - Name and Email */}

//  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//  <div>

//      <label htmlFor="lead-name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

//      Name <span className="text-[#D4AF37]" aria-label="required">*</span>

//    </label>

//    <input

//      id="lead-name"
//      type="text"

//      name="name"

//      placeholder="Enter full name"

//      value={formData.name}

//      onChange={handleChange}

//      required

//      maxLength={50}

//      autoFocus
//      aria-required="true"
//      aria-invalid={formData.name.trim() === '' && emailTouched}

//      onFocus={() => {

//        setEmailError('');

//        setShowEmailExample(false);

//      }}

//        className={`w-full h-11 px-4 py-2.5 rounded-xl border ${nameError ? 'border-[#D4AF37] dark:border-[#F5E6BE]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${nameError ? 'focus:ring-[#D4AF37]' : 'focus:ring-[#D4AF37]'} focus:border-transparent transition`}

//    />

//   {/* Name error message */}
//   {nameError && (
//     <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//       <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//       </svg>
//       {nameError}
//     </p>
//   )}

//    {formData.name.length > 50 && (

//      <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        Name cannot exceed 50 characters

//      </p>

//    )}

//  </div>

//  <div>

//      <label htmlFor="lead-email" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

//      Email <span className="text-[#D4AF37]" aria-label="required">*</span>

//    </label>

//    <input

//      id="lead-email"
//      type="email"

//      name="email"

//      placeholder="name@company.com"

//      value={formData.email}

//      onChange={e => {

//        {

//          handleChange(e);

//          // Real-time validation

//          if (e.target.value.trim()) {

//            const result = validateEmail(e.target.value);

//            setEmailError(result === true ? '' : result);

//          } else {

//            setEmailError('');

//          }

//        }

//      }}

//      onBlur={e => {

//        {

//          setEmailTouched(true);

//          const result = validateEmail(e.target.value);

//          setEmailError(result === true ? '' : result);

//        }

//      }}

//      onFocus={() => {

//        setEmailError('');

//        setShowEmailExample(false);

//      }}

//      required


//      autoCapitalize="none"

//      autoCorrect="off"
//      aria-required="true"
//      aria-invalid={!!emailError}
//      aria-describedby={emailError ? 'email-error' : undefined}

//        className={`w-full h-11 px-4 py-2.5 rounded-xl border ${emailError ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition`}

//    />

//    {emailError && (

//      <p id="email-error" className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        {emailError}
//      </p>

//    )}

//    {!emailError && (

//      <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">

//        We&apos;ll never share your email with anyone else

//      </p>

//    )}

//  </div>

//  </div>

//  {/* Second Row - Mobile and Interest */}

//  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//  <div>

//      <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

//      Mobile Number <span className="text-[#D4AF37]" aria-label="required">*</span>

//    </label>

//    <div className="w-full relative">

//    <PhoneInput2

//      country={'in'}

//      value={mobile}

//     onChange={(phone: string, data?: { dialCode?: string }) => {

//        {

//          setMobile(phone);

//          try {

//            const code = String(data?.dialCode || '').replace(/[^\d]/g, '') || dialCode;

//            if (code) setDialCode(code);

//          } catch {}

//          const digitsOnly = phone.replace(/[^\d]/g, '');

//          // Use the immediate dial code from the event when available to avoid stale state

//          const currentDial = (data && String(data.dialCode || '').replace(/[^\d]/g, '')) || dialCode;

//          const national = digitsOnly.startsWith(currentDial) ? digitsOnly.slice(currentDial.length) : digitsOnly;

//          if (national.length > 0 && /^0/.test(national)) {

//            setPhoneError('Invalid');

//            setPhoneTouched(true);

//          } else if (/([0-9])\1{4,}/.test(national)) {

//            // any digit repeated 5+ times consecutively is invalid

//            setPhoneError('Invalid');

//            setPhoneTouched(true);

//          } else if ((currentDial === '91') && national.length > 0 && !/^[6-9]/.test(national)) {

//            // For Indian numbers, national part must start with 6-9

//            setPhoneError('Invalid');

//            setPhoneTouched(true);

//          } else {

//            // Suppress generic message; only leading-zero shows error

//            setPhoneError('');

//          }

//        }

//      }}


//      inputProps={{

//        name: 'mobile',

//        required: true,

//        autoFocus: false,

//       placeholder: '+91 98765 43210',
//       'aria-required': 'true',
//       'aria-invalid': phoneError && phoneTouched,

//        onBlur: () => setPhoneTouched(true),

//        onFocus: () => {

//          setPhoneTouched(false);

//          setPhoneError('');

//        },

//      }}

//       inputClass={`px-4 py-2.5 rounded-xl border ${phoneError && phoneTouched ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition w-full`}

//      containerClass="w-full"

//      dropdownClass="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700 z-50"

//     buttonClass={`bg-white dark:bg-gray-800 ${phoneError && phoneTouched ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} text-gray-900 dark:text-gray-100 border-r-0 rounded-l-xl`}

//      buttonStyle={{

//        backgroundColor: 'transparent',

//        borderColor: 'inherit',

//        color: 'inherit',

//       borderTopLeftRadius: '12px',

//       borderBottomLeftRadius: '12px',

//        borderTopRightRadius: '0px',

//        borderBottomRightRadius: '0px',

//         height: '44px',

//        borderRight: 'none'

//      }}

//      inputStyle={{

//        backgroundColor: 'transparent',

//        borderColor: 'inherit',

//        color: 'inherit',

//        borderTopLeftRadius: '0px',

//        borderBottomLeftRadius: '0px',

//       borderTopRightRadius: '12px',

//       borderBottomRightRadius: '12px',

//        width: '100%',

//         height: '44px',

//        borderLeft: 'none'

//      }}

//      enableSearch

//      searchPlaceholder="Search country..."

//      preferredCountries={['in', 'us', 'gb']}

//      autoFormat={true}

//      disableSearchIcon={false}

//      searchNotFound="No country found"

//      enableAreaCodes={true}

//    />

//    </div>

//    {(phoneError && phoneTouched) && (

//      <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        {phoneError}
//      </p>

//    )}

//    {!phoneError && (

//      <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
//        Enter mobile number with country code (e.g., +1 for US, +44 for UK, +91 for India)
//      </p>

//    )}

//  </div>

//  {/* Company Name Field - Added to match L_S_A format */}
//  <div>
//      <label htmlFor="lead-company-name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
//      Company Name <span className="text-[#D4AF37]" aria-label="required">*</span>
//    </label>
//    <input
//      id="lead-company-name"
//      type="text"
//      name="company_name"
//      placeholder="Enter company name"
//      value={formData.company_name}
//      onChange={handleChange}
//      required
//      aria-required="true"
//      onFocus={() => {
//        setCompanyNameError('');
//      }}
//      className={`w-full h-11 px-4 py-2.5 rounded-xl border ${companyNameError ? 'border-[#D4AF37] dark:border-[#F5E6BE]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition`}
//    />
//    {companyNameError && (
//      <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        {companyNameError}
//      </p>
//    )}
//  </div>

//  <div>

//      <label htmlFor="lead-interest" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

//      Interest <span className="text-[#D4AF37]" aria-label="required">*</span>

//    </label>

//    <select

//      id="lead-interest"
//      name="interest"

//      value={formData.services}

//      onChange={handleChange}

//      required
//      aria-required="true"

//      onFocus={() => {

//        setEmailError('');

//        setShowEmailExample(false);

//      }}

//       className={`w-full h-11 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition cursor-pointer`}

//    >

//      <option value="" disabled>Select Interest</option>

//      {serviceOptions.map((opt, i) => (

//        <option key={i} value={opt}>{opt}</option>

//      ))}

//    </select>

//    {/* Interest error message */}
//    {serviceError && (
//      <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        {serviceError}
//      </p>
//    )}

//  </div>

//  </div>
//  </div>

// {/* Lead Details Section */}
// <div className="space-y-4 pt-6">
//   <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
//     <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//     </svg>
//     Lead Details
//   </h3>

//  {/* Third Row - Source and Property Area */}

//  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//  <div>

//      <label htmlFor="lead-source" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

//      Source <span className="text-[#D4AF37]" aria-label="required">*</span>

//    </label>

//    <select

//      id="lead-source"
//      name="source"

//      value={formData.source}

//      onChange={handleChange}

//      required
//      aria-required="true"

//      onFocus={() => {

//        setEmailError('');

//        setShowEmailExample(false);

//      }}

//       className={`w-full h-11 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition cursor-pointer`}

//    >

//      <option value="" disabled>Select Source</option>

//      {sourceOptions.map((opt, i) => (

//        <option key={i} value={opt}>{opt}</option>

//      ))}

//    </select>

//    {/* Source error message */}
//    {sourceError && (
//      <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        {sourceError}
//      </p>
//    )}

//  </div>


//  </div>




//  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">


//  <div>


//    {false && (

//      <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        {false}
//      </p>

//    )}

//  </div>

//  </div>
//  </div>

// {/* Additional Info Section */}
// <div className="space-y-4 pt-6">
//   <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
//     <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//     </svg>
//     Additional Information
//   </h3>



//  {/* Fifth Row - Agent and Message */}

//  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//  <div className="relative">

//      <label htmlFor="lead-agent" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

//      Agent

//    </label>

//    <input

//      id="lead-agent"
//      type="text"

//      name="agent"

//      placeholder="Search agent by name or email"

//      value={formData.agent}

//      onChange={handleAgentChange}

//      onFocus={() => {

//        if (formData.agent.length > 0) {

//          setShowAgentSuggestions(true);

//        }

//      }}

//      onBlur={() => {

//        // Delay hiding suggestions to allow clicking on them

//        setTimeout(() => setShowAgentSuggestions(false), 200);

//      }}

//        className="w-full h-11 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"

//    />



//    {/* Agent Suggestions Dropdown */}

//    {showAgentSuggestions && agentSuggestions.length > 0 && (

//      <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">

//        {agentSuggestions.map((employee) => (

//          <div

//            key={employee.id}

//            className="px-2 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-200 dark:border-gray-600 last:border-b-0"

//            onClick={() => selectAgent(employee)}

//          >

//            <div className="font-medium text-gray-900 dark:text-white">

//              {employee.full_name}

//            </div>

//            <div className="text-sm text-gray-500 dark:text-gray-400">

//              {employee.email} • {employee.department}

//            </div>

//          </div>

//        ))}

//      </div>

//    )}



//    {/* Loading indicator */}

//    {loadingEmployees && (

//      <div className="absolute right-3 top-8 text-gray-400">

//        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#D4AF37]"></div>

//      </div>

//    )}

//  </div>

//  <div>

//      <label htmlFor="lead-message" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

//      Message

//    </label>

//    <textarea

//      id="lead-message"
//      name="message"

//      placeholder="Enter any additional notes or comments here..."

//      value={formData.message}

//      onChange={handleChange}

//      maxLength={250}

//        rows={4}

//       className={`w-full px-4 py-2.5 rounded-xl border ${messageError ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition resize-none`}

//    />

//    {messageError && (

//      <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
//        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//        </svg>
//        {messageError}
//      </p>

//    )}
//    {!messageError && (
//      <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400 text-right">
//        {formData.message.length}/250 characters
//      </p>
//    )}

//  </div>

//  </div>
//  </div>

// </form>
// </div>

//  {/* Sticky Footer with Buttons */}
//  <div className="sticky bottom-0 z-10 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex flex-col sm:flex-row sm:justify-end gap-3">
//    {onClose && (
//  <button
//        type="button"
//        onClick={onClose}
//        className="h-11 px-6 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition font-medium"
//      >
//        Cancel
//      </button>
//    )}
//    <button
//    type="button"
//      onClick={async () => {
//        if (!loading && isFormValid()) {
//          await handleSubmit();
//        }
//      }}
//      className={`h-11 px-6 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition ${loading ? 'cursor-not-allowed' : ''} ${isFormValid() && !loading ? 'bg-gradient-to-r from-[#D4AF37] to-[#D4AF37] hover:from-[#BF9B63] hover:to-[#BF9B63] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5' : 'bg-[#BF9B63] dark:bg-[#D4AF37] opacity-70'}`}
//    disabled={loading || !isFormValid()}
//      aria-busy={loading}
//    >
//      {loading ? (
//        <>
//          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
//            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
//          </svg>
//          <span>Submitting…</span>
//        </>
//      ) : (
//        <span>Submit Lead</span>
//      )}
//  </button>
//  </div>

// </div>

// </div>

// );

// };

// // --- Embedded LeadsForm component end ---

// export default function LeadsPage() {

// const router = useRouter();

// const [leadsData, setLeadsData] = useState<Lead[]>([]);

// const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);

// const [loading, setLoading] = useState(true);

// const [filterField, setFilterField] = useState("name");

// const [filterQuery, setFilterQuery] = useState("");

// const [currentPage, setCurrentPage] = useState(1);

// const [sortAsc, setSortAsc] = useState(false);

// const [leadsPerPage, setLeadsPerPage] = useState(10);

// const [selectedIds, setSelectedIds] = useState<number[]>([]);

// const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

// const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);

// const downloadMenuRef = useRef<HTMLDivElement>(null);

// const [mobileDownloadMenuOpen, setMobileDownloadMenuOpen] = useState(false);

// const mobileDownloadMenuRef = useRef<HTMLDivElement>(null);

// const [timelineFilter, setTimelineFilter] = useState('');

// const [pendingCustomRange, setPendingCustomRange] = useState<{ start: string; end: string }>({ start: '', end: '' });

// const [showFilterField, setShowFilterField] = useState(false);

// // Add showCustomPopover state

// const [showCustomPopover, setShowCustomPopover] = useState(false);

// const customSelectRef = useRef<HTMLSelectElement>(null);

// const customPopoverRef = useRef<HTMLDivElement>(null);

// // Removed unused showHelp state

// // Removed temporary unknown status banner and related state

// // NEW: editing lead state

// // eslint-disable-next-line @typescript-eslint/no-unused-vars
// const [editingLead, setEditingLead] = useState<Lead | null>(null);

// const [editingLeadLoading, setEditingLeadLoading] = useState<boolean>(false);

// // Alert state for showing messages

// const [alertMessage, setAlertMessage] = useState('');

// // Appointment modal state - moved inside LeadsPage component

// const [alertType, setAlertType] = useState<'success' | 'error' | 'warning' | 'info'>('info');

// const [showAlert, setShowAlert] = useState(false);

// // Auto-hide alert after 5 seconds

// useEffect(() => {

// if (showAlert) {

// const timer = setTimeout(() => {

//   setShowAlert(false);

//   setAlertMessage('');

//   setAlertType('info');

// }, 5000);

// return () => clearTimeout(timer);

// }

// }, [showAlert]);

// // Function to show alert messages

// const showAlertMessage = (message: string, type: 'success' | 'error') => {

// setAlertMessage(message);

// setAlertType(type);

// setShowAlert(true);

// };


// // Helper function to get proper Lead ID (not MongoDB _id)
// const getLeadId = (lead: any): string => {
// // Check if id exists and is in Lead ID format (LD-XX)
// if (lead.id && typeof lead.id === 'string' && lead.id.startsWith('LD-')) {
//   return lead.id;
// }
// // If id exists but is a MongoDB ObjectId (24 hex characters), try to find the actual Lead ID
// if (lead.id && typeof lead.id === 'string' && lead.id.length === 24 && /^[0-9a-fA-F]{24}$/.test(lead.id)) {
//   // This is a MongoDB ObjectId, not a Lead ID - return null/undefined to indicate missing Lead ID
//   return '';
// }
// // Check _id if it's a Lead ID format
// if (lead._id && typeof lead._id === 'string' && lead._id.startsWith('LD-')) {
//   return lead._id;
// }
// // If nothing matches, return empty string
// return '';
// };

// // Restore fetchLeads function

// const fetchLeads = () => {
// setLoading(true);

// fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`)
// .then((res) => res.json())
// .then((data) => {
//     if (Array.isArray(data) && data.length > 0) {
//  // Normalize lead IDs - ensure id field contains Lead ID, not MongoDB _id
//  const normalizedLeads = data.map((lead: any) => {
//    const leadId = getLeadId(lead);
//    // If id is MongoDB ObjectId, we need to get the actual Lead ID from the database
//    // For now, keep the lead as is but we'll filter out MongoDB _id in display
//    if (leadId) {
//     // Also map potential backend score fields to unified score
//     const scoreVal = lead?.lead_score ?? lead?.ats_score ?? lead?.score;
//     return { ...lead, id: leadId, score: scoreVal };
//    }
//    // If no proper Lead ID found, keep original but mark it
//    return lead;
//  });

//  const sortedLeads = normalizedLeads.sort(
//    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
//  );
//  setLeadsData(sortedLeads);
//  setFilteredLeads(sortedLeads);
//     } else {
//       // Fallback sample data for testing
//       const sampleData: Lead[] = [
//         {
//           id: 1,
//           name: "John Smith",
//           email: "john.smith@example.com",
//           phone: "+1-555-0123",
//           lead_metadata: "Premium Package interest",
//           source: "Website",
//           score: 85,
//           status: "Open",
//           interest: "Premium Package",
//           // lead_type: "Hot Lead",
//           agent: "Sarah Johnson",
//           created_at: new Date().toISOString()
//         },
//         {
//           id: 2,
//           name: "Emily Davis",
//           email: "emily.davis@example.com",
//           phone: "+1-555-0124",
//           lead_metadata: "Basic Package interest",
//           source: "Referral",
//           score: 65,
//           status: "New",
//           interest: "Basic Package",
//           // lead_type: "Warm Lead",
//           agent: "Mike Wilson",
//           created_at: new Date(Date.now() - 86400000).toISOString()
//         },
//         {
//           id: 3,
//           name: "Robert Brown",
//           email: "robert.brown@example.com",
//           phone: "+1-555-0125",
//           lead_metadata: "Enterprise Package interest",
//           source: "Cold Call",
//           score: 45,
//           status: "Closed",
//           interest: "Enterprise Package",
//           // lead_type: "Cold Lead",
//           agent: "Sarah Johnson",
//           created_at: new Date(Date.now() - 172800000).toISOString()
//         }
//       ];
//       setLeadsData(sampleData);
//       setFilteredLeads(sampleData);
//     }
//   })
//   .catch((error) => {
//     console.error('Error fetching leads:', error);
//     // Use sample data on error
//     const sampleData: Lead[] = [
//       {
//         id: 1,
//         name: "John Smith",
//         email: "john.smith@example.com",
//         phone: "+1-555-0123",
//         lead_metadata: "Premium Package interest",
//         source: "Website",
//         score: 85,
//         status: "Open",
//         interest: "Premium Package",
//         // lead_type: "Hot Lead",
//         agent: "Sarah Johnson",
//         created_at: new Date().toISOString()
//       },
//       {
//         id: 2,
//         name: "Emily Davis",
//         email: "emily.davis@example.com",
//         phone: "+1-555-0124",
//         lead_metadata: "Basic Package interest",
//         source: "Referral",
//         score: 65,
//         status: "New",
//         interest: "Basic Package",
//         // lead_type: "Warm Lead",
//         agent: "Mike Wilson",
//         created_at: new Date(Date.now() - 86400000).toISOString()
//       },
//       {
//         id: 3,
//         name: "Robert Brown",
//         email: "robert.brown@example.com",
//         phone: "+1-555-0125",
//         lead_metadata: "Enterprise Package interest",
//         source: "Cold Call",
//         score: 45,
//         status: "Closed",
//         interest: "Enterprise Package",
//         // lead_type: "Cold Lead",
//         agent: "Sarah Johnson",
//         created_at: new Date(Date.now() - 172800000).toISOString()
//       }
//     ];
//     setLeadsData(sampleData);
//     setFilteredLeads(sampleData);
//   })
// .finally(() => setLoading(false));

// };

// // Click-away listener for custom popover

// useEffect(() => {

// function handleClickOutside(event: MouseEvent) {

// if (

// showCustomPopover &&

// customPopoverRef.current &&

// !customPopoverRef.current.contains(event.target as Node) &&

// customSelectRef.current &&

// !customSelectRef.current.contains(event.target as Node)

// ) {

// setShowCustomPopover(false);

// }

// }

// if (showCustomPopover) {

// document.addEventListener("mousedown", handleClickOutside);

// } else {

// document.removeEventListener("mousedown", handleClickOutside);

// }

// return () => {

// document.removeEventListener("mousedown", handleClickOutside);

// };

// }, [showCustomPopover]);

// // Load timelineFilter and customRange from localStorage on mount

// useEffect(() => {

// const saved = localStorage.getItem('timelineFilter');

// if (saved) setTimelineFilter(saved);

// const savedRange = localStorage.getItem('customRange');

// if (savedRange) {
// const parsed = JSON.parse(savedRange);
// if (parsed && typeof parsed === 'object' && 'start' in parsed && 'end' in parsed) {
//   setPendingCustomRange(parsed);
// }
// }

// }, []);

// // Save timelineFilter to localStorage on change

// useEffect(() => {

// localStorage.setItem('timelineFilter', timelineFilter);

// }, [timelineFilter]);

// // Save customRange to localStorage on change (only if custom is selected)

// useEffect(() => {

// if (timelineFilter === 'custom') {

// localStorage.setItem('customRange', JSON.stringify(pendingCustomRange));

// }

// }, [pendingCustomRange, timelineFilter]);

// // CSV export helper

// const exportToCSV = (data: Record<string, unknown>[], filename: string) => {

// try {

// if (!data || data.length === 0) {

// throw new Error('No data to export');

// }

// const replacer = (key: string, value: unknown) => value === null ? '' : value;

// const header = Object.keys(data[0]);

// const csv = [

// header.join(','),

// ...data.map((row: Record<string, unknown>) => header.map(fieldName => JSON.stringify(row[fieldName], replacer)).join(','))

// ].join('\r\n');

// const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });

// const link = document.createElement('a');

// // Create object URL

// const url = URL.createObjectURL(blob);

// link.href = url;

// link.download = filename;

// link.style.display = 'none';

// // Append to body, click, and cleanup

// document.body.appendChild(link);

// link.click();

// // Cleanup

// setTimeout(() => {

// document.body.removeChild(link);

// URL.revokeObjectURL(url);

// }, 100);

// } catch (error) {

// console.error('CSV export error:', error);

// throw error;

// }

// };

// // Handle file upload

// const handleFileUpload = async (file: File) => {

// try {

// // Validate file type (Excel only)

// const allowedTypes = [

//   'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx

//   'application/vnd.ms-excel', // .xls

// ];



// if (!allowedTypes.includes(file.type)) {

//   showAlertMessage('Please upload a valid Excel (.xlsx, .xls) file.', 'error');

//    return;

//  }

//  // Validate file size (max 10MB)

//  const maxSize = 10 * 1024 * 1024; // 10MB

//  if (file.size > maxSize) {

//    showAlertMessage('File size must be less than 10MB.', 'error');

//    return;

//  }

//  showAlertMessage('Uploading file...', 'success');



//  // Create FormData

//  const formData = new FormData();

//  formData.append('file', file);

//  // Upload file to backend

//  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/upload-excel`, {

//    method: 'POST',

//    body: formData,

//  });

//  if (!response.ok) {

//    const errorData = await response.json().catch(() => ({}));

//    throw new Error(errorData.detail || `Upload failed: ${response.statusText}`);

//  }

//  const result = await response.json();

//  const uploadedCount = (typeof result.inserted_leads === 'number')

//    ? result.inserted_leads

//    : (typeof result.valid_leads === 'number')

//      ? result.valid_leads

//      : (typeof result.total_rows === 'number')

//        ? result.total_rows

//        : 0;

//  showAlertMessage(`Successfully uploaded ${uploadedCount} leads from file!`, 'success');



//  // Refresh leads data

//  fetchLeads();



// } catch (error) {

//  console.error('Upload error:', error);

//  showAlertMessage(

//    error instanceof Error ? error.message : 'Failed to upload file. Please try again.',

//    'error'

//  );

// }

// };

// const handleDownloadTemplate = () => {

// try {

//   // Use backend-friendly snake_case headers so upload maps to DB fields correctly

//   const headers = [

//     'name',

//     'email',

//     'phone',

//     'source',

//     'interest',



//     'agent',

//     'message',

//     'lead_score',

//     'status',

//     'date',

//   ];

//   const sampleRow = [

//     'John Doe',

//     'john.doe@example.com',

//     '+1234567890',

//     'Website',

//     '2BHK Apartment',

//     'Buyer',

//     'Sector 62, Noida',

//     '50L-70L',

//     'Noida / Gurgaon',

//     `${process.env.NEXT_PUBLIC_API_URL}/example/listing/123`,

//     'Agent Name',

//     'Looking for a 2BHK near metro',

//     '85',

//     'New',

//     new Date().toISOString().split('T')[0],

//   ];

//   const worksheet = XLSX.utils.aoa_to_sheet([headers, sampleRow]);

//   const columnWidths = [

//     { wch: 20 }, // name

//     { wch: 25 }, // email

//     { wch: 18 }, // phone

//     { wch: 16 }, // source

//     { wch: 22 }, // interest



//     { wch: 16 }, // agent

//     { wch: 28 }, // message

//     { wch: 12 }, // lead_score

//     { wch: 10 }, // status

//     { wch: 14 }, // date

//   ];

//   (worksheet as unknown as Record<string, unknown>)['!cols'] = columnWidths;

//   const workbook = XLSX.utils.book_new();

//   XLSX.utils.book_append_sheet(workbook, worksheet, "CRM Leads Template");

//   const now = new Date();

//   const dateStr = now.toISOString().split('T')[0];

//   const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-');

//   const fileName = `CRM_Leads_Template_${dateStr}_${timeStr}.xlsx`;

//   XLSX.writeFile(workbook, fileName);

//   showAlertMessage(`Template downloaded successfully! File: ${fileName}`, 'success');

// } catch (error) {

//   console.error('Template download error:', error);

//   showAlertMessage('Failed to download template. Please try again.', 'error');

// }

// };

// const handleExport = (type = 'excel') => {

// try {

// // If any rows are selected, export only those; otherwise export all currentLeads

// const leadsToExport = selectedIds.length > 0

// ? currentLeads.filter(lead => selectedIds.includes(lead.id))

// : currentLeads;

// if (leadsToExport.length === 0) {

// showAlertMessage('No data to export. Please select some leads or ensure there are leads to export.', 'error');

// setDownloadMenuOpen(false);

// setMobileDownloadMenuOpen(false);

// return;

// }

// // Formatter for 24-hour time HH:mm:ss

// const formatTime = (date: Date) => {

// const rawH = date.getHours();

// const h12 = rawH % 12 === 0 ? 12 : rawH % 12; // convert to 12-hour, 12 instead of 0

// const hh = String(h12).padStart(2, '0');

// const mm = String(date.getMinutes()).padStart(2, '0');

// const ss = String(date.getSeconds()).padStart(2, '0');

// return `${hh}:${mm}:${ss}`;

// };

// const dataToExport = leadsToExport.map((lead, index) => ({

// '#': index + 1,

// 'Lead ID': lead.id,

// Name: lead.name,

// Email: lead.email,

// Phone: lead.phone,

// Interest: (() => {

// try {

//    const meta = typeof lead.lead_metadata === "string" ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;

//  return meta?.interest || "—";

// } catch {

//  return "—";

// }

// })(),

// Source: lead.source,

// "Lead Score": lead.score ?? "—",

// "Date": `${new Date(lead.created_at).toLocaleDateString("en-GB", {

// day: "numeric",

// month: "short",

// year: "2-digit"

// })}`,

// "Time": `${formatTime(new Date(lead.created_at))}`,

// "File Type": type === 'csv' ? 'CSV' : 'Excel'

// }));

// // Compose file name with date and time

// const now = new Date();

// const yyyy = String(now.getFullYear());

// const mm = String(now.getMonth() + 1).padStart(2, '0');

// const dd = String(now.getDate()).padStart(2, '0');

// const dateStr = `${dd}-${mm}-${yyyy}`;

// const timeStr = formatTime(now); // HH:mm:ss

// const fileExt = type === 'csv' ? 'csv' : 'xlsx';

// const fileName = `leads_${yyyy}-${mm}-${dd}_${dateStr.replace(/-/g,'')}_${timeStr.replace(/:/g,'')}.${fileExt}`;

// if (type === 'csv') {

// exportToCSV(dataToExport, fileName);

// showAlertMessage(`Exported ${leadsToExport.length} leads • File: ${fileName} • Type: ${fileExt.toUpperCase()} • Date: ${dateStr} • Time: ${timeStr}`,'success');

// } else {

// const worksheet = XLSX.utils.json_to_sheet(dataToExport);

// const workbook = XLSX.utils.book_new();

// XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

// XLSX.writeFile(workbook, fileName);

// showAlertMessage(`Exported ${leadsToExport.length} leads • File: ${fileName} • Type: ${fileExt.toUpperCase()} • Date: ${dateStr} • Time: ${timeStr}`,'success');

// }

// } catch (error) {

// console.error('Export error:', error);

// showAlertMessage('Failed to export data. Please try again.', 'error');

// } finally {

// setDownloadMenuOpen(false);

// setMobileDownloadMenuOpen(false);

// }

// };

// const handleSortDate = () => {

// const sorted = [...filteredLeads].sort((a, b) => {

// const dateA = new Date(a.created_at).getTime();

// const dateB = new Date(b.created_at).getTime();

// return sortAsc ? dateA - dateB : dateB - dateA;

// });

// setFilteredLeads(sorted);

// setSortAsc(!sortAsc);

// };

// // total pages is computed inside Pagination; keep page slicing only

// const currentLeads = filteredLeads.slice(

// (currentPage - 1) * leadsPerPage,

// currentPage * leadsPerPage

// );


// // Helper to get IDs for current page

// const currentPageIds = currentLeads.map(lead => lead.id);

// const allSelected = currentPageIds.length > 0 && currentPageIds.every(id => selectedIds.includes(id));

// const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {

// if (e.target.checked) {

// setSelectedIds(prev => Array.from(new Set([...prev, ...currentPageIds])));

// } else {

// setSelectedIds(prev => prev.filter(id => !currentPageIds.includes(id)));

// }

// };

// const handleSelectOne = (id: number) => (e: React.ChangeEvent<HTMLInputElement>) => {

// if (e.target.checked) {

// setSelectedIds(prev => [...prev, id]);

// } else {

// setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));

// }

// };

// // Add click outside to close download menu

// useEffect(() => {

// function handleClickOutside(event: MouseEvent) {

// if (downloadMenuRef.current && !downloadMenuRef.current.contains(event.target as Node)) {

// setDownloadMenuOpen(false);

// }

// if (mobileDownloadMenuRef.current && !mobileDownloadMenuRef.current.contains(event.target as Node)) {

// setMobileDownloadMenuOpen(false);

// }

// }

// if (downloadMenuOpen || mobileDownloadMenuOpen) {

// document.addEventListener("mousedown", handleClickOutside);

// } else {

// document.removeEventListener("mousedown", handleClickOutside);

// }

// return () => {

// document.removeEventListener("mousedown", handleClickOutside);

// };

// }, [downloadMenuOpen, mobileDownloadMenuOpen]);

// // Prevent background scrolling when modal is open

// useEffect(() => {

// if (isCreateModalOpen) {

// // Save current scroll position

// const scrollY = window.scrollY;

// // Prevent scrolling on body

// document.body.style.overflow = 'hidden';

// document.body.style.position = 'fixed';

// document.body.style.top = `-${scrollY}px`;

// document.body.style.width = '100%';

// return () => {

// // Restore scrolling when modal closes

// document.body.style.overflow = '';

// document.body.style.position = '';

// document.body.style.top = '';

// document.body.style.width = '';



// // Restore scroll position

// window.scrollTo(0, scrollY);

// };

// }

// }, [isCreateModalOpen]);

// // Handle Escape key to close help panel

// useEffect(() => {

// const handleEscape = () => {

// // No-op: help overlay removed

// };

// document.addEventListener('keydown', handleEscape);

// return () => document.removeEventListener('keydown', handleEscape);

// }, []);

// // Render Toast using portal above the bell

// // useEffect(() => {

// //   if (error) setError(error);

// // }, [error]);

// // Move the useEffect that closes the modal after error outside of the JSX return, to the top level of the LeadsPage component.

// // useEffect(() => {

// //   if (isCreateModalOpen) {

// //     const timer = setTimeout(() => setIsCreateModalOpen(false), 1200);

// //     return () => clearTimeout(timer);

// //   }

// // }, [isCreateModalOpen]);

// useEffect(() => {

// const handleCloseForm = () => setIsCreateModalOpen(false);

// window.addEventListener("close-lead-form", handleCloseForm);

// // Auto-refresh leads when a lead is added/updated elsewhere in the app

// const handleLeadsUpdated = () => fetchLeads();

// window.addEventListener('leads-updated', handleLeadsUpdated);

// return () => {

// window.removeEventListener("close-lead-form", handleCloseForm);

// window.removeEventListener('leads-updated', handleLeadsUpdated);

// };

// }, []);

// // Filtering logic for filterField and filterQuery

// useEffect(() => {

// let filtered = leadsData;

// // Timeline filter

// if (timelineFilter && timelineFilter !== 'all' && timelineFilter !== '') {

// const now = new Date();

// let start: Date | null = null;

// let end: Date | null = null;

// if (timelineFilter === 'today') {

// start = new Date(now.getFullYear(), now.getMonth(), now.getDate());

// end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

// } else if (timelineFilter === 'yesterday') {

// start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);

// end = new Date(now.getFullYear(), now.getMonth(), now.getDate());

// } else if (timelineFilter === 'last12') {

// start = new Date(now.getTime() - 12 * 60 * 60 * 1000);

// end = now;

// } else if (timelineFilter === 'last30') {

// start = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

// end = now;

// } else if (timelineFilter === 'thisweek') {

// const day = now.getDay();

// start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);

// end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

// } else if (timelineFilter === 'lastweek') {

// const day = now.getDay();

// start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day - 7);

// end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);

// } else if (timelineFilter === 'thismonth') {

// start = new Date(now.getFullYear(), now.getMonth(), 1);

// end = new Date(now.getFullYear(), now.getMonth() + 1, 1);

// } else if (timelineFilter === 'lastmonth') {

// start = new Date(now.getFullYear(), now.getMonth() - 1, 1);

// end = new Date(now.getFullYear(), now.getMonth(), 1);

// } else if (timelineFilter === 'custom' && pendingCustomRange.start && pendingCustomRange.end) {

// start = new Date(pendingCustomRange.start);

// end = new Date(pendingCustomRange.end);

// end.setHours(23, 59, 59, 999);

// }

// if (start && end) {

// filtered = filtered.filter(lead => {

//  const created = new Date(lead.created_at);

//  return created >= start && created < end;

// });

// }

// }

// // Field filter

// if (filterQuery.trim()) {

// const q = filterQuery.trim().toLowerCase();

// filtered = filtered.filter((lead) => {

// if (filterField === 'name') {

//  return lead.name?.toLowerCase().includes(q);

// } else if (filterField === 'email') {

//  return lead.email?.toLowerCase().includes(q);

// } else if (filterField === 'phone') {

//  return lead.phone?.toLowerCase().includes(q);

// } else if (filterField === 'source') {

//  return lead.source?.toLowerCase().includes(q);

// } else if (filterField === 'interest') {

//  let interest = '';

//  try {

//    const meta = typeof lead.lead_metadata === 'string' ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;

//    interest = meta?.interest || '';

//  } catch {}

//  return interest.toLowerCase().includes(q);

// } else if (filterField === 'score') {

//  // Use the getLeadScore function to get the calculated score

//  const calculatedScore = getLeadScore(lead);

//  return String(calculatedScore).toLowerCase().includes(q);

//  } else if (filterField === 'lead') {

//    // Filter by Lead ID

//    return String(lead.id).toLowerCase().includes(q);

//  } else if (filterField === 'agent') {

//    // Filter by agent; match raw value and friendly display name

//    let rawAgent = '';

//    try {

//      const meta = typeof lead.lead_metadata === 'string' ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;

//      rawAgent = (lead.agent && lead.agent.trim()) ? lead.agent : (meta?.agent || '');

//    } catch {

//      rawAgent = (lead.agent && lead.agent.trim()) ? lead.agent : '';

//    }

//    const rawMatch = rawAgent.toLowerCase().includes(q);

//    let displayName = rawAgent;

//    if (displayName && displayName.includes('@')) {

//      const local = displayName.split('@')[0];

//      displayName = local

//        .replace(/[._-]+/g, ' ')

//        .trim()

//        .split(' ')

//        .filter(Boolean)

//        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())

//        .join(' ');

//    }

//    const displayMatch = displayName ? displayName.toLowerCase().includes(q) : false;

//    return rawMatch || displayMatch;

// }

// return false;

// });

// }

// setFilteredLeads(filtered);

// // eslint-disable-next-line react-hooks/exhaustive-deps
// }, [leadsData, filterField, filterQuery, timelineFilter, pendingCustomRange]);

// // Fetch leads on initial mount

// useEffect(() => {

// fetchLeads();
// }, []);

// // Duplicate detection helpers

// const emailCount: Record<string, number> = {};

// const phoneCount: Record<string, number> = {};

// const nameCount: Record<string, number> = {};

// const duplicateGroups: Record<string, string[]> = {};

// leadsData.forEach(lead => {

// if (lead.email) emailCount[lead.email] = (emailCount[lead.email] || 0) + 1;

// if (lead.phone) phoneCount[lead.phone] = (phoneCount[lead.phone] || 0) + 1;

// if (lead.name) nameCount[lead.name] = (nameCount[lead.name] || 0) + 1;

// // Create a unique key for name+email+mobile combination

// const duplicateKey = `${lead.name?.toLowerCase().trim()}-${lead.email?.toLowerCase().trim()}-${lead.phone?.trim()}`;

// if (!duplicateGroups[duplicateKey]) {

// duplicateGroups[duplicateKey] = [];

// }

// duplicateGroups[duplicateKey].push(lead.id.toString());

// });

// // helpers kept for reference; not used in current UI

// // const isEmailDuplicate = (lead: Lead) => lead.email && emailCount[lead.email] > 1;

// // const isPhoneDuplicate = (lead: Lead) => lead.phone && phoneCount[lead.phone] > 1;

// // const isNameDuplicate = (lead: Lead) => lead.name && nameCount[lead.name] > 1;

// // New function to check if lead is a true duplicate (name, email, AND mobile all match)

// const isTrueDuplicate = (lead: Lead) => {

// const duplicateKey = `${lead.name?.toLowerCase().trim()}-${lead.email?.toLowerCase().trim()}-${lead.phone?.trim()}`;

// return duplicateGroups[duplicateKey] && duplicateGroups[duplicateKey].length > 1;

// };

// // Modal state for showing last lead detail

// const [modalLead, setModalLead] = useState<Lead | null>(null);

// const [modalType, setModalType] = useState<'email' | 'phone' | null>(null);

// // const handleCellClick = (type: 'email' | 'phone', value: string) => {

// //   // Find the last (most recent) lead with this email/phone

// //   const filtered = leadsData.filter(l => (type === 'email' ? l.email === value : l.phone === value));

// //   if (filtered.length > 0) {

// //     // Sort by created_at descending

// //     const sorted = filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

// //     setModalLead(sorted[0]);

// //     setModalType(type);

// //   }

// // };

// const closeModal = () => {

// setModalLead(null);

// setModalType(null);

// };

// // Calculate total count for modalType

// const modalCount = modalLead && modalType === 'email'

// ? leadsData.filter(l => l.email === modalLead.email).length

// : modalLead && modalType === 'phone'

// ? leadsData.filter(l => l.phone === modalLead.phone).length

// : 0;

// const [leadScores, setLeadScores] = useState<LeadScore[]>([]);
// // Mirror Lead Integration score cache (id -> score)
// const [scoreCache, setScoreCache] = useState<Record<string, number>>({});

// // Fetch lead scores on mount

// useEffect(() => {
// const fetchLeadScores = async () => {
//   try {
//     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/wk-lead-scores`, {
//       method: 'GET',
//       headers: {
//         'accept': 'application/json',
//       },
//     });

//     if (!response.ok) {
//       console.error('Failed to fetch lead scores:', response.status, response.statusText);
//       setLeadScores([]);
//       return;
//     }

//     const data = await response.json();
//     setLeadScores(Array.isArray(data) ? data : []);
//   } catch (error) {
//     console.error('Error fetching lead scores:', error);
//     setLeadScores([]);
//   }
// };

// fetchLeadScores();
// // Load scores persisted by Lead Integration page (if available)
// try {
//   if (typeof window !== 'undefined') {
//     const cached = localStorage.getItem('leadIntegrationScoreCache');
//     if (cached) setScoreCache(JSON.parse(cached));
//   }
// } catch {}
// }, []);

// // Helper to calculate lead score
// const getLeadScore = React.useCallback((lead: Lead): number | string => {
// // If lead already has a score property, use it
// if (lead.score !== undefined && lead.score !== null) {
//   return lead.score;
// }

// // Check alternative score fields commonly used by backend
// const anyLead = lead as unknown as Record<string, unknown>;
// const altScore = (anyLead?.lead_score as number) ?? (anyLead?.ats_score as number) ?? undefined;
// if (typeof altScore === 'number') return altScore;

// // Try cached per-lead score (same key as Lead Integration)
// try {
//   const key = String(getLeadId(lead) || (lead as any)?._id || (lead as any)?.lead_id || (lead as any)?.leadId || '');
//   if (key && scoreCache && typeof scoreCache[key] === 'number') {
//     return scoreCache[key];
//   }
// } catch {}

// // Try to get interest from lead object first, then from metadata
// let interest = lead.interest || '';

// if (!interest) {
//   try {
//     const meta = typeof lead.lead_metadata === 'string' ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;
//     interest = meta?.interest || '';
//   } catch {}
// }

// // Try to find score for interest
// if (interest && leadScores.length > 0) {
//   const scoreInterest = leadScores.find(
//     (ls) => ls.label && ls.label.trim().toLowerCase() === interest.trim().toLowerCase()
//   );
//   if (scoreInterest) return scoreInterest.score;
// }

// // Try to find score for source
// if (lead.source && leadScores.length > 0) {
//   const scoreSource = leadScores.find(
//     (ls) => ls.label && ls.label.trim().toLowerCase() === lead.source.trim().toLowerCase()
//   );
//   if (scoreSource) return scoreSource.score;
// }

// // Fallback
// return '—';
// }, [leadScores]);

// // Dynamic status summary computation

// const statusCounts = React.useMemo(() => {

// const counts: Record<string, number> = {};

// try {

//   for (const lead of leadsData) {

//     const raw = (lead?.status || '').toString().trim();

//     if (!raw) continue;

//     const key = raw.toLowerCase();

//     counts[key] = (counts[key] || 0) + 1;

//   }

// } catch {}

// return counts;

// }, [leadsData]);


// const getStatusCardClasses = (status: string) => {
// // Handle undefined or null status
// if (!status) {
//   return { badgeBg: 'bg-gray-700', ring: 'hover:ring-2 hover:ring-gray-400 dark:hover:ring-gray-500' };
// }

// const s = status.toLowerCase();

// if (s === 'in process') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'open') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'pending') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'new') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'won') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'lost') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'junk') return { badgeBg: 'bg-gray-700', ring: 'hover:ring-2 hover:ring-gray-400 dark:hover:ring-gray-500' };

// if (s === 'under contract' || s === 'contract') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'hot') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'engaged') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'prospect') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'qualified') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// if (s === 'closed' || s === 'close') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

// return { badgeBg: 'bg-gray-700', ring: 'hover:ring-2 hover:ring-gray-400 dark:hover:ring-gray-500' };

// };

// return (

// <div className="relative min-h-screen bg-gray-50 dark:bg-gray-900">

// {/* Professional Header */}
// <DashboardHeader
// variant="default"
// size="lg"
// title="Leads Management"
// subtitle="Streamline your sales pipeline with advanced lead tracking, intelligent analytics, and smart automation"
// breadcrumbs={[
//   { label: 'Home', href: '/Home' },
//   { label: 'Leads Management', href: '/crm-leads' }
// ]}
// icon={() => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-8 sm:h-8 text-white" aria-hidden="true">
//     <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
//     <circle cx="9" cy="7" r="4"></circle>
//     <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
//     <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//   </svg>
// )}
// />

// <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-12 space-y-6 sm:space-y-8">

// {/* Professional Stats Cards */}
// <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

//  {/* Total Leads Card */}
//  <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-6 lg:p-8 cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
//    {/* Professional gradient overlay */}
//    <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/30 to-[#F5E6BE]/20 dark:from-[#D4AF37]/10 dark:to-[#BF9B63]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//    {/* Card content */}
//    <div className="relative z-10">
//      <div className="flex items-start justify-between mb-6">
//        <div className="p-3 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] shadow-lg shadow-[#D4AF37]/25">
//          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//          </svg>
//        </div>
//        <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
//          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//          </svg>
//          <span className="text-sm font-medium">+12%</span>
//        </div>
//      </div>

//      <div className="space-y-2">
//        <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
//          {leadsData.length.toLocaleString()}
//        </div>
//        <div className="text-gray-600 dark:text-gray-400 font-semibold text-lg">Total Leads</div>
//        <div className="text-sm text-gray-500 dark:text-gray-500">Total leads in the system</div>
//      </div>

//      {/* Progress indicator */}
//      <div className="mt-6">
//        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
//          <span>Conversion Rate</span>
//          <span className="font-semibold">24.5%</span>
//        </div>
//        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
//          <div className="bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] h-2 rounded-full" style={{width: '24.5%'}}></div>
//        </div>
//      </div>
//    </div>

//  </div>

//  {/* Open Leads Card */}
//  <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-6 lg:p-8 cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
//    {/* Professional gradient overlay */}
//    <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/30 to-[#F5E6BE]/20 dark:from-[#D4AF37]/10 dark:to-[#BF9B63]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//    {/* Card content */}
//    <div className="relative z-10">
//      <div className="flex items-start justify-between mb-6">
//        <div className="p-3 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] shadow-lg shadow-[#D4AF37]/25">
//          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//          </svg>
//        </div>
//        <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
//          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//          </svg>
//          <span className="text-sm font-medium">Active</span>
//        </div>
//      </div>

//      <div className="space-y-2">
//        <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
//          {statusCounts['open'] || 0}
//        </div>
//        <div className="text-gray-600 dark:text-gray-400 font-semibold text-lg">Open Leads</div>
//       <div className="text-sm text-gray-500 dark:text-gray-500">Leads in progress</div>
//      </div>

//      {/* Progress indicator */}
//      <div className="mt-6">
//        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
//          <span>Response Time</span>
//          <span className="font-semibold">2.4 h</span>
//        </div>
//        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
//          <div className="bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] h-2 rounded-full" style={{width: '75%'}}></div>
//        </div>
//      </div>
//    </div>

//  </div>

//  {/* New Leads Card */}
//  <div className="group relative overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 rounded-3xl p-6 lg:p-8 cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
//    {/* Professional gradient overlay */}
//    <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6BE]/30 to-[#F5E6BE]/20 dark:from-[#D4AF37]/10 dark:to-[#BF9B63]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//    {/* Card content */}
//    <div className="relative z-10">
//      <div className="flex items-start justify-between mb-6">
//        <div className="p-3 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] shadow-lg shadow-[#D4AF37]/25">
//          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//          </svg>
//        </div>
//        <div className="flex items-center gap-1 text-[#D4AF37] dark:text-[#F5E6BE]">
//          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//          </svg>
//          <span className="text-sm font-medium">Today</span>
//        </div>
//      </div>

//      <div className="space-y-2">
//        <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white group-hover:text-[#D4AF37] dark:group-hover:text-[#F5E6BE] transition-colors duration-300">
//          {statusCounts['new'] || 0}
//        </div>
//        <div className="text-gray-600 dark:text-gray-400 font-semibold text-lg">New Leads</div>
//       <div className="text-sm text-gray-500 dark:text-gray-500">New opportunities</div>
//      </div>

//      {/* Progress indicator */}
//      <div className="mt-6">
//        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
//          <span>Growth Rate</span>
//          <span className="font-semibold">+18%</span>
//        </div>
//        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
//          <div className="bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] h-2 rounded-full" style={{width: '65%'}}></div>
//        </div>
//      </div>
//    </div>

//  </div>

//    </div>

// {/* Enhanced Control Bar */}
// <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-4 sm:p-6">
// <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
//   {/* Search Bar */}
//   <div className="flex-1 relative">
//     <div className="relative">
//       <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
//         <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//         </svg>
//       </div>
//       <input
//         type="text"
//        placeholder="Search leads by name, email, phone number, or score..."
//         value={filterQuery}
//         onChange={(e) => setFilterQuery(e.target.value)}
//         className="w-full pl-10 sm:pl-12 pr-4 py-2 sm:py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-200 text-sm sm:text-base"
//       />
//     </div>
//  </div>

//   {/* Action Buttons */}
//   <div className="flex flex-wrap items-center gap-2 sm:gap-3">
//     {/* Filters Button */}
//     <div className="relative">
//       <button 
//         onClick={() => setShowFilterField(!showFilterField)}
//         className={`inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 sm:py-3 font-medium rounded-full border transition-all duration-200 hover:scale-105 text-xs sm:text-sm ${
//           timelineFilter === 'custom' && pendingCustomRange.start && pendingCustomRange.end
//             ? 'bg-blue-50 dark:bg-[#D4AF37]/20 text-[#D4AF37] dark:text-[#F5E6BE] border-[#F5E6BE] dark:border-[#BF9B63]'
//             : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600'
//         }`}
//       >
//         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
//         </svg>
//         Filters
//         {timelineFilter === 'custom' && pendingCustomRange.start && pendingCustomRange.end && (
//           <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/20 text-[#D4AF37] dark:text-[#F5E6BE]">
//             {new Date(pendingCustomRange.start).toLocaleDateString()} - {new Date(pendingCustomRange.end).toLocaleDateString()}
//        </span>
//         )}
//         <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </svg>
//       </button>

//       {/* Filter Dropdown */}
//       {showFilterField && (
//         <div className="absolute top-full left-0 mt-2 w-72 sm:w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50">
//           <div className="p-4">
//             <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Filter Options</h3>
//             <div className="space-y-3">
//        <div>
//                 <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Filter by Field</label>
//                 <select
//                   value={filterField}
//                   onChange={(e) => setFilterField(e.target.value)}
//                   className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
//                 >
//                   <option value="name">Name</option>
//                   <option value="email">Email</option>
//                   <option value="phone">Phone</option>
//                   <option value="source">Source</option>
//                   <option value="interest">Interest</option>
//                   <option value="score">Score</option>
//                   <option value="lead">Lead ID</option>
//                   <option value="agent">Agent</option>
//                 </select>
//    </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Timeline Filter</label>
//                 <select
//                   value={timelineFilter}
//                   onChange={(e) => {
//                     setTimelineFilter(e.target.value);
//                     if (e.target.value !== 'custom') {
//                       setPendingCustomRange({ start: '', end: '' });
//                     }
//                   }}
//                   className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
//                 >
//                   <option value="">All Time</option>
//                   <option value="today">Today</option>
//                   <option value="yesterday">Yesterday</option>
//                   <option value="thisweek">This Week</option>
//                   <option value="lastweek">Last Week</option>
//                   <option value="thismonth">This Month</option>
//                   <option value="lastmonth">Last Month</option>
//                   <option value="custom">Custom Range</option>
//                 </select>
//  </div>

//               {/* Custom Date Range Picker */}
//               {timelineFilter === 'custom' && (
//                 <div className="space-y-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
//                   <div className="flex items-center gap-2">
//                     <svg className="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                     </svg>
//                     <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Custom Date Range</span>
//                   </div>
//                   <div className="grid grid-cols-2 gap-3">
//        <div>
//                       <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Start Date</label>
//                       <input
//                         type="date"
//                         value={pendingCustomRange.start}
//                         onChange={(e) => setPendingCustomRange(prev => ({ ...prev, start: e.target.value }))}
//                         className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">End Date</label>
//                       <input
//                         type="date"
//                         value={pendingCustomRange.end}
//                         onChange={(e) => setPendingCustomRange(prev => ({ ...prev, end: e.target.value }))}
//                         className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
//                       />
//                     </div>
//                   </div>
//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => {
//                         if (pendingCustomRange.start && pendingCustomRange.end) {
//                           setTimelineFilter('custom');
//                           setShowFilterField(false);
//                         } else {
//                           alert('Please select both start and end dates');
//                         }
//                       }}
//                       className="flex-1 px-3 py-2 text-xs font-medium text-white bg-[#D4AF37] rounded-lg hover:bg-[#BF9B63] transition-colors"
//                     >
//                       Apply Range
//                     </button>
//                     <button
//                       onClick={() => {
//                         setPendingCustomRange({ start: '', end: '' });
//                         setTimelineFilter('');
//                       }}
//                       className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
//                     >
//                       Clear
//                     </button>
//                   </div>
//                 </div>
//               )}
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => {
//                     setFilterQuery('');
//                     setTimelineFilter('');
//                     setPendingCustomRange({ start: '', end: '' });
//                     setShowFilterField(false);
//                   }}
//                   className="flex-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
//                 >
//                   Clear
//                 </button>
//                 <button
//                   onClick={() => setShowFilterField(false)}
//                   className="flex-1 px-3 py-2 text-sm font-medium text-white bg-[#D4AF37] rounded-lg hover:bg-[#BF9B63] transition-colors"
//                 >
//                   Apply
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//        </div>

//     {/* Upload Button */}
//     <div className="relative">
//       <input
//         type="file"
//         id="file-upload"
//         accept=".csv,.xlsx,.xls"
//         onChange={(e) => {
//           const file = e.target.files?.[0];
//           if (file) {
//             handleFileUpload(file);
//           }
//         }}
//         className="hidden"
//       />
//       <label
//         htmlFor="file-upload"
//         className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 sm:py-3 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-full border border-gray-200 dark:border-gray-600 transition-all duration-200 hover:scale-105 cursor-pointer text-xs sm:text-sm"
//       >
//         <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
//         </svg>
//         <span className="hidden sm:inline">Upload</span>
//         <span className="sm:hidden">📤</span>
//       </label>
//      </div>

//     {/* Download Button */}
//     <div className="relative" ref={downloadMenuRef}>
//       <button 
//         onClick={() => setDownloadMenuOpen(!downloadMenuOpen)}
//         className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 sm:py-3 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-full border border-gray-200 dark:border-gray-600 transition-all duration-200 hover:scale-105 text-xs sm:text-sm"
//       >
//         <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//         </svg>
//         <span className="hidden sm:inline">Download</span>
//         <span className="sm:hidden">📥</span>
//         <svg className="w-2 h-2 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </svg>
//       </button>

//       {/* Download Dropdown */}
//       {downloadMenuOpen && (
//         <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50">
//           <div className="py-2">
//             <button
//               onClick={() => {
//                 handleExport('csv');
//                 setDownloadMenuOpen(false);
//               }}
//               className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//               Download CSV
//             </button>
//             <button
//               onClick={() => {
//                 handleExport('xlsx');
//                 setDownloadMenuOpen(false);
//               }}
//               className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//               Download Excel
//             </button>
//             <button
//               onClick={() => {
//                 handleDownloadTemplate();
//                 setDownloadMenuOpen(false);
//               }}
//               className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//               Download Template
//             </button>
//        </div>
//         </div>
//       )}
// </div>

//     {/* Refresh Button */}
//     <button 
//       onClick={fetchLeads}
//       className="inline-flex items-center gap-2 px-2 py-3 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-full border border-gray-200 dark:border-gray-600 transition-all duration-200 hover:scale-105"
//     >
//       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//       </svg>
//       Refresh
//     </button>

//     {/* Create Button */}
//     <button 
//       onClick={() => setIsCreateModalOpen(true)}
//       className="inline-flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] hover:from-[#BF9B63] hover:to-[#C8A45A] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 animate-pulse text-sm sm:text-base"
//     >
//       <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//       </svg>
//       <span className="hidden sm:inline">Create Lead</span>
//       <span className="sm:hidden">Create</span>
//     </button>
//   </div>
// </div>
// </div>




// {/* Alert Messages */}

// {showAlert && (

//  <div className="fixed top-24 right-6 z-[99999] w-96 max-w-sm">

//    <Alert

//      variant={alertType}

//      title={alertType === 'success' ? 'Success' : alertType === 'error' ? 'Error' : 'Info'}

//      message={alertMessage}

//      showLink={false}

//    />

//  </div>

// )}

// {/* Enhanced Leads Table */}
// <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
// <div className="px-3 py-4 border-b border-gray-200 dark:border-gray-700">
//   <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Leads Table</h3>
//   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and track all leads in one place</p>
// </div>

//    {/* Desktop Table View */}
// <div className="hidden lg:block w-full">
//   <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-gray-800">
//     <div className="min-w-[1200px]">
//     <Table className="w-full">

//       <TableHeader className="bg-gray-50 dark:bg-gray-700/50">
//         <TableRow className="hover:bg-transparent">
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-12">
//             <input 
//               type="checkbox" 
//               checked={allSelected} 
//               onChange={handleSelectAll}
//               className="w-4 h-4 text-[#D4AF37] bg-gray-100 border-gray-300 rounded focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
//             />
//              </th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-16">ID</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-28">Name</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-36">Email</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-32">Company</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-32">Appointment</th>
//          <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-28">Mobile</th>
//          <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-24">Agent</th>
//          <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-28">Assign Status</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-24">Interest</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-24">Source</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-20">Score</th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-20">Status</th>
//           <th onClick={handleSortDate} className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 cursor-pointer w-24 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
//                Date {sortAsc ? <ArrowUp className="inline w-4 h-4 ml-1" /> : <ArrowDown className="inline w-4 h-4 ml-1" />}
//              </th>
//           <th className="px-3 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 w-20">Actions</th>
//            </TableRow>
//          </TableHeader>

//          <TableBody>

//           {loading ? (
//             // Enhanced Loading State with Skeleton
//             Array.from({ length: 5 }).map((_, index) => (
//               <TableRow key={`skeleton-${index}`} className="border-b border-gray-200 dark:border-gray-700">
//                 <td className="px-3 py-4">
//                   <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                </td>
//                 <td className="px-3 py-4">
//                   <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="flex items-center gap-3">
//                     <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                     <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                   </div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-32 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-28 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-28 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-20 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-24 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-20 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-24 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                 </td>
//                 <td className="px-3 py-4">
//                   <div className="flex gap-1">
//                     <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
//                     <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
//                     <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
//                   </div>
//                 </td>
//              </TableRow>
//             ))
//            ) : (
//              currentLeads.length === 0 ? (
//                <TableRow>
//                 <td colSpan={15} className="px-6 py-12 text-center">
//                   <div className="flex flex-col items-center gap-4">
//                     <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
//                       <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                       </svg>
//                     </div>
//                     <div>
//                       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No leads found</h3>
//                       <p className="text-gray-500 dark:text-gray-400 mb-4">Get started by creating your first lead or importing existing ones.</p>
//                       <button
//                         onClick={() => setIsCreateModalOpen(true)}
//                         className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white font-medium rounded-lg transition-colors duration-200"
//                       >
//                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                         </svg>
//                         Create Lead
//                       </button>
//                     </div>
//                   </div>
//                 </td>
//                </TableRow>

//              ) : (

//                currentLeads.map((lead) => (

//                  <TableRow
//                    key={lead.id}
//                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gradient-to-r hover:from-[#F5E6BE]/30 hover:to-[#F5E6BE]/30 dark:hover:from-[#D4AF37]/10 dark:hover:to-[#D4AF37]/10 transition-all duration-200 group"
//                  >

//                    <td className="px-3 py-4">
//                      <input 
//                        type="checkbox" 
//                        checked={selectedIds.includes(lead.id)} 
//                        onChange={handleSelectOne(lead.id)}
//                        className="w-4 h-4 text-[#D4AF37] bg-gray-100 border-gray-300 rounded focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
//                      />
//                    </td>

//                    <td className="px-3 py-4 font-semibold whitespace-nowrap">

//                      <button

//                        onClick={async () => {

//                          // Update status to "Open" when clicking on Lead ID

//                          if (lead.status !== 'Open') {

//                            try {

//                              const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/${lead.id}/status`, {

//                                method: 'PUT',

//                                headers: {

//                                  'accept': 'application/json',

//                                  'Content-Type': 'application/json',

//                                },

//                                body: JSON.stringify({

//                                  status: 'Open',

//                                  updated_by: 'Admin',

//                                  notes: 'Status automatically changed to Open when viewing chat',

//                                  timestamp: new Date().toISOString(),

//                                }),

//                              });



//                              if (response.ok) {

//                                // Update local state

//                                setLeadsData(prevLeads =>

//                                  prevLeads.map(l =>

//                                    l.id === lead.id ? { ...l, status: 'Open' } : l

//                                  )

//                                );

//                                setFilteredLeads(prevLeads =>

//                                  prevLeads.map(l =>

//                                    l.id === lead.id ? { ...l, status: 'Open' } : l

//                                  )

//                                );

//                              }

//                            } catch (error) {

//                              console.error('Error updating status to Open:', error);

//                            }

//                          }



//                          // Navigate to chat page

//                          router.push(`/crm-leads/crm-threads/${lead.id}`);

//                        }}

//                        className={`inline-flex items-center gap-2 font-semibold transition-all duration-200 ${
//                          isTrueDuplicate(lead)
//                            ? 'bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/20 border border-[#D4AF37] dark:border-[#BF9B63] text-[#D4AF37] dark:text-[#F5E6BE] rounded-full px-3 py-1 text-sm hover:bg-[#F5E6BE]/40 dark:hover:bg-[#D4AF37]/30 hover:scale-105'
//                            : 'text-[#D4AF37] hover:text-[#D4AF37] hover:underline hover:scale-105'
//                        }`}

//                      >

//                       <span className="inline-flex items-center gap-1">

//                         <span>{getLeadId(lead) || '—'}</span>

//                         <svg className="w-3 h-3 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">

//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />

//                         </svg>

//                       </span>

//                      </button>

//                    </td>

//                   <td className="px-3 py-4">
//                     <div className="flex items-center gap-3 group">
//                       <div className="w-8 h-8 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-full flex items-center justify-center text-white font-semibold text-sm">
//                         {lead.name?.charAt(0)?.toUpperCase() || '?'}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         {(() => {
//                           const safeId = (getLeadId(lead) || (typeof (lead as any)?.id === 'string' ? (lead as any).id : '') || (typeof (lead as any)?._id === 'string' ? (lead as any)._id : '')).toString();
//                           const href = safeId && safeId !== 'undefined' ? `/lead-integration/${encodeURIComponent(safeId)}` : '/lead-integration';
//                           return (
//                         <Link
//                           href={href}
//                           className="inline-flex items-center gap-2 font-medium text-[#D4AF37] hover:text-[#D4AF37] dark:text-[#F5E6BE] dark:hover:text-[#F5E6BE] truncate hover:underline transform transition-transform duration-150 group-hover:scale-105"
//                           title={lead.name || 'No name'}
//                           onClick={(e) => { if (!safeId) { e.preventDefault(); e.stopPropagation(); } }}
//                         >
//                           <span className="truncate max-w-[220px]">{lead.name || 'No name'}</span>
//                           <svg className="w-3 h-3 inline-block opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                           </svg>
//                         </Link>
//                           );
//                         })()}
//                       </div>
//                     </div>
//                   </td>

//                    <td className="px-3 py-4">
//                      <div className="flex items-center gap-2">
//                        <span className="inline-block px-3 py-1 rounded-full text-sm font-medium border shadow whitespace-nowrap max-w-full overflow-hidden text-ellipsis bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-900/20 dark:text-sky-300 dark:border-sky-700" title={lead.email}>
//                          {lead.email}
//                        </span>
//                        <button
//                          onClick={() => {
//                            navigator.clipboard.writeText(lead.email);
//                            // You could add a toast notification here
//                          }}
//                          className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
//                          title="Copy email"
//                        >
//                          <svg className="w-4 h-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
//                          </svg>
//                        </button>
//                      </div>
//                    </td>

//                    <td className="px-3 py-4">
//                      <div className="text-gray-900 dark:text-white font-medium truncate max-w-[200px]" title={lead.company_name || 'No company'}>
//                        {lead.company_name || '—'}
//                      </div>
//                    </td>

//                    <td className="px-3 py-4">
//                      {lead.appointment_count && lead.appointment_count > 0 ? (
//                        <button 
//                          onClick={() => openAppointmentModal(lead)}
//                          className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] hover:bg-[#F5E6BE]/40 transition-colors cursor-pointer"
//                          title={`Click to view ${lead.appointment_count} appointment(s)`}
//                        >
//                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                          </svg>
//                          {lead.appointment_count}
//                        </button>
//                      ) : (
//                        <span className="px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap bg-gray-100 text-gray-600 border-gray-300">0</span>
//                      )}
//                    </td>

//                    <td className="px-3 py-4" style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}>
//                      <div className="text-gray-900 dark:text-white font-medium" title={lead.phone}>
//                          {lead.phone}
//                        </div>
//                    </td>

//                  <td className="px-3 py-3 text-gray-800 dark:text-white text-sm whitespace-nowrap">

//                     {(() => {

//                       try {

//                         const metadata = typeof lead.lead_metadata === "string" ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;
//                         const rawAgentCandidate =
//                           (lead as any)?.assignment?.assigned_to_name ||
//                           (lead as any)?.assignment_results?.assigned_agent?.name ||
//                           (lead as any)?.assigned_to_name ||
//                           (lead as any)?.assignment?.assigned_to ||
//                           (lead as any)?.assignment_results?.assigned_agent?.agent_id ||
//                           (lead.agent && lead.agent.trim() ? lead.agent : (metadata?.agent || "—"));

//                         let displayName = rawAgentCandidate;

//                         if (typeof displayName === 'string' && displayName.includes('@')) {

//                           const local = displayName.split('@')[0];

//                           displayName = local

//                             .replace(/[._-]+/g, ' ')

//                             .trim()

//                             .split(' ')

//                             .filter(Boolean)

//                             .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())

//                             .join(' ');

//                           if (!displayName) displayName = '—';

//                         }

//                         return (

//                           <span className="px-4 py-1 rounded-full text-sm font-semibold border shadow whitespace-nowrap max-w-[160px] overflow-hidden text-ellipsis bg-teal-100 text-teal-800 border-teal-300">{displayName}</span>

//                         );

//                       } catch {

//                         return (

//                           <span className="px-4 py-1 rounded-full text-sm font-semibold border shadow whitespace-nowrap max-w-[160px] overflow-hidden text-ellipsis bg-teal-100 text-teal-800 border-teal-300">—</span>

//                         );

//                       }

//                     })()}

//                   </td>

//                   {/* Assign Status */}
//                   <td className="px-3 py-3 text-gray-800 dark:text-white text-sm whitespace-nowrap">
//                     {(() => {
//                       const isAssigned = !!(
//                         (lead as any)?.assignment?.assigned_to ||
//                         (lead as any)?.assignment_results?.assigned_agent
//                       );
//                       const label = isAssigned ? 'Assigned' : 'Unassigned';
//                       const classes = isAssigned
//                         ? 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700'
//                         : 'bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-300 dark:border-gray-700';
//                       return (
//                         <span className={`px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap ${classes}`}>
//                           {label}
//                         </span>
//                       );
//                     })()}
//                   </td>

//                    <td className="px-3 py-3 text-gray-800 dark:text-white text-sm whitespace-nowrap">

//                      {(() => {

//                        try {

//                          // First try to get interest from lead_metadata

//                          const metadata = typeof lead.lead_metadata === "string" ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;

//                          let interestValue = metadata?.interest || "—";



//                          // If not found in metadata, try top-level interest field

//                          if (interestValue === "—" && lead.interest) {

//                            interestValue = lead.interest;

//                          }



//                          return (

//                            <span className="px-4 py-1 rounded-full text-sm font-semibold border shadow whitespace-nowrap max-w-[160px] overflow-hidden text-ellipsis bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37]">{interestValue}</span>

//                          );

//                        } catch {

//                          return "—";

//                        }

//                      })()}

//                    </td>


//                    <td className="px-3 py-3 text-gray-800 dark:text-white text-sm whitespace-nowrap">

//                      {(() => {

//                        try {

//                          const sourceValue = lead.source;

//                          return (

//                            <span className="px-4 py-1 rounded-full text-sm font-semibold border shadow whitespace-nowrap max-w-[160px] overflow-hidden text-ellipsis bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37]">{sourceValue}</span>

//                          );

//                        } catch {

//                          return "—";

//                        }

//                      })()}

//                    </td>

//                    <td className="px-3 py-4">
//                      {(() => {
//                        const score = getLeadScore(lead);
//                        const numericScore = typeof score === 'number' ? score : parseInt(score.toString()) || 0;
//                        const percentage = Math.min(Math.max(numericScore, 0), 100);

//                        return (
//                          <div className="flex items-center gap-2">
//                            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
//                              <div 
//                                className="bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] h-2 rounded-full transition-all duration-300"
//                                style={{ width: `${percentage}%` }}
//                              ></div>
//                            </div>
//                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 min-w-[2rem] text-right">
//                              {percentage}%
//                            </span>
//                          </div>
//                        );
//                      })()}
//                    </td>

//                    <td className="px-3 py-3 text-gray-800 dark:text-white text-sm whitespace-nowrap capitalize">

//                      {(() => {

//                        const status = lead.status || 'new';

//                        const statusLower = status.toLowerCase();



//                        // Define status colors based on the image

//                        let statusClasses = '';

//                        if (statusLower === 'in process') {

//                          statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                        } else if (statusLower === 'open') {

//                          statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';


//                        } else if (statusLower === 'new') {

//                          statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                        } else if (statusLower === 'won') {

//                          statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                        } else if (statusLower === 'lost') {

//                          statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                        } else if (statusLower === 'prospect') {

//                          statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                        } else if (statusLower === 'qualified') {

//                          statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                        } else {

//                          // Default color for unknown statuses

//                          statusClasses = 'bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-300 dark:border-gray-700';

//                        }



//                        return (

//                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap ${statusClasses}`}>

//                            {status}

//                          </span>

//                        );

//                      })()}

//                    </td>

//                    <td className="px-3 py-4 text-gray-900 dark:text-white text-sm" style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}>
//                         <div className="whitespace-nowrap">
//                         {new Date(lead.created_at).toLocaleDateString("en-GB", {
//                           day: "numeric",
//                           month: "short",
//                           year: "2-digit"
//                         })}
//                         </div>
//                    </td>

//                    <td className="px-3 py-4">
//                      <div className="flex items-center gap-1">
//                       <button
//                          title="Edit lead"
//                          className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-[#D4AF37] dark:hover:text-[#F5E6BE] hover:bg-[#F5E6BE]/30 dark:hover:bg-[#D4AF37]/20 transition-all duration-200 hover:scale-110"
//                         onClick={async (e) => {
//                           e.preventDefault();
//                           setIsCreateModalOpen(true);
//                           setEditingLead(null);
//                           setEditingLeadLoading(true);
//                           try {
//                              const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`);
//                             const list = await res.json();
//                             const fresh = Array.isArray(list) ? list.find((l: Lead) => l.id === lead.id) : null;
//                             setEditingLead(fresh || lead);
//                           } catch (err) {
//                             console.error('Failed to fetch lead for edit:', err);
//                             setEditingLead(lead);
//                             showAlertMessage('Failed to fetch fresh lead data. Using cached values.', 'error');
//                           } finally {
//                             setEditingLeadLoading(false);
//                            }
//                          }}
//                        >
//                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                          </svg>
//                        </button>
//                     </div>
//                   </td>

//                  </TableRow>

//                ))

//              )

//            )}

//          </TableBody>

//        </Table>
//       </div>
//      </div>

//    </div>

//    {/* Tablet View */}
//    <div className="hidden md:block lg:hidden">
//      <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-gray-800">
//        <div className="min-w-[800px]">
//          <Table className="w-full">
//            <TableHeader className="bg-gray-50 dark:bg-gray-700/50">
//              <TableRow className="hover:bg-transparent">
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-12">
//                  <input 
//                    type="checkbox" 
//                    checked={allSelected} 
//                    onChange={handleSelectAll}
//                    className="w-4 h-4 text-[#D4AF37] bg-gray-100 border-gray-300 rounded focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
//                  />
//                </th>
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-16">ID</th>
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-24">Name</th>
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-32">Email</th>
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-28">Appointment</th>
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-24">Mobile</th>
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-24">Source</th>
//               <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-20">Score</th>
//               <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-24">Assign Status</th>
//               <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-20">Status</th>
//                <th onClick={handleSortDate} className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 cursor-pointer w-24 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
//                  Date {sortAsc ? <ArrowUp className="inline w-4 h-4 ml-1" /> : <ArrowDown className="inline w-4 h-4 ml-1" />}
//                </th>
//                <th className="px-2 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 w-20">Actions</th>
//              </TableRow>
//            </TableHeader>
//            <TableBody>
//      {loading ? (
//                Array.from({ length: 5 }).map((_, index) => (
//                  <TableRow key={`tablet-skeleton-${index}`} className="border-b border-gray-200 dark:border-gray-700">
//                    <td className="px-2 py-3">
//                      <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="flex items-center gap-2">
//                        <div className="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                        <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                      </div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-32 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-24 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-20 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="flex gap-1">
//                        <div className="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                        <div className="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                        <div className="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                      </div>
//                    </td>
//                  </TableRow>
//                ))
//              ) : currentLeads.length === 0 ? (
//                <TableRow>
//                  <td colSpan={11} className="px-4 py-12 text-center">
//                    <div className="flex flex-col items-center gap-4">
//                      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
//                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                        </svg>
//                      </div>
//                      <div>
//                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No leads found</h3>
//                        <p className="text-gray-500 dark:text-gray-400 mb-4">Get started by creating your first lead.</p>
//                        <button
//                          onClick={() => setIsCreateModalOpen(true)}
//                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white font-medium rounded-lg transition-colors duration-200"
//                        >
//                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                          </svg>
//                          Create Lead
//                        </button>
//                      </div>
//                    </div>
//                  </td>
//                </TableRow>
//              ) : (
//                currentLeads.map((lead) => (
//                  <TableRow
//                    key={lead.id}
//                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gradient-to-r hover:from-[#F5E6BE]/30 hover:to-[#F5E6BE]/30 dark:hover:from-[#D4AF37]/10 dark:hover:to-[#D4AF37]/10 transition-all duration-200 group"
//                  >
//                    <td className="px-2 py-3">
//                      <input 
//                        type="checkbox" 
//                        checked={selectedIds.includes(lead.id)} 
//                        onChange={handleSelectOne(lead.id)}
//                        className="w-4 h-4 text-[#D4AF37] bg-gray-100 border-gray-300 rounded focus:ring-[#D4AF37] dark:focus:ring-[#F5E6BE] dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
//                      />
//                    </td>
//                    <td className="px-2 py-3 font-semibold whitespace-nowrap">
//                      <button
//                        onClick={async () => {
//                          if (lead.status !== 'Open') {
//                            try {
//                              const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/${lead.id}/status`, {
//                                method: 'PUT',
//                                headers: {
//                                  'accept': 'application/json',
//                                  'Content-Type': 'application/json',
//                                },
//                                body: JSON.stringify({
//                                  status: 'Open',
//                                  updated_by: 'Admin',
//                                  notes: 'Status automatically changed to Open when viewing chat',
//                                  timestamp: new Date().toISOString(),
//                                }),
//                              });

//                              if (response.ok) {
//                                setLeadsData(prevLeads =>
//                                  prevLeads.map(l =>
//                                    l.id === lead.id ? { ...l, status: 'Open' } : l
//                                  )
//                                );
//                                setFilteredLeads(prevLeads =>
//                                  prevLeads.map(l =>
//                                    l.id === lead.id ? { ...l, status: 'Open' } : l
//                                  )
//                                );
//                              }
//                            } catch (error) {
//                              console.error('Error updating status to Open:', error);
//                            }
//                          }
//                          router.push(`/crm-leads/crm-threads/${lead.id}`);
//                        }}
//                        className={`inline-flex items-center gap-1 font-semibold transition-all duration-200 ${
//                          isTrueDuplicate(lead)
//                            ? 'bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/20 border border-[#D4AF37] dark:border-[#BF9B63] text-[#D4AF37] dark:text-[#F5E6BE] rounded-full px-2 py-1 text-xs hover:bg-[#F5E6BE]/40 dark:hover:bg-[#D4AF37]/30 hover:scale-105'
//                            : 'text-[#D4AF37] hover:text-[#D4AF37] hover:underline hover:scale-105'
//                        }`}
//                      >
//                        {getLeadId(lead) || '—'}
//                        <svg className="w-3 h-3 text-[#F5E6BE]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                        </svg>
//                      </button>
//                    </td>
//                   <td className="px-2 py-3">
//                     <div className="flex items-center gap-2 group">
//                       <div className="w-6 h-6 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-full flex items-center justify-center text-white font-semibold text-xs">
//                         {lead.name?.charAt(0)?.toUpperCase() || '?'}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         {(() => {
//                           const safeId = (getLeadId(lead) || (typeof (lead as any)?.id === 'string' ? (lead as any).id : '') || (typeof (lead as any)?._id === 'string' ? (lead as any)._id : '')).toString();
//                           const href = safeId && safeId !== 'undefined' ? `/lead-integration/${encodeURIComponent(safeId)}` : '/lead-integration';
//                           return (
//                         <Link
//                           href={href}
//                           className="inline-flex items-center gap-2 font-medium text-[#D4AF37] hover:text-[#D4AF37] dark:text-[#F5E6BE] dark:hover:text-[#F5E6BE] truncate text-sm hover:underline transform transition-transform duration-150 group-hover:scale-105"
//                           title={lead.name || 'No name'}
//                           onClick={(e) => { if (!safeId) { e.preventDefault(); e.stopPropagation(); } }}
//                         >
//                           <span className="truncate max-w-[160px]">{lead.name || 'No name'}</span>
//                           <svg className="w-3 h-3 inline-block opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                           </svg>
//                         </Link>
//                           );
//                         })()}
//                       </div>
//                     </div>
//                   </td>
//                    <td className="px-2 py-3">
//                      <div className="flex items-center gap-1">
//                        <span className="inline-block px-2 py-1 rounded-full text-xs font-medium border shadow whitespace-nowrap max-w-full overflow-hidden text-ellipsis bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-900/20 dark:text-sky-300 dark:border-sky-700" title={lead.email}>
//                          {lead.email}
//                        </span>
//                        <button
//                          onClick={() => {
//                            navigator.clipboard.writeText(lead.email);
//                          }}
//                          className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
//                          title="Copy email"
//                        >
//                          <svg className="w-3 h-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
//                          </svg>
//                        </button>
//                      </div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="text-gray-900 dark:text-white font-medium text-sm truncate max-w-[150px]" title={lead.company_name || 'No company'}>
//                        {lead.company_name || '—'}
//                      </div>
//                    </td>
//                    <td className="px-2 py-3">
//                      {lead.appointment_count && lead.appointment_count > 0 ? (
//                        <button 
//                          onClick={() => openAppointmentModal(lead)}
//                          className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] hover:bg-[#F5E6BE]/40 transition-colors cursor-pointer"
//                          title={`Click to view ${lead.appointment_count} appointment(s)`}
//                        >
//                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                          </svg>
//                          {lead.appointment_count}
//                        </button>
//                      ) : (
//                        <span className="px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap bg-gray-100 text-gray-600 border-gray-300">0</span>
//                      )}
//                    </td>
//                    <td className="px-2 py-3" style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}>
//                      <div className="text-gray-900 dark:text-white font-medium text-sm" title={lead.phone}>
//                        {lead.phone}
//                      </div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-[#F5E6BE]/30 text-[#D4AF37] border border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]">
//                        {lead.source}
//                      </span>
//                    </td>
//                    <td className="px-2 py-3">
//                      {(() => {
//                        const score = getLeadScore(lead);
//                        const numericScore = typeof score === 'number' ? score : parseInt(score.toString()) || 0;
//                        const percentage = Math.min(Math.max(numericScore, 0), 100);

//                        return (
//                          <div className="flex items-center gap-1">
//                            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
//                              <div 
//                                className="bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] h-1.5 rounded-full transition-all duration-300"
//                                style={{ width: `${percentage}%` }}
//                              ></div>
//                            </div>
//                            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 min-w-[2rem] text-right">
//                              {percentage}%
//                            </span>
//                          </div>
//                        );
//                      })()}
//                    </td>
//                   {/* Assign Status (Tablet) */}
//                   <td className="px-2 py-3">
//                     {(() => {
//                       const isAssigned = !!(
//                         (lead as any)?.assignment?.assigned_to ||
//                         (lead as any)?.assignment_results?.assigned_agent
//                       );
//                       const label = isAssigned ? 'Assigned' : 'Unassigned';
//                       const classes = isAssigned
//                         ? 'bg-green-100 text-green-800 border border-green-300 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700'
//                         : 'bg-gray-100 text-gray-800 border border-gray-300 dark:bg-gray-900/20 dark:text-gray-300 dark:border-gray-700';
//                       return (
//                         <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${classes}`}>
//                           {label}
//                         </span>
//                       );
//                     })()}
//                   </td>
//                    <td className="px-2 py-3">
//                     <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusCardClasses(lead.status)}`}>
//                       {(lead.status === 'New') ? 'New Lead' : (lead.status || 'Unknown')}
//                      </span>
//                    </td>
//                    <td className="px-2 py-3 text-gray-900 dark:text-white text-xs" style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}>
//                      <div className="whitespace-nowrap">
//                        {new Date(lead.created_at).toLocaleDateString("en-GB", {
//                          day: "numeric",
//                          month: "short",
//                          year: "2-digit"
//                        })}
//                      </div>
//                    </td>
//                    <td className="px-2 py-3">
//                      <div className="flex items-center gap-1">
//                        <button
//                          title="Edit lead"
//                          className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-[#D4AF37] dark:hover:text-[#F5E6BE] hover:bg-[#F5E6BE]/30 dark:hover:bg-[#D4AF37]/20 transition-all duration-200 hover:scale-110"
//                          onClick={async (e) => {
//                            e.preventDefault();
//                            setIsCreateModalOpen(true);
//                            setEditingLead(null);
//                            setEditingLeadLoading(true);
//                            try {
//                              const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`);
//                              const list = await res.json();
//                              const fresh = Array.isArray(list) ? list.find((l: Lead) => l.id === lead.id) : null;
//                              setEditingLead(fresh || lead);
//                            } catch (err) {
//                              console.error('Failed to fetch lead for edit:', err);
//                              setEditingLead(lead);
//                              showAlertMessage('Failed to fetch fresh lead data. Using cached values.', 'error');
//                            } finally {
//                              setEditingLeadLoading(false);
//                            }
//                          }}
//                        >
//                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                          </svg>
//                        </button>

//                      </div>
//                    </td>
//                  </TableRow>
//                ))
//              )}
//            </TableBody>
//          </Table>
//        </div>
//      </div>
//        </div>

//    {/* Mobile Card View */}

//    <div className="md:hidden">

//      {loading ? (
//        // Mobile Loading State with Skeleton Cards
//        <div className="p-4 space-y-4">
//          {Array.from({ length: 3 }).map((_, index) => (
//            <div key={`mobile-skeleton-${index}`} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
//              <div className="flex items-center gap-3 mb-4">
//                <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//              </div>
//              <div className="space-y-2">
//                <div className="flex items-center gap-3">
//                  <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                  <div className="w-32 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                </div>
//                <div className="w-48 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                <div className="w-36 h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
//                <div className="flex gap-2">
//                  <div className="w-20 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                  <div className="w-24 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
//                </div>
//              </div>
//            </div>
//          ))}
//        </div>
//      ) : currentLeads.length === 0 ? (
//        <div className="px-6 py-12 text-center">
//          <div className="flex flex-col items-center gap-4">
//            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
//              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//              </svg>
//            </div>
//            <div>
//              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No leads found</h3>
//              <p className="text-gray-500 dark:text-gray-400 mb-4">Get started by creating your first lead.</p>
//              <button
//                onClick={() => setIsCreateModalOpen(true)}
//                className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#BF9B63] text-white font-medium rounded-lg transition-colors duration-200"
//              >
//                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                </svg>
//                Create Lead
//              </button>
//            </div>
//          </div>
//        </div>
//      ) : (

//        <div className="p-4 space-y-4">

//          {currentLeads.map((lead) => (

//            <div key={lead.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-sm hover:shadow-md transition-shadow duration-200">

//              {/* Card Header with Checkbox and ID */}

//              <div className="flex items-center justify-between mb-4">

//                <div className="flex items-center gap-3">

//                  <input

//                    type="checkbox"

//                    checked={selectedIds.includes(lead.id)}

//                    onChange={handleSelectOne(lead.id)}

//                    className="w-4 h-4 text-[#D4AF37] bg-gray-100 border-gray-300 rounded focus:ring-[#D4AF37]"

//                  />

//                  <button

//                    onClick={async () => {

//                      // Update status to "Open" when clicking on Lead ID

//                      if (lead.status !== 'Open') {

//                        try {

//                          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/${lead.id}/status`, {

//                            method: 'PUT',

//                            headers: {

//                              'accept': 'application/json',

//                              'Content-Type': 'application/json',

//                            },

//                            body: JSON.stringify({

//                              status: 'Open',

//                              updated_by: 'Admin',

//                              notes: 'Status automatically changed to Open when viewing chat',

//                              timestamp: new Date().toISOString(),

//                            }),

//                          });



//                          if (response.ok) {

//                            // Update local state

//                            setLeadsData(prevLeads =>

//                              prevLeads.map(l =>

//                                l.id === lead.id ? { ...l, status: 'Open' } : l

//                              )

//                            );

//                            setFilteredLeads(prevLeads =>

//                              prevLeads.map(l =>

//                                l.id === lead.id ? { ...l, status: 'Open' } : l

//                              )

//                            );

//                          }

//                        } catch (error) {

//                          console.error('Error updating status to Open:', error);

//                        }

//                      }





//                      // Navigate to chat page

//                      router.push(`/crm-leads/crm-threads/${lead.id}`);

//                    }}

//                    className={`text-sm font-medium transition-colors ${

//                      isTrueDuplicate(lead)

//                        ? 'bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/20 border border-[#D4AF37] dark:border-[#BF9B63] text-[#D4AF37] dark:text-[#F5E6BE] rounded-full px-3 py-1 hover:bg-[#F5E6BE]/40 dark:hover:bg-[#D4AF37]/30'

//                        : 'text-[#D4AF37] hover:text-[#D4AF37] hover:underline'

//                    }`}

//                  >

//                   <span className="inline-flex items-center gap-1">

//                     <span>Lead ID: {getLeadId(lead) || '—'}</span>

//                     <svg className="w-3 h-3 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">

//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />

//                     </svg>

//                   </span>

//                  </button>

//                </div>

//                <button className="w-6 h-6 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700"

//                  onClick={async (e) => {

//                    e.preventDefault();

//                    setIsCreateModalOpen(true);

//                    setEditingLead(null);

//                    setEditingLeadLoading(true);

//                    try {

//                      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`);

//                      const list = await res.json();

//                      const fresh = Array.isArray(list) ? list.find((l: Lead) => l.id === lead.id) : null;

//                      setEditingLead(fresh || lead);

//                    } catch (err) {

//                      console.error('Failed to fetch lead for edit:', err);

//                      setEditingLead(lead);

//                      showAlertMessage('Failed to fetch fresh lead data. Using cached values.', 'error');

//                    } finally {

//                      setEditingLeadLoading(false);

//                    }

//                  }}

//                >

//                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">

//                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />

//                  </svg>

//                </button>

//              </div>

//              {/* Lead Information */}

//              <div className="space-y-4">

//                {/* Name and Avatar */}
//                <div className="flex items-center gap-3">
//                  <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#BF9B63] rounded-full flex items-center justify-center text-white font-semibold">
//                    {lead.name?.charAt(0)?.toUpperCase() || '?'}
//                </div>
//                  <div className="flex-1 min-w-0">
//                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">{lead.name || 'No name'}</h3>
//                    <p className="text-sm text-gray-500 dark:text-gray-400">Lead ID: {getLeadId(lead) || '—'}</p>
//                  </div>
//                  <div className="flex items-center gap-1">
//                   <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusCardClasses(lead.status)}`}>
//                     {(lead.status === 'New') ? 'New Lead' : (lead.status || 'Unknown')}
//                    </span>
//                </div>
//                  </div>

//                {/* Contact Information */}
//                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                  <div className="space-y-1">
//                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Email</span>
//                    <div className="flex items-center gap-2">
//                      <span className="text-sm text-gray-900 dark:text-white font-medium truncate" title={lead.email}>
//                        {lead.email}
//                      </span>
//                      <button
//                        onClick={() => navigator.clipboard.writeText(lead.email)}
//                        className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
//                        title="Copy email"
//                      >
//                        <svg className="w-3 h-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
//                        </svg>
//                      </button>
//                    </div>
//                  </div>
//                  <div className="space-y-1">
//                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Phone</span>
//                    <span className="text-sm text-gray-900 dark:text-white font-medium whitespace-nowrap">{lead.phone}</span>
//                  </div>
//                  <div className="space-y-1">
//                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Company</span>
//                    <span className="text-sm text-gray-900 dark:text-white font-medium truncate" title={lead.company_name || 'No company'}>
//                      {lead.company_name || '—'}
//                    </span>
//                  </div>
//                </div>

//                {/* Appointment Info */}
//                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
//                  <div className="flex justify-between items-center">
//                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Appointment</span>
//                    {lead.appointment ? (
//                      <div className="flex items-center gap-2">
//                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                        </svg>
//                        <div className="text-right">
//                          <div className="text-sm font-semibold text-gray-900 dark:text-white">
//                            {new Date(lead.appointment.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
//                          </div>
//                          <div className="text-xs text-gray-500 dark:text-gray-400">{lead.appointment.time}</div>
//                        </div>
//                      </div>
//                    ) : (
//                      <span className="px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap bg-teal-100 text-teal-800 border-teal-300">N/A</span>
//                    )}
//                  </div>
//                </div>

//                {/* Lead Details */}
//                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                  <div className="space-y-1">
//                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Source</span>
//                    <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-[#F5E6BE]/30 text-[#D4AF37] border border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]">
//                      {lead.source}
//                    </span>
//                  </div>
//                  <div className="space-y-1">
//                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Lead Score</span>
//                    {(() => {
//                      const score = getLeadScore(lead);
//                      const numericScore = typeof score === 'number' ? score : parseInt(score.toString()) || 0;
//                      const percentage = Math.min(Math.max(numericScore, 0), 100);

//                        return (
//                        <div className="flex items-center gap-2">
//                          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
//                            <div 
//                              className="bg-gradient-to-r from-[#D4AF37] to-[#BF9B63] h-2 rounded-full transition-all duration-300"
//                              style={{ width: `${percentage}%` }}
//                            ></div>
//                          </div>
//                          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 min-w-[2rem] text-right">
//                            {percentage}%
//                          </span>
//                        </div>
//                      );
//                    })()}
//                  </div>
//                </div>

//                {/* Additional Info */}
//                {(lead.interest || '' || lead.agent) && (
//                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                    {lead.interest && (
//                      <div className="space-y-1">
//                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Interest</span>
//                        <span className="text-sm text-gray-900 dark:text-white font-medium">{lead.interest}</span>
//                </div>
//                    )}
//                    {lead.agent && (
//                      <div className="space-y-1">
//                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Agent</span>
//                        <span className="text-sm text-gray-900 dark:text-white font-medium">{lead.agent}</span>
//                      </div>
//                    )}
//                  </div>
//                )}

//                {/* Date */}
//                <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-700">
//                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Created</span>
//                  <span className="text-sm text-gray-900 dark:text-white font-medium">
//                    {new Date(lead.created_at).toLocaleDateString("en-GB", {
//                      day: "numeric",
//                      month: "short",
//                      year: "2-digit"
//                    })}
//                  </span>
//                </div>

//                {/* Action Buttons */}
//                <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
//                  <button
//                    title="Edit lead"
//                    className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-[#D4AF37] dark:hover:text-[#F5E6BE] hover:bg-[#F5E6BE]/30 dark:hover:bg-[#D4AF37]/20 transition-all duration-200 hover:scale-110"
//                    onClick={async (e) => {
//                      e.preventDefault();
//                      setIsCreateModalOpen(true);
//                      setEditingLead(null);
//                      setEditingLeadLoading(true);
//                      try {
//                        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`);
//                        const list = await res.json();
//                        const fresh = Array.isArray(list) ? list.find((l: Lead) => l.id === lead.id) : null;
//                        setEditingLead(fresh || lead);
//                      } catch (err) {
//                        console.error('Failed to fetch lead for edit:', err);
//                        setEditingLead(lead);
//                        showAlertMessage('Failed to fetch fresh lead data. Using cached values.', 'error');
//                      } finally {
//                        setEditingLeadLoading(false);
//                      }
//                    }}
//                  >
//                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                    </svg>
//                  </button>
//                </div>

//                {/* Source */}

//                <div className="flex justify-between items-start">

//                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Source:</span>

//                  <div className="text-right">

//                    {(() => {

//                      try {

//                        const sourceValue = lead.source;

//                        return (

//                          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#F5E6BE]/30 text-[#D4AF37] border border-[#D4AF37]">

//                            {sourceValue}

//                          </span>

//                        );

//                      } catch {

//                        return <span className="text-sm text-gray-500">—</span>;

//                      }

//                    })()}

//                  </div>

//                </div>

//                {/* Lead Score */}

//                <div className="flex justify-between items-start">

//                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Lead Score:</span>

//                  <div className="text-right">

//                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#F5E6BE]/30 text-[#D4AF37] border border-[#D4AF37]">

//                      {getLeadScore(lead)}

//                    </span>

//                  </div>

//                </div>

//                {/* Status */}

//                <div className="flex justify-between items-start">

//                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Status:</span>

//                  <div className="text-right">

//                    {(() => {

//                      const status = lead.status || 'new';

//                      const statusLower = status.toLowerCase();



//                      // Define status colors based on the image

//                      let statusClasses = '';

//                      if (statusLower === 'in process') {

//                        statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                      } else if (statusLower === 'open') {

//                        statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';


//                      } else if (statusLower === 'new') {

//                        statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                      } else if (statusLower === 'won') {

//                        statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                      } else if (statusLower === 'lost') {

//                        statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                      } else if (statusLower === 'prospect') {

//                        statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                      } else if (statusLower === 'qualified') {

//                        statusClasses = 'bg-[#F5E6BE]/30 text-[#D4AF37] border-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE] dark:border-[#BF9B63]';

//                      } else {

//                        // Default color for unknown statuses

//                        statusClasses = 'bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/20 dark:text-gray-300 dark:border-gray-700';

//                      }



//                      return (

//                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border shadow whitespace-nowrap ${statusClasses}`}>

//                          {status}

//                        </span>

//                      );

//                    })()}

//                  </div>

//                </div>

//                {/* Date */}

//                <div className="flex justify-between items-start">

//                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Date:</span>

//                  <span className="text-sm text-gray-900 dark:text-white">

//                    {new Date(lead.created_at).toLocaleDateString("en-GB", {

//                      day: "numeric",

//                      month: "short",

//                      year: "2-digit"

//                    })}

//                  </span>

//                </div>

//              </div>

//            </div>

//          ))}

//        </div>

//      )}

//    </div>

//   {/* Enhanced Pagination */}
//   <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-4 sm:p-6">
//     <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
//       <div className="flex items-center gap-2 sm:gap-4">
//         <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
//           <span className="hidden sm:inline">Showing </span>
//           <span className="font-semibold">{(currentPage - 1) * leadsPerPage + 1}</span>
//           <span className="hidden sm:inline"> to </span>
//           <span className="sm:hidden">-</span>
//           <span className="font-semibold">
//             {Math.min(currentPage * leadsPerPage, filteredLeads.length)}
//           </span>
//           <span className="hidden sm:inline"> of </span>
//           <span className="sm:hidden">/</span>
//           <span className="font-semibold">{filteredLeads.length}</span>
//           <span className="hidden sm:inline"> results</span>
//         </div>
//         <div className="flex items-center gap-1 sm:gap-2">
//           <label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
//             <span className="hidden sm:inline">Rows per page:</span>
//             <span className="sm:hidden">Rows:</span>
//           </label>
//           <select
//             value={leadsPerPage}
//             onChange={(e) => {
//               setLeadsPerPage(Number(e.target.value));
//           setCurrentPage(1);
//             }}
//             className="px-2 sm:px-3 py-1 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
//           >
//             <option value={5}>5</option>
//             <option value={10}>10</option>
//             <option value={25}>25</option>
//             <option value={50}>50</option>
//             <option value={100}>100</option>
//           </select>
//         </div>
//       </div>

//       <div className="flex items-center gap-1 sm:gap-2">
//         <button
//           onClick={() => setCurrentPage(1)}
//           disabled={currentPage === 1}
//           className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
//         >
//           <span className="hidden sm:inline">First</span>
//           <span className="sm:hidden">«</span>
//         </button>
//         <button
//           onClick={() => setCurrentPage(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
//         >
//           <span className="hidden sm:inline">Previous</span>
//           <span className="sm:hidden">‹</span>
//         </button>

//         {/* Page Numbers */}
//         {Array.from({ length: Math.ceil(filteredLeads.length / leadsPerPage) }, (_, i) => i + 1)
//           .filter(page => {
//             const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);
//             return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 2;
//           })
//           .map((page, index, array) => (
//             <React.Fragment key={page}>
//               {index > 0 && array[index - 1] !== page - 1 && (
//                 <span className="px-2 text-gray-400">...</span>
//               )}
//               <button
//                 onClick={() => setCurrentPage(page)}
//                 className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
//                   currentPage === page
//                     ? 'bg-[#D4AF37] text-white shadow-lg'
//                     : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
//                 }`}
//               >
//                 {page}
//               </button>
//             </React.Fragment>
//           ))}

//         <button
//           onClick={() => setCurrentPage(currentPage + 1)}
//           disabled={currentPage >= Math.ceil(filteredLeads.length / leadsPerPage)}
//           className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
//         >
//           <span className="hidden sm:inline">Next</span>
//           <span className="sm:hidden">›</span>
//         </button>
//         <button
//           onClick={() => setCurrentPage(Math.ceil(filteredLeads.length / leadsPerPage))}
//           disabled={currentPage >= Math.ceil(filteredLeads.length / leadsPerPage)}
//           className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
//         >
//           <span className="hidden sm:inline">Last</span>
//           <span className="sm:hidden">»</span>
//         </button>
//       </div>
//     </div>
// </div>


// {/* Blur overlay for modal */}

// {isCreateModalOpen && (

// <div className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]" />

// )}

// {/* Modal */}

// {isCreateModalOpen && (

// <div

//  className="fixed inset-0 z-50 flex items-start justify-center p-2 sm:p-4 pt-12 sm:pt-16 lg:pt-24 overflow-y-auto"

//  onClick={() => { setIsCreateModalOpen(false); setEditingLead(null); setEditingLeadLoading(false); }}

// >

//  <div

//    className="relative w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-transparent rounded-2xl outline-none focus:outline-none mt-2 sm:mt-4 mb-4 sm:mb-6"

//    onClick={e => e.stopPropagation()}

//  >

//            {/* Alert messages now handled by the main Alert component above */}

//     {editingLeadLoading ? (

//       <div className="w-full bg-white dark:bg-gray-900 pt-6 sm:pt-10 pb-8 sm:pb-12 rounded-2xl flex items-center justify-center">

//         <Loader />

//       </div>

//     ) : (

//       <LeadsForm

//         showAlertMessage={showAlertMessage}

//         onSuccess={() => {

//           setIsCreateModalOpen(false);

//           setEditingLead(null);

//           setEditingLeadLoading(false);

//           fetchLeads();

//         }}


//         onClose={() => { setIsCreateModalOpen(false); setEditingLead(null); setEditingLeadLoading(false); }}

//       />

//     )}

//  </div>

// </div>

// )}

// {/* Modal for last lead detail */}

// {modalLead && (

// <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/30">

// <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-8  max-w-md w-full relative">

//    <button

//      onClick={closeModal}

//      className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"

//      aria-label="Close"

//    >

//      &times;

//    </button>

//    <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Last Lead Details</h2>

//    <div className="space-y-2 text-gray-700 dark:text-gray-200">

//      {modalType === 'email' && (

//        <div><b>Total Leads with this Email:</b> {modalCount}</div>

//      )}

//      {modalType === 'phone' && (

//        <div><b>Total Leads with this Phone:</b> {modalCount}</div>

//      )}

//      <div><b>Name:</b> {modalLead?.name}</div>

//      <div><b>Email:</b> {modalLead?.email}</div>

//      <div><b>Phone:</b> {modalLead?.phone}</div>

//      <div><b>Interest:</b> {(() => { try { const meta = typeof modalLead?.lead_metadata === 'string' ? JSON.parse(modalLead.lead_metadata) : modalLead?.lead_metadata; return meta?.interest || '—'; } catch { return '—'; } })()}</div>

//      <div><b>Source:</b> {modalLead?.source}</div>

//      <div><b>Lead Score:</b> {modalLead?.score ?? '—'}</div>

//      <div>

//        <b>Last Lead Date:</b> {modalLead?.created_at ? new Date(modalLead.created_at).toLocaleDateString('en-GB', {

//          day: '2-digit',

//          month: 'short',

//          year: 'numeric'

//        }) : '—'}

//      </div>

//    </div>

//  </div>

// </div>

// )}


// </div>

// </div>

// </div>

// );
// }


// import PageBreadcrumb from "@/components/common/PageBreadCrumb";


import {

  Table,

  TableBody,

  TableHeader,

  TableRow,

} from "@/components/ui/table";

import { ArrowDown, ArrowUp } from "lucide-react";
import { FaTimes, FaCalendarAlt, FaClock } from 'react-icons/fa';

import * as XLSX from "xlsx";

import PhoneInput2 from 'react-phone-input-2';

import 'react-phone-input-2/lib/style.css';

// import DatePicker from "@/components/form/date-picker";

import { isValidPhoneNumber } from 'libphonenumber-js';


import Loader from "@/components/Loader";

import Alert from "@/components/ui/alert/Alert";
import { API_URLS } from "../appointment/config/api";
import { VisualCalendar } from "@/components/appointments/VisualCalendar";
// Import dummy data as fallback
import { sampleLeads } from '@/dummy-data/crm/leads-data';
// Stub function for GPS geolocation (module not available)
const fetchIPGeolocation = async (): Promise<{
  ip?: string;
  country?: string;
  city?: string;
  region?: string;
  state?: string;
  timezone?: string;
  isp?: string;
  organization?: string;
  country_code?: string;
  latitude?: number;
  longitude?: number;
} | null> => {
  return null;
};

type Lead = {

  id: number | string;

  name: string;

  email: string;

  phone: string;

  company_name?: string; // <-- User-provided company name from form (same as L_S_A)

  preferred_branch?: string;

  gender?: string;

  whatsapp_opt_in?: boolean;

  reference_image?: string;

  lead_metadata?: string | Record<string, unknown>;

  source: string;

  score?: number;
  lead_score?: number; // Backend score field
  ats_score?: number; // ATS score field

  created_at: string;

  status: string; // <-- add status

  interest?: string; // <-- add interest field

  services?: string; // <-- add services field

  requested_service?: string; // <-- add requested service field

  stylist?: string; // <-- add stylist field

  preferred_stylist?: string; // <-- add preferred stylist field

  message?: string; // <-- add message field

  appointment_count?: number; // <-- add appointment count field

  agent?: string; // <-- add agent field

  appointment?: {
    date: string;
    time: string;
    status: string;
    notes?: string;
  }; // <-- add appointment field

  assigned_agent_name?: string; // <-- add assigned agent name (same as L_S_A)
  _id?: string; // <-- MongoDB ID (same as L_S_A)

  // Assignment-related fields (to mirror Lead Integration page rendering)
  assignment?: {
    assigned_to?: string;
    assigned_to_name?: string;
    assigned_agent?: {
      name?: string;
      agent_id?: string;
    };
  };
  assignment_results?: {
    assigned_agent?: {
      name?: string;
      agent_id?: string;
    };
  };
  assigned_to_name?: string;

};

// Add Appointment interface for modal
interface Appointment {
  id: string;
  date: string;
  time: string;
  status: string;
  service_name: string;
  service_id?: string;
  reason?: string;
  notes?: string;
  created_at: string;
  source: string;
  display_name: string;
}

interface Service {
  id: string;
  name: string;
}

interface AvailabilitySlot {
  id: string;
  start_utc: string;
  end_utc: string;
  capacity?: number;
  booked?: number;
  available?: number;
}

interface FormattedSlot {
  id: string;
  label: string;
  start_utc: string;
  available: number;
}

// Add LeadScore interface

interface LeadScore {

  _id?: string;

  id?: number;

  category: string;

  value: string;

  score: number;

  label?: string;

}

// Add Employee interface

interface Employee {

  emp_id: string;

  full_name: string;

  email: string;

  phone: string;

  department: string;

  created_at: string;

  id: string;

}

// --- Embedded LeadsForm component start ---

// Removed unused LeadOption interface

type LeadsFormProps = {

  showAlertMessage: (message: string, type: 'success' | 'error') => void;

  onSuccess?: () => void;

  onClose?: () => void;

};

const LeadsForm = ({ showAlertMessage, onSuccess, onClose }: LeadsFormProps): React.JSX.Element => {

  const [formData, setFormData] = React.useState({

    name: '',

    email: '',

    phone: '',

    services: '',

    source: '',

    message: '',

    company_name: '', // Used as preferred branch / location for salons

    stylist: '',

    gender: '',

    whatsapp_opt_in: true,

  });

  const [messageError, setMessageError] = React.useState('');
  const [companyNameError, setCompanyNameError] = React.useState(''); // Added to match L_S_A
  const [genderError, setGenderError] = React.useState('');
  const [genderOptions, setGenderOptions] = React.useState<string[]>([]);

  const [serviceOptions, setServiceOptions] = React.useState<string[]>([]);

  const [sourceOptions, setSourceOptions] = React.useState<string[]>([]);

  const [branchOptions, setBranchOptions] = React.useState<string[]>([]);

  const [stylistOptions, setStylistOptions] = React.useState<string[]>([]);


  const [loading, setLoading] = React.useState(false);

  const [formKey, setFormKey] = React.useState(0);

  const [mobile, setMobile] = React.useState("");

  const [dialCode, setDialCode] = React.useState<string>('91');

  const [emailError, setEmailError] = React.useState('');

  const [emailTouched, setEmailTouched] = React.useState(false);

  const [showEmailExample, setShowEmailExample] = React.useState(false);

  const [phoneError, setPhoneError] = React.useState('');

  const [phoneTouched, setPhoneTouched] = React.useState(false);


  const [nameError, setNameError] = React.useState('');

  const [sourceError, setSourceError] = React.useState('');

  const [serviceError, setServiceError] = React.useState('');

  // Employee suggestions state

  const [employees, setEmployees] = React.useState<Employee[]>([]);


  const [loadingEmployees, setLoadingEmployees] = React.useState(false);

  // Function to fetch employees

  const fetchEmployees = React.useCallback(async () => {

    if (employees.length > 0) return; // Don't fetch if already loaded

    setLoadingEmployees(true);

    try {

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/employees`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.employees && Array.isArray(data.employees)) {

        // Transform the data to match expected format
        const transformedEmployees = data.employees.map((emp: { username?: string; email: string; user_type?: string }) => ({
          full_name: emp.username || emp.email,
          emp_id: emp.email, // Use email as emp_id since it's unique
          ...emp
        }));

        setEmployees(transformedEmployees);

      }

    } catch (error) {

      console.error('Error fetching employees:', error);

    } finally {

      setLoadingEmployees(false);

    }

  }, [employees.length]);


  // Alert states

  // Auto-hide alert after 5 seconds

  React.useEffect(() => {

    if (showEmailExample) {

      const timer = setTimeout(() => {

        setShowEmailExample(false);

      }, 5000);

      return () => clearTimeout(timer);

    }

  }, [showEmailExample]);

  React.useEffect(() => {

    if (phoneError) {

      const timer = setTimeout(() => {

        setPhoneError('');

      }, 5000);

      return () => clearTimeout(timer);

    }

  }, [phoneError]);

  // Prefill when editing

  // Removed edit functionality to match L_S_A (no lead prop)

  // After options load, ensure prefilled values are present in options

  React.useEffect(() => {

    const valuesToEnsure = {

      services: formData.services,

      source: formData.source,

      // lead_type: '',

    };

    // Services

    if (valuesToEnsure.services && !serviceOptions.includes(valuesToEnsure.services)) {

      setServiceOptions(prev => [valuesToEnsure.services, ...prev]);

    }

    // Source

    if (valuesToEnsure.source && !sourceOptions.includes(valuesToEnsure.source)) {

      setSourceOptions(prev => [valuesToEnsure.source, ...prev]);

    }


  }, [serviceOptions, sourceOptions, formData.services, formData.source]);

  // Removed lead-related useEffect to match L_S_A (no edit functionality)

  React.useEffect(() => {

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/options`)

      .then(async (res) => {

        if (!res.ok) {

          const text = await res.text().catch(() => '');

          throw new Error(`Options fetch failed ${res.status}: ${text}`);

        }

        return res.json();

      })

      .then((data: unknown) => {

        type LeadOptionItem = { optionid?: number; option_label?: string; list_label?: string };

        const arr: LeadOptionItem[] = Array.isArray(data) ? (data as LeadOptionItem[]) : [];

        const getId = (item: LeadOptionItem) => Number(item?.optionid);

        const getLabel = (item: LeadOptionItem) => String(item?.option_label || '').toLowerCase();

        const getValue = (item: LeadOptionItem) => String(item?.list_label ?? '').trim();

        const interests = arr

          .filter((item: LeadOptionItem) => getValue(item) && (getLabel(item) === 'interest' || getId(item) === 1))

          .map((item: LeadOptionItem) => getValue(item));

        const sources = arr

          .filter((item: LeadOptionItem) => getValue(item) && (getLabel(item) === 'source' || getId(item) === 2))

          .map((item: LeadOptionItem) => getValue(item));

        const branches = arr

          .filter((item: LeadOptionItem) => getValue(item) && (getLabel(item) === 'branches' || getId(item) === 3))

          .map((item: LeadOptionItem) => getValue(item));

        const stylists = arr

          .filter((item: LeadOptionItem) => getValue(item) && (getLabel(item) === 'stylists' || getId(item) === 4))

          .map((item: LeadOptionItem) => getValue(item));


        // Ensure preselected values are included

        const withEnsured = <T extends string>(opts: T[], v?: string) => v && v.trim() ? Array.from(new Set([v, ...opts])) as T[] : opts;

        const ensuredInterests = withEnsured(interests, undefined);
        const ensuredSources = withEnsured(sources, undefined);
        const ensuredBranches = withEnsured(branches, formData.company_name);
        const ensuredStylists = withEnsured(stylists, formData.stylist);


        setServiceOptions(ensuredInterests);

        setSourceOptions(ensuredSources);

        setBranchOptions(ensuredBranches);

        setStylistOptions(ensuredStylists);

        // setLeadTypeOptions(ensuredLeadTypes);

      })

    // Load gender options
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/gender-options`)
      .then((res) => res.json())
      .then((data: string[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setGenderOptions(data);
        } else {
          // Fallback to default options if API returns empty array
          setGenderOptions(['Female', 'Male', 'Non-binary', 'Prefer not to say']);
        }
      })
      .catch((err) => {
        console.error('Gender options load error:', err);
        // Fallback to default options if API fails
        setGenderOptions(['Female', 'Male', 'Non-binary', 'Prefer not to say']);
      });

  }, [formData.company_name, formData.stylist]);

  // Fetch employees on component mount

  React.useEffect(() => {

    fetchEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {

    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    // Validate message field if it's being changed
    if (e.target.name === 'message') {
      const messageValue = e.target.value;
      if (messageValue.trim() && messageValue.trim().length < 5) {
        setMessageError('Message must be at least 5 characters long');
      } else {
        setMessageError('');
      }
    }

    // Validate company name field if it's being changed (matching L_S_A)
    if (e.target.name === 'company_name') {
      const companyValue = e.target.value;
      if (!companyValue.trim()) {
        setCompanyNameError('Preferred salon / branch is required');
      } else {
        setCompanyNameError('');
      }
    }

    if (name === 'gender') {
      setGenderError('');
    }

    // Enforce max 30 digits and validate price_range (both create and edit forms)

    if (false) {

      const raw = e.target.value;

      const digitsOnly = raw.replace(/[^\d]/g, '');

      // If more than 30 digits, trim extra digits while keeping non-digits

      if (digitsOnly.length > 30) {

        let digitCount = 0;

        const trimmed = raw

          .split('')

          .filter((ch) => {

            if (/\d/.test(ch)) {

              if (digitCount < 30) {

                digitCount += 1;

                return true;

              }

              return false;

            }

            return true;

          })

          .join('');

        setFormData(prev => ({ ...prev, price_range: trimmed }));

      }

      const effectiveDigitsLen = Math.min(digitsOnly.length, 30);

      if (raw.trim() && effectiveDigitsLen < 3) {

        // setPriceError('Price must contain at least 3 digits');

      } else {

        // setPriceError('');

      }

    }

    // Validate listing URL if it's being changed

    if (false) {

      const urlValidationResult = validateUrl(e.target.value);

      if (urlValidationResult !== true) {

        // setListingUrlError(urlValidationResult);

      } else {

        // setListingUrlError('');

      }

    }

  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };


  const validateEmail = (email: string): string | true => {

    // Check if email is empty

    if (!email.trim()) return "Email is required.";

    // Check maximum length (256 characters)

    if (email.length > 256) return "Email must be maximum 256 characters.";

    // Check for blank spaces

    if (email.includes(' ')) return "Email should not contain blank spaces.";

    // Check if starts with special character

    if (/^[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(email)) {

      return "Email should not start with a special character.";

    }

    // Check for exactly one @ symbol

    const atCount = (email.match(/@/g) || []).length;

    if (atCount === 0) return "Email must contain exactly one @ symbol.";

    if (atCount > 1) return "Email must contain exactly one @ symbol.";

    // Check domain format (must have at least one dot after @)

    const parts = email.split('@');

    if (parts.length !== 2) return "Invalid email format.";

    const domain = parts[1];

    if (!domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) {

      return "Invalid domain format.";

    }

    // Enhanced domain validation

    const domainParts = domain.split('.');

    if (domainParts.length < 2) return "Invalid domain format.";

    // Check each domain part

    for (let i = 0; i < domainParts.length; i++) {

      const part = domainParts[i];



      // Domain part cannot be empty

      if (!part || part.length === 0) return "Invalid domain format.";



      // Domain part cannot start or end with hyphen

      if (part.startsWith('-') || part.endsWith('-')) return "Domain parts cannot start or end with hyphen.";



      // Domain part can only contain letters, numbers, and hyphens

      if (!/^[a-zA-Z0-9-]+$/.test(part)) return "Domain can only contain letters, numbers, and hyphens.";



      // Domain part cannot be longer than 63 characters

      if (part.length > 63) return "Domain parts cannot exceed 63 characters.";

    }

    // Check TLD (top-level domain) - must be at least 2 characters

    const tld = domainParts[domainParts.length - 1];

    if (tld.length < 2) return "Top-level domain must be at least 2 characters.";

    // Check if TLD contains only letters

    if (!/^[a-zA-Z]+$/.test(tld)) return "Top-level domain must contain only letters.";

    // Check local part (before @)

    const localPart = parts[0];

    // Local part cannot be empty

    if (!localPart || localPart.length === 0) return "Local part cannot be empty.";

    // Local part cannot be longer than 64 characters

    if (localPart.length > 64) return "Local part cannot exceed 64 characters.";

    // Local part can contain letters, numbers, and specific special characters

    if (!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(localPart)) {

      return "Local part contains invalid characters.";

    }

    // Local part cannot start or end with dot

    if (localPart.startsWith('.') || localPart.endsWith('.')) {

      return "Local part cannot start or end with a dot.";

    }

    // Local part cannot have consecutive dots

    if (localPart.includes('..')) return "Local part cannot have consecutive dots.";

    return true;

  };

  const validateUrl = (url: string): string | true => {

    // Check if URL is empty (optional field)

    if (!url.trim()) return true;

    // Basic URL pattern validation

    const urlPattern = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;

    if (!urlPattern.test(url)) {

      return "Please enter a valid URL";

    }

    return true;

  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Clear all previous errors
    setNameError('');
    setEmailError('');
    setPhoneError('');
    setSourceError('');
    setServiceError('');
    setMessageError('');
    // setPriceError('');
    // setListingUrlError('');

    // Validate required fields first
    if (!formData.name.trim()) {
      setNameError('Name is required');
      showAlertMessage('Please enter your name', 'error');
      return;
    }

    if (formData.name.length > 50) {
      setNameError('Name must be 50 characters or less');
      showAlertMessage('Name is too long (max 50 characters)', 'error');
      return;
    }

    if (!formData.services.trim()) {
      setServiceError('Service selection is required');
      showAlertMessage('Please select a service', 'error');
      return;
    }

    if (!formData.source.trim()) {
      setSourceError('Source is required');
      showAlertMessage('Please select a source', 'error');
      return;
    }

    // Validate company name (matching L_S_A)
    if (!formData.company_name.trim()) {
      setCompanyNameError('Preferred salon / branch is required');
      showAlertMessage('Preferred salon / branch is required', 'error');
      return;
    }

    if (!formData.gender.trim()) {
      setGenderError('Please select a gender preference');
      showAlertMessage('Please select a gender preference', 'error');
      return;
    }

    setLoading(true);

    // Clean and validate mobile

    // Clean and validate mobile for global numbers
    const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');

    // Basic validation: Check if we have at least a country code and some digits
    const digitsOnly = mobile.replace(/[^\d]/g, '');
    if (digitsOnly.length < 7) {
      setPhoneError('Mobile number is too short');
      showAlertMessage('Mobile number is too short', 'error');
      setLoading(false);
      return;
    }

    if (digitsOnly.length > 15) {
      setPhoneError('Mobile number is too long (max 15 digits)');
      showAlertMessage('Mobile number is too long (max 15 digits)', 'error');
      setLoading(false);
      return;
    }

    // Use international phone library validation
    if (!isValidPhoneNumber(cleanMobile)) {
      setPhoneError('Please enter a valid mobile number with country code');
      showAlertMessage('Please enter a valid mobile number with country code', 'error');
      setLoading(false);
      return;
    }

    if (!validateEmail(formData.email)) {

      const emailValidationResult = validateEmail(formData.email);

      setEmailError(typeof emailValidationResult === 'string' ? emailValidationResult : 'Invalid email address');

      showAlertMessage('Invalid email address. Please check the format and try again.', 'error');

      setLoading(false);

      return;

    }

    // Validate message if provided

    if (formData.message.trim() && formData.message.trim().length < 5) {

      setMessageError('Message must be at least 5 characters long');

      showAlertMessage('Message must be at least 5 characters long', 'error');

      setLoading(false);

      return;

    }

    // Validate price if provided

    if (false) {

      const priceDigitsLen = ''.replace(/[^\d]/g, '').length;

      if (priceDigitsLen < 3) {

        // setPriceError('Price must contain at least 3 digits');

        showAlertMessage('Price must contain at least 3 digits', 'error');

        setLoading(false);

        return;

      }

      if (priceDigitsLen > 30) {

        // setPriceError('Price must not exceed 30 digits');

        showAlertMessage('Price must not exceed 30 digits', 'error');

        setLoading(false);

        return;

      }

    }

    // Validate listing URL if provided


    // Fetch client IP geolocation and include in metadata
    let ipGeo = null as Awaited<ReturnType<typeof fetchIPGeolocation>>;
    try { ipGeo = await fetchIPGeolocation(); } catch { ipGeo = null; }

    // Match L_S_A format exactly - use JSON.stringify for lead_metadata and include company_name
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: cleanMobile,
      source: formData.source,
      interest: formData.services,
      message: formData.message,
      company_name: formData.company_name, // Added to match L_S_A
      // Match lead-integration API: send stringified metadata (same as L_S_A)
      lead_metadata: JSON.stringify({
        interest: formData.services,
        message: formData.message,
        source: formData.source,
        preferred_branch: formData.company_name,
        company_name: formData.company_name,
        preferred_stylist: formData.stylist,
        agent: formData.stylist,
        gender: formData.gender,
        whatsapp_opt_in: formData.whatsapp_opt_in,
        ip_information: ipGeo ? {
          ip: ipGeo.ip,
          country: ipGeo.country,
          city: ipGeo.city,
          region: ipGeo.region || ipGeo.state,
          state: ipGeo.state || ipGeo.region,
          timezone: ipGeo.timezone,
          isp: ipGeo.isp,
          organization: ipGeo.organization,
          country_code: ipGeo.country_code,
          latitude: ipGeo.latitude,
          longitude: ipGeo.longitude,
        } : null,
      }),
      idempotency_key: crypto.randomUUID(), // NEW: Prevent duplicates
    };

    try {

      // Save lead to backend (creation only, same as L_S_A)
      const leadRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads-integration/`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
      });

      let leadResData: unknown = {};

      try { leadResData = await leadRes.json(); } catch { }

      if (!leadRes.ok) {
        setLoading(false);
        showAlertMessage('Lead save failed: ' + ((leadResData as { error?: string }).error || leadRes.statusText), 'error');
        return;
      }

      // Show success and reset form immediately
      setLoading(false);
      showAlertMessage('Lead submitted successfully!', 'success');

      // Notify parent/listeners to refresh leads
      try { window.dispatchEvent(new Event('leads-updated')); } catch { }

      // Reset form (matching L_S_A format)
      setFormData({
        name: '',
        email: '',
        phone: '',
        services: '',
        source: '',
        message: '',
        company_name: '', // Added to match L_S_A
        stylist: '',
        gender: '',
        whatsapp_opt_in: true,
      });
      setMobile('');
      setGenderError('');
      setFormKey(k => k + 1);

      // Send emails in background (same as L_S_A)
      (async () => {
        try {
          // Extract lead data from response (same as L_S_A)
          const responseData = leadResData as { lead?: Lead; message?: string };
          const createdLead = responseData.lead;

          // Check if agent was assigned (same as L_S_A)
          const assignmentStatus = (createdLead as Lead & { assigned_agent_name?: string })?.assigned_agent_name ? 'assign' : 'not assign';
          const assignedAgentName = (createdLead as Lead & { assigned_agent_name?: string })?.assigned_agent_name || null;

          // Fetch confirmation message from API (same as L_S_A)
          let confirmationMessage = '';
          try {
            const confirmationRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/confirmation-message`);
            const confirmationData = await confirmationRes.json();
            if (confirmationData?.message) {
              confirmationMessage = `Dear ${formData.name},\n\n${confirmationData.message}`;
            }
          } catch { }

          // User confirmation email (same as L_S_A)
          const emailPayload = {
            to_email: formData.email,
            subject: 'Thank you for your inquiry',
            body: confirmationMessage
          };
          await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-email`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(emailPayload),
          });

          // Alert emails to subscribers (same as L_S_A)
          const alertsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/email-alerts`);
          const alertsData = await alertsRes.json();
          const alertEmails = Array.isArray(alertsData) ? alertsData.map(e => e.email) : [];
          const leadScore = (leadResData as { score?: string | number }).score ?? '—';
          const interest = payload.interest || '';
          const alertBody = `🚀 New Lead Submitted:\n\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nSource: ${payload.source}\nInterest: ${interest}\nLead Score: ${leadScore}`;

          for (const to_email of alertEmails) {
            await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-email`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                to_email,
                subject: '🚀 New Lead Submitted',
                body: alertBody,
              }),
            });
          }

          // Send assignment email if agent was assigned (same logic as L_S_A)
          if (assignmentStatus === 'assign' && assignedAgentName && formData.stylist?.trim()) {
            const assignedAgentEmail = formData.stylist.trim();
            const isValidAssignedAgent = assignedAgentEmail && validateEmail(assignedAgentEmail) === true;

            if (isValidAssignedAgent) {
              // Try to find agent name from employees list
              const matchedEmployee = employees.find(emp => emp.email?.toLowerCase() === assignedAgentEmail.toLowerCase());
              const agentName = matchedEmployee?.full_name || assignedAgentEmail;

              // Get lead ID from response (same as L_S_A)
              const leadId = String((leadResData as { lead_id?: string; id?: string })?.lead_id || (leadResData as { id?: string })?.id || createdLead?.id || (createdLead as Lead & { _id?: string })?._id || '—');

              const leadName = payload.name || '—';

              const leadPhone = payload.phone || '—';

              const leadEmail = payload.email || '—';

              const leadInterest = payload.interest || ((payload.lead_metadata as unknown as Record<string, unknown>)?.['interest'] as string) || '—';


              const remarks = (formData.message && formData.message.trim()) ? formData.message.trim() : '—';

              const subject = `New Lead Assigned — Lead ID: ${leadId}`;

              const body = [

                `Dear ${agentName},`,

                '',

                'A new lead has been assigned to you. Please find the details below:',

                '',

                `Lead ID: ${leadId}`,

                '',

                `Name: ${leadName}`,

                `Contact: ${leadPhone} | ${leadEmail}`,

                `Interest: ${leadInterest}`,

                `Preferred Area: ${'—'}`,

                `Remarks: ${remarks}`,

                '',

                'Kindly reach out to the lead at the earliest and update the system with the progress.',

                '',

                'If you face any issues, please connect with me directly.',

                '',

                'Best regards,',

                'Admin — Lead Management Team'

              ].join('\n');

              await fetch(`${process.env.NEXT_PUBLIC_API_URL}/send-email`, {

                method: 'POST',

                headers: { 'Content-Type': 'application/json' },

                body: JSON.stringify({

                  to_email: assignedAgentEmail,

                  subject,

                  body,

                  is_html: false,

                }),

              });

            }
          }
        } catch {
          // Silent fail for email
        }
      })();

      if (onSuccess) onSuccess();

    } catch {

      setLoading(false);

      showAlertMessage('Server error. Please try again later.', 'error');

    }

  };

  const isFormValid = () => {
    const cleanMobile = '+' + mobile.replace(/[^\d]/g, '').replace(/^\+/, '');

    return (
      formData.name.trim() !== '' &&
      formData.name.length <= 50 &&
      validateEmail(formData.email) === true &&
      isValidPhoneNumber(cleanMobile) &&
      !phoneError &&
      formData.company_name.trim() !== '' && // Added to match L_S_A
      !companyNameError && // Added to match L_S_A
      formData.gender.trim() !== '' &&
      !genderError &&
      formData.services.trim() !== '' &&
      formData.source.trim() !== '' &&
      (formData.message.trim() === '' || formData.message.trim().length >= 5)
    );
  };

  return (

    <div className="relative flex items-center justify-center px-4 bg-transparent">

      <div className="w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl relative max-h-[85vh] flex flex-col overflow-hidden">

        {/* Sticky Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Create Lead
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Fields marked with <span className="text-[#D4AF37]">*</span> are required
            </p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100 rounded-lg w-10 h-10 flex items-center justify-center transition-all shadow-sm hover:shadow"
              aria-label="Close dialog"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 14 14">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
              </svg>
            </button>
          )}
        </div>



        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">

          <form id={`lead-form-${formKey}`} key={formKey} onSubmit={handleSubmit} className="space-y-6" noValidate onKeyDown={(e) => {
            if (e.key === 'Escape' && onClose) {
              e.preventDefault();
              onClose();
            }
          }}>

            {/* Basic Info Section */}
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Basic Information
              </h3>

              {/* First Row - Name and Email */}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <div>

                  <label htmlFor="lead-name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

                    Name <span className="text-[#D4AF37]" aria-label="required">*</span>

                  </label>

                  <input

                    id="lead-name"
                    type="text"

                    name="name"

                    placeholder="Enter full name"

                    value={formData.name}

                    onChange={handleChange}

                    required

                    maxLength={50}

                    autoFocus
                    aria-required="true"
                    aria-invalid={formData.name.trim() === '' && emailTouched}

                    onFocus={() => {

                      setEmailError('');

                      setShowEmailExample(false);

                    }}

                    className={`w-full h-11 px-4 py-2.5 rounded-xl border ${nameError ? 'border-[#D4AF37] dark:border-[#F5E6BE]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 ${nameError ? 'focus:ring-[#D4AF37]' : 'focus:ring-[#D4AF37]'} focus:border-transparent transition`}

                  />

                  {/* Name error message */}
                  {nameError && (
                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {nameError}
                    </p>
                  )}

                  {formData.name.length > 50 && (

                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      Name cannot exceed 50 characters

                    </p>

                  )}

                </div>

                <div>

                  <label htmlFor="lead-email" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

                    Email <span className="text-[#D4AF37]" aria-label="required">*</span>

                  </label>

                  <input

                    id="lead-email"
                    type="email"

                    name="email"

                    placeholder="name@company.com"

                    value={formData.email}

                    onChange={e => {

                      {

                        handleChange(e);

                        // Real-time validation

                        if (e.target.value.trim()) {

                          const result = validateEmail(e.target.value);

                          setEmailError(result === true ? '' : result);

                        } else {

                          setEmailError('');

                        }

                      }

                    }}

                    onBlur={e => {

                      {

                        setEmailTouched(true);

                        const result = validateEmail(e.target.value);

                        setEmailError(result === true ? '' : result);

                      }

                    }}

                    onFocus={() => {

                      setEmailError('');

                      setShowEmailExample(false);

                    }}

                    required


                    autoCapitalize="none"

                    autoCorrect="off"
                    aria-required="true"
                    aria-invalid={!!emailError}
                    aria-describedby={emailError ? 'email-error' : undefined}

                    className={`w-full h-11 px-4 py-2.5 rounded-xl border ${emailError ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition`}

                  />

                  {emailError && (

                    <p id="email-error" className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {emailError}
                    </p>

                  )}

                  {!emailError && (

                    <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">

                      We&apos;ll never share your email with anyone else

                    </p>

                  )}

                </div>

              </div>

              {/* Second Row - Contact & Guest Profile */}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <div>

                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

                    Mobile Number <span className="text-[#D4AF37]" aria-label="required">*</span>

                  </label>

                  <div className="w-full relative">

                    <PhoneInput2

                      country={'in'}

                      value={mobile}

                      onChange={(phone: string, data?: { dialCode?: string }) => {

                        {

                          setMobile(phone);

                          try {

                            const code = String(data?.dialCode || '').replace(/[^\d]/g, '') || dialCode;

                            if (code) setDialCode(code);

                          } catch { }

                          const digitsOnly = phone.replace(/[^\d]/g, '');

                          // Use the immediate dial code from the event when available to avoid stale state

                          const currentDial = (data && String(data.dialCode || '').replace(/[^\d]/g, '')) || dialCode;

                          const national = digitsOnly.startsWith(currentDial) ? digitsOnly.slice(currentDial.length) : digitsOnly;

                          if (national.length > 0 && /^0/.test(national)) {

                            setPhoneError('Invalid');

                            setPhoneTouched(true);

                          } else if (/([0-9])\1{4,}/.test(national)) {

                            // any digit repeated 5+ times consecutively is invalid

                            setPhoneError('Invalid');

                            setPhoneTouched(true);

                          } else if ((currentDial === '91') && national.length > 0 && !/^[6-9]/.test(national)) {

                            // For Indian numbers, national part must start with 6-9

                            setPhoneError('Invalid');

                            setPhoneTouched(true);

                          } else {

                            // Suppress generic message; only leading-zero shows error

                            setPhoneError('');

                          }

                        }

                      }}


                      inputProps={{

                        name: 'mobile',

                        required: true,

                        autoFocus: false,

                        placeholder: '+91 98765 43210',
                        'aria-required': 'true',
                        'aria-invalid': phoneError && phoneTouched,

                        onBlur: () => setPhoneTouched(true),

                        onFocus: () => {

                          setPhoneTouched(false);

                          setPhoneError('');

                        },

                      }}

                      inputClass={`px-4 py-2.5 rounded-xl border ${phoneError && phoneTouched ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition w-full`}

                      containerClass="w-full"

                      dropdownClass="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-300 dark:border-gray-700 z-50"

                      buttonClass={`bg-white dark:bg-gray-800 ${phoneError && phoneTouched ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} text-gray-900 dark:text-gray-100 border-r-0 rounded-l-xl`}

                      buttonStyle={{

                        backgroundColor: 'transparent',

                        borderColor: 'inherit',

                        color: 'inherit',

                        borderTopLeftRadius: '12px',

                        borderBottomLeftRadius: '12px',

                        borderTopRightRadius: '0px',

                        borderBottomRightRadius: '0px',

                        height: '44px',

                        borderRight: 'none'

                      }}

                      inputStyle={{

                        backgroundColor: 'transparent',

                        borderColor: 'inherit',

                        color: 'inherit',

                        borderTopLeftRadius: '0px',

                        borderBottomLeftRadius: '0px',

                        borderTopRightRadius: '12px',

                        borderBottomRightRadius: '12px',

                        width: '100%',

                        height: '44px',

                        borderLeft: 'none'

                      }}

                      enableSearch

                      searchPlaceholder="Search country..."

                      preferredCountries={['in', 'us', 'gb']}

                      autoFormat={true}

                      disableSearchIcon={false}

                      searchNotFound="No country found"

                      enableAreaCodes={true}

                    />

                  </div>

                  {(phoneError && phoneTouched) && (

                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {phoneError}
                    </p>

                  )}

                  {!phoneError && (

                    <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                      Enter mobile number with country code (e.g., +1 for US, +44 for UK, +91 for India)
                    </p>

                  )}

                </div>

                <div>

                  <label htmlFor="lead-gender" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    Guest Gender <span className="text-[#D4AF37]" aria-label="required">*</span>
                  </label>
                  <select
                    id="lead-gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    className={`w-full h-11 px-4 py-2.5 rounded-xl border ${genderError ? 'border-[#D4AF37] dark:border-[#F5E6BE]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition cursor-pointer`}
                  >
                    <option value="" disabled>Select gender</option>
                    {genderOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  {genderError && (
                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {genderError}
                    </p>
                  )}
                </div>

                {/* Preferred Branch Field */}
                <div>
                  <label htmlFor="lead-company-name" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    Preferred Salon / Branch <span className="text-[#D4AF37]" aria-label="required">*</span>
                  </label>
                  <select
                    id="lead-company-name"
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    onFocus={() => {
                      setCompanyNameError('');
                    }}
                    className={`w-full h-11 px-4 py-2.5 rounded-xl border ${companyNameError ? 'border-[#D4AF37] dark:border-[#F5E6BE]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition cursor-pointer`}
                  >
                    <option value="" disabled>Select preferred branch</option>
                    {branchOptions.map((branch) => (
                      <option key={branch} value={branch}>{branch}</option>
                    ))}
                  </select>
                  {companyNameError && (
                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {companyNameError}
                    </p>
                  )}
                </div>

                <div>

                  <label htmlFor="lead-interest" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

                    Requested Service <span className="text-[#D4AF37]" aria-label="required">*</span>

                  </label>

                  <select

                    id="lead-interest"
                    name="interest"

                    value={formData.services}

                    onChange={handleChange}

                    required
                    aria-required="true"

                    onFocus={() => {

                      setEmailError('');

                      setShowEmailExample(false);

                    }}

                    className={`w-full h-11 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition cursor-pointer`}

                  >

                    <option value="" disabled>Select a service</option>

                    {serviceOptions.map((opt, i) => (

                      <option key={i} value={opt}>{opt}</option>

                    ))}

                  </select>

                  {/* Interest error message */}
                  {serviceError && (
                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {serviceError}
                    </p>
                  )}

                </div>

              </div>
            </div>

            {/* Lead Preferences Section */}
            <div className="space-y-4 pt-6">
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Lead Preferences
              </h3>

              {/* Third Row - Source and Property Area */}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <div>

                  <label htmlFor="lead-source" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

                    How did you hear about us? <span className="text-[#D4AF37]" aria-label="required">*</span>

                  </label>

                  <select

                    id="lead-source"
                    name="source"

                    value={formData.source}

                    onChange={handleChange}

                    required
                    aria-required="true"

                    onFocus={() => {

                      setEmailError('');

                      setShowEmailExample(false);

                    }}

                    className={`w-full h-11 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition cursor-pointer`}

                  >

                    <option value="" disabled>Select source</option>

                    {sourceOptions.map((opt, i) => (

                      <option key={i} value={opt}>{opt}</option>

                    ))}

                  </select>

                  {/* Source error message */}
                  {sourceError && (
                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {sourceError}
                    </p>
                  )}

                </div>


              </div>




              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">


                <div>


                  {false && (

                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {false}
                    </p>

                  )}

                </div>

              </div>
            </div>

            {/* Stylist Preferences Section */}
            <div className="space-y-4 pt-6">
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-700">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Stylist Preferences & Notes
              </h3>



              {/* Fifth Row - Agent and Message */}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <div className="relative">

                  <label htmlFor="lead-agent" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

                    Preferred Stylist

                  </label>

                  <select

                    id="lead-stylist"
                    name="stylist"
                    value={formData.stylist}
                    onChange={handleChange}
                    className="w-full h-11 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition cursor-pointer"

                  >
                    <option value="">Select preferred stylist (optional)</option>
                    {stylistOptions.map((stylist) => (
                      <option key={stylist} value={stylist}>{stylist}</option>
                    ))}
                  </select>

                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    We&apos;ll try to honor your stylist preference based on availability.
                  </p>




                  {/* Loading indicator */}

                  {loadingEmployees && (

                    <div className="absolute right-3 top-8 text-gray-400">

                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#D4AF37]"></div>

                    </div>

                  )}

                </div>

                <div>

                  <label htmlFor="lead-message" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">

                    Message

                  </label>

                  <textarea

                    id="lead-message"
                    name="message"

                    placeholder="Enter any additional notes or comments here..."

                    value={formData.message}

                    onChange={handleChange}

                    maxLength={250}

                    rows={4}

                    className={`w-full px-4 py-2.5 rounded-xl border ${messageError ? 'border-[#D4AF37]' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition resize-none`}

                  />

                  {messageError && (

                    <p className="flex items-start gap-1 mt-2 text-xs text-[#D4AF37] dark:text-[#F5E6BE]" role="alert">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      {messageError}
                    </p>

                  )}
                  {!messageError && (
                    <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400 text-right">
                      {formData.message.length}/250 characters
                    </p>
                  )}

                </div>


              </div>
            </div>

            <div className="rounded-2xl border border-[#F5E6BE] dark:border-[#D4AF37]/40 bg-[#F5E6BE]/30 dark:bg-[#D4AF37]/10 p-4 flex items-start gap-3">
              <input
                id="lead-whatsapp-opt-in"
                type="checkbox"
                name="whatsapp_opt_in"
                checked={formData.whatsapp_opt_in}
                onChange={handleCheckboxChange}
                className="mt-1 h-5 w-5 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 rounded"
              />
              <div>
                <label htmlFor="lead-whatsapp-opt-in" className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Receive WhatsApp updates
                </label>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                  Opt-in to get slot confirmations, wait time alerts, and grooming offers directly on WhatsApp.
                </p>
              </div>
            </div>

          </form>
        </div>

        {/* Sticky Footer with Buttons */}
        <div className="sticky bottom-0 z-10 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex flex-col sm:flex-row sm:justify-end gap-3">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="h-11 px-6 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition font-medium"
            >
              Cancel
            </button>
          )}
          <button
            type="button"
            onClick={async () => {
              if (!loading && isFormValid()) {
                await handleSubmit();
              }
            }}
            className={`h-11 px-6 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition ${loading ? 'cursor-not-allowed' : ''} ${isFormValid() && !loading ? 'bg-gradient-to-r from-[#D4AF37] to-[#D4AF37] hover:from-[#BF9B63] hover:to-[#BF9B63] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5' : 'bg-[#BF9B63] dark:bg-[#D4AF37] opacity-70'}`}
            disabled={loading || !isFormValid()}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
                <span>Submitting…</span>
              </>
            ) : (
              <span>Submit Lead</span>
            )}
          </button>
        </div>

      </div>

    </div>

  );

};

// --- Embedded LeadsForm component end ---

export default function LeadsPage() {

  const router = useRouter();

  const { user } = useAuth();

  const [leadsData, setLeadsData] = useState<Lead[]>([]);

  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);

  const [loading, setLoading] = useState(true);

  // State to track if user is Sales role
  const [isSalesUser, setIsSalesUser] = useState(false);

  // State to track if user is Super Admin
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  // Fetch current user's roles from API
  useEffect(() => {
    const fetchUserRoles = async () => {
      if (!user?.email) return;

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/users?online_only=false&include_offline=true`, {
          headers: {
            'accept': 'application/json',
          },
        });

        if (response.ok) {
          const users = await response.json();
          const currentUser = Array.isArray(users)
            ? users.find((u: { email?: string }) => u.email?.toLowerCase() === user.email?.toLowerCase())
            : null;

          if (currentUser) {
            const userRoles = currentUser.userRoles || currentUser.role_name || '';
            const rolesStr = String(userRoles).toLowerCase();
            const hasSalesRole = rolesStr.includes('sales') && !rolesStr.includes('super admin');
            const hasSuperAdminRole = rolesStr.includes('super admin');

            setIsSalesUser(hasSalesRole);
            setIsSuperAdmin(hasSuperAdminRole);
          }
        }
      } catch (error) {
        console.error('Failed to fetch user roles:', error);
      }
    };

    fetchUserRoles();
  }, [user?.email]);

  const [filterField, setFilterField] = useState("name");

  const [filterQuery, setFilterQuery] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const [sortAsc, setSortAsc] = useState(false);

  const [leadsPerPage, setLeadsPerPage] = useState(10);

  const [selectedIds, setSelectedIds] = useState<(number | string)[]>([]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);

  const downloadMenuRef = useRef<HTMLDivElement>(null);

  // Appointment modal state
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leadAppointments, setLeadAppointments] = useState<Appointment[]>([]);
  const [loadingAppointments, setLoadingAppointments] = useState(false);

  const [mobileDownloadMenuOpen, setMobileDownloadMenuOpen] = useState(false);

  const mobileDownloadMenuRef = useRef<HTMLDivElement>(null);

  const [timelineFilter, setTimelineFilter] = useState('');

  const [pendingCustomRange, setPendingCustomRange] = useState<{ start: string; end: string }>({ start: '', end: '' });

  const [showFilterField, setShowFilterField] = useState(false);

  // Add showCustomPopover state

  const [showCustomPopover, setShowCustomPopover] = useState(false);

  const customSelectRef = useRef<HTMLSelectElement>(null);

  const customPopoverRef = useRef<HTMLDivElement>(null);

  // Removed unused showHelp state

  // Removed temporary unknown status banner and related state

  // NEW: editing lead state

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const [editingLeadLoading, setEditingLeadLoading] = useState<boolean>(false);

  // Alert state for showing messages

  const [alertMessage, setAlertMessage] = useState('');

  const [alertType, setAlertType] = useState<'success' | 'error' | 'warning' | 'info'>('info');

  const [showAlert, setShowAlert] = useState(false);

  // Booking modal state (ported)
  const [showBookModal, setShowBookModal] = useState(false);
  const [bookingLead, setBookingLead] = useState<Lead | null>(null);
  const [services, setServices] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [rawSlots, setRawSlots] = useState<Array<{ id: string; start_utc: string; end_utc: string; capacity: number; booked: number }>>([]);
  const [availableDates, setAvailableDates] = useState<Array<{ date: string; status: 'available' | 'full' | 'not_assigned'; slots?: number; capacity?: number }>>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [dateSlots, setDateSlots] = useState<Array<{ id: string; label: string; available: number }>>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('');
  const [selectedServiceName, setSelectedServiceName] = useState<string>('');
  const [bookingSubmitting, setBookingSubmitting] = useState<boolean>(false);
  // booking form fields
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [bookName, setBookName] = useState<string>('');
  const [bookEmail, setBookEmail] = useState<string>('');
  const [bookPhone, setBookPhone] = useState<string>('');
  const [bookNotes, setBookNotes] = useState<string>('');

  // Edit appointment state (ported)
  const [showEditAppointmentModal, setShowEditAppointmentModal] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [editDate, setEditDate] = useState<string>('');
  const [editShowDatePicker, setEditShowDatePicker] = useState<boolean>(false);
  const [editAvailableDates, setEditAvailableDates] = useState<Array<{ date: string; status: 'available' | 'full' | 'not_assigned'; slots?: number; capacity?: number }>>([]);
  const [editDateSlots, setEditDateSlots] = useState<Array<{ id: string; label: string; available: number }>>([]);
  const [editSelectedSlotId, setEditSelectedSlotId] = useState<string>('');
  const [editNotes, setEditNotes] = useState<string>('');
  const [editSubmitting, setEditSubmitting] = useState<boolean>(false);
  const [showCancelReason, setShowCancelReason] = useState<boolean>(false);
  const [cancelReason, setCancelReason] = useState<string>('');
  const [editRawSlots, setEditRawSlots] = useState<Array<{ id: string; start_utc: string; end_utc: string; capacity: number; booked: number }>>([]);

  // Auto-hide alert after 5 seconds

  useEffect(() => {

    if (showAlert) {

      const timer = setTimeout(() => {

        setShowAlert(false);

        setAlertMessage('');

        setAlertType('info');

      }, 5000);

      return () => clearTimeout(timer);

    }

  }, [showAlert]);

  // Function to show alert messages

  const showAlertMessage = (message: string, type: 'success' | 'error') => {

    setAlertMessage(message);

    setAlertType(type);

    setShowAlert(true);

  };

  // Function to fetch lead appointments
  const fetchLeadAppointments = async (lead: Lead) => {
    setLoadingAppointments(true);
    try {
      // Fetch appointments for this specific lead by email
      const urlBase = process.env.NEXT_PUBLIC_API_BASE || process.env.NEXT_PUBLIC_API_URL || '';
      const response = await fetch(`${urlBase}/appointment/admin/appointments?source=lead&customer_email=${encodeURIComponent(lead.email)}`);
      if (response.ok) {
        const appointments = await response.json();
        setLeadAppointments(appointments);
      } else {
        console.error('Failed to fetch appointments');
        setLeadAppointments([]);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setLeadAppointments([]);
    } finally {
      setLoadingAppointments(false);
    }
  };

  // Function to open appointment modal
  const openAppointmentModal = (lead: Lead) => {
    setSelectedLead(lead);
    setShowAppointmentModal(true);
    fetchLeadAppointments(lead);
  };

  // Function to close appointment modal
  const closeAppointmentModal = () => {
    setShowAppointmentModal(false);
    setSelectedLead(null);
    setLeadAppointments([]);
  };

  // Booking: open modal and preload services and lead info
  const openBookModal = async (lead: Lead) => {
    try {
      setBookingLead(lead);
      setBookName(lead.name || '');
      setBookEmail(lead.email || '');
      setBookPhone(lead.phone || '');
      // Pre-fill notes with lead information
      const defaultNotes = `Lead inquiry: ${lead.message || 'No message provided'}`;
      setBookNotes(defaultNotes);

      // Set loading state
      setBookingSubmitting(true);

      // Always fetch fresh services data
      let currentServices = [];
      try {
        const res = await fetch(API_URLS.ADMIN_SERVICES);
        if (res.ok) {
          const data = await res.json();
          currentServices = (data || []).map((s: { id: string; name: string }) => ({ id: s.id, name: s.name }));
          setServices(currentServices); // Update global state
        } else {
          // Fallback to existing services if API fails
          currentServices = services;
        }
      } catch (error) {
        console.warn('Failed to fetch services for booking modal:', error);
        currentServices = services; // Fallback to existing services
      }
      // Use the service from lead data (requested_service, services, or interest)
      const leadServiceName = lead.requested_service || lead.services || lead.interest || 'General Consultation';

      // Try to find matching service from API, but always use lead's service name for display
      let matchedSvc = null;
      if (leadServiceName && leadServiceName !== 'General Consultation') {
        // Find service that matches the lead's service preference
        matchedSvc = currentServices.find((s: { name?: string }) =>
          (s.name || '').toLowerCase().includes((leadServiceName || '').toLowerCase()) ||
          (leadServiceName || '').toLowerCase().includes((s.name || '').toLowerCase())
        );

        // If still no match, try partial word matching
        if (!matchedSvc) {
          const leadWords = (leadServiceName || '').toLowerCase().split(/\s+/);
          matchedSvc = currentServices.find((s: { name?: string }) => {
            const serviceWords = (s.name || '').toLowerCase().split(/\s+/);
            return leadWords.some(word => serviceWords.some(sWord => sWord.includes(word) || word.includes(sWord)));
          });
        }
      }

      // Always display the lead's requested service name
      setSelectedServiceName(leadServiceName);

      // Use matched service ID for booking if available, otherwise use a default
      if (matchedSvc) {
        setSelectedServiceId(matchedSvc.id);
        await loadSlotsForService(matchedSvc.id);
      } else if (currentServices.length > 0) {
        // Use first available service for booking purposes if no exact match
        setSelectedServiceId(currentServices[0].id);
        await loadSlotsForService(currentServices[0].id);
      }

      // Open modal after all data is loaded
      setBookingSubmitting(false);
      setShowBookModal(true);
    } catch (e) {
      console.warn('Open book modal error', e);
      setBookingSubmitting(false);
    }
  };

  const loadSlotsForService = async (serviceId: string) => {
    try {
      const res = await fetch(`${API_URLS.AVAILABILITY_SLOTS}?service_id=${encodeURIComponent(serviceId)}`);
      if (!res.ok) return;
      const data = await res.json();
      setRawSlots(data);
      const byDate: Record<string, { capacity: number; booked: number }> = {};
      (data || []).forEach((slot: { start_utc?: string; capacity?: number; booked?: number }) => {
        const date = (slot.start_utc || '').split('T')[0];
        if (!date) return;
        if (!byDate[date]) byDate[date] = { capacity: 0, booked: 0 };
        byDate[date].capacity += Number(slot.capacity || 0);
        byDate[date].booked += Number(slot.booked || 0);
      });
      const dates = Object.entries(byDate).map(([date, v]) => ({
        date,
        status: v.capacity - v.booked > 0 ? 'available' as const : 'full' as const,
        slots: v.capacity - v.booked,
        capacity: v.capacity,
      })).sort((a, b) => a.date.localeCompare(b.date));
      setAvailableDates(dates);
      setSelectedDate('');
      setDateSlots([]);
      setSelectedSlotId('');
    } catch (e) {
      console.warn('Load slots error', e);
    }
  };

  const handleDatePick = (date: string) => {
    setSelectedDate(date);
    setShowDatePicker(false);
    const list = rawSlots.filter((s: { start_utc?: string }) => (s.start_utc || '').startsWith(date)).map((s: { start_utc: string; end_utc: string; id: string; capacity?: number; booked?: number }) => {
      const start = s.start_utc.split('T')[1].slice(0, 5);
      const end = s.end_utc.split('T')[1].slice(0, 5);
      const avail = Math.max(0, Number(s.capacity || 0) - Number(s.booked || 0));
      return { id: s.id, label: `${start} - ${end} (${avail} available)`, available: avail };
    }).filter((s: { available: number }) => s.available > 0);
    setDateSlots(list);
    setSelectedSlotId(list[0]?.id || '');
  };

  const submitLeadBooking = async () => {
    if (bookingSubmitting) return;
    if (!bookingLead || !selectedServiceId) return;

    // Allow booking even without slots for lead management
    let slot = null;
    let selectedDateTime = selectedDate || new Date().toISOString().split('T')[0];
    let selectedTime = '09:00'; // Default time

    if (selectedSlotId) {
      slot = rawSlots.find(s => s.id === selectedSlotId);
      if (slot) {
        selectedDateTime = slot.start_utc.split('T')[0];
        selectedTime = slot.start_utc.split('T')[1].slice(0, 5);
      }
    }

    try {
      setBookingSubmitting(true);
      const leadIdStr = String(bookingLead.id || bookingLead._id || '');
      const appointmentReason = bookNotes || `Appointment booked from Leads page for ${selectedServiceName || 'General Consultation'}`;
      const payload = {
        lead_id: leadIdStr,
        date: selectedDateTime,
        time: selectedTime,
        notes: appointmentReason,
        status: 'confirmed',
        booked_by: 'leads',
        source_id: leadIdStr,
        source_name: bookingLead.name || 'Lead',
      };
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setShowBookModal(false);
        setShowAlert(true); setAlertType('success'); setAlertMessage('Appointment booked successfully and notification sent.');
        // Refresh leads data to show updated appointment count
        fetchLeads();
      } else {
        let msg = '';
        try { if (!res.bodyUsed) msg = await res.text(); } catch { }
        if (!msg) msg = `${res.status} ${res.statusText}`;
        setShowAlert(true); setAlertType('error'); setAlertMessage(`Booking failed: ${msg}`);
      }
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : String(e);
      setShowAlert(true); setAlertType('error'); setAlertMessage(`Booking failed: ${errorMessage}`);
    } finally {
      setBookingSubmitting(false);
    }
  };

  // Edit appointment helpers (ported)
  const openEditAppointmentModal = async (appointment: Appointment) => {
    try {
      setEditingAppointment(appointment);
      const normalizedDate = appointment.date ? appointment.date.split('T')[0] : '';
      setEditDate(normalizedDate);
      setEditNotes(appointment.reason || appointment.notes || '');
      setShowCancelReason(false);
      setCancelReason('');
      setEditSelectedSlotId('');
      setEditShowDatePicker(false);
      setShowEditAppointmentModal(true);

      let serviceId = appointment.service_id;
      if (!serviceId && appointment.service_name) {
        const res = await fetch(API_URLS.ADMIN_SERVICES);
        if (res.ok) {
          const data = await res.json();
          const fetchedServices = (data || []).map((s: Service) => ({ id: s.id, name: s.name }));
          const matchedService = fetchedServices.find((s: Service) => s.name === appointment.service_name);
          if (matchedService) serviceId = matchedService.id;
        }
      }
      if (serviceId) {
        await loadEditSlotsForService(serviceId, normalizedDate, appointment.time);
      }
    } catch (e) {
      console.warn('Open edit modal error', e);
    }
  };

  const loadEditSlotsForService = async (serviceId: string, currentDate: string, currentTime: string) => {
    try {
      const res = await fetch(`${API_URLS.AVAILABILITY_SLOTS}?service_id=${encodeURIComponent(serviceId)}`);
      if (!res.ok) return;
      const data = await res.json();
      setEditRawSlots(data);
      const byDate: Record<string, { capacity: number; booked: number }> = {};
      (data || []).forEach((slot: AvailabilitySlot) => {
        const date = (slot.start_utc || '').split('T')[0];
        if (!date) return;
        if (!byDate[date]) byDate[date] = { capacity: 0, booked: 0 };
        byDate[date].capacity += Number(slot.capacity || 0);
        byDate[date].booked += Number(slot.booked || 0);
      });
      const dates = Object.entries(byDate).map(([date, v]) => ({
        date,
        status: v.capacity - v.booked > 0 ? 'available' as const : 'full' as const,
        slots: v.capacity - v.booked,
        capacity: v.capacity,
      })).sort((a, b) => a.date.localeCompare(b.date));
      const normalizedCurrentDate = currentDate ? currentDate.split('T')[0] : '';
      if (normalizedCurrentDate) {
        const dateExists = dates.find(d => d.date === normalizedCurrentDate);
        if (!dateExists) {
          dates.push({ date: normalizedCurrentDate, status: 'available' as const, slots: 1, capacity: 1 });
          dates.sort((a, b) => a.date.localeCompare(b.date));
        }
        setEditDate(normalizedCurrentDate);
        handleEditDatePick(normalizedCurrentDate, currentTime);
      }
      setEditAvailableDates(dates);
    } catch (e) {
      console.warn('Load edit slots error', e);
    }
  };

  const handleEditDatePick = (date: string, currentTime?: string) => {
    setEditDate(date);
    setEditShowDatePicker(false);
    const slotsForDate = (editRawSlots || []).filter((slot: AvailabilitySlot) => {
      const slotDate = (slot.start_utc || '').split('T')[0];
      return slotDate === date;
    });
    const formattedSlots = slotsForDate.map((slot: AvailabilitySlot) => {
      const startUtc = slot.start_utc;
      const endUtc = slot.end_utc;
      const startTime = startUtc.split('T')[1]?.slice(0, 5) || '';
      const endTime = endUtc.split('T')[1]?.slice(0, 5) || '';
      const label = startTime === endTime ? startTime : `${startTime}-${endTime}`;
      const capacity = slot.capacity ?? 0;
      const booked = slot.booked ?? 0;
      return {
        id: slot.id,
        label: `${label} (${capacity - booked}/${capacity} available)`,
        available: capacity - booked,
        start_utc: startUtc,
      };
    }).filter((s: FormattedSlot) => s.available > 0 || currentTime).sort((a: FormattedSlot, b: FormattedSlot) => {
      const aTime = a.start_utc.split('T')[1];
      const bTime = b.start_utc.split('T')[1];
      return (aTime || '').localeCompare(bTime || '');
    });
    setEditDateSlots(formattedSlots);
    if (currentTime && formattedSlots.length > 0) {
      const matchingSlot = formattedSlots.find((s: FormattedSlot) => {
        const slotTime = s.start_utc.split('T')[1]?.slice(0, 5);
        return slotTime === currentTime;
      });
      setEditSelectedSlotId(matchingSlot ? matchingSlot.id : formattedSlots[0].id);
    } else if (formattedSlots.length > 0) {
      setEditSelectedSlotId(formattedSlots[0].id);
    }
  };

  const submitUpdateAppointment = async () => {
    if (editSubmitting || !editingAppointment || !editDate || !editSelectedSlotId) return;
    const slot = editRawSlots.find((s: AvailabilitySlot) => s.id === editSelectedSlotId);
    if (!slot) return;
    const time = slot.start_utc.split('T')[1]?.slice(0, 5) || '';
    try {
      setEditSubmitting(true);
      const res = await fetch(`${API_URLS.APPOINTMENTS.replace('/appointments', '')}/lead/appointments/${editingAppointment.id}/reschedule`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ new_date: editDate, new_time: time, reason: editNotes || editingAppointment.reason || 'Rescheduled by admin' }),
      });
      if (res.ok) {
        setShowAlert(true); setAlertType('success'); setAlertMessage('Appointment updated successfully.');
        setShowEditAppointmentModal(false);
        if (selectedLead) fetchLeadAppointments(selectedLead);
      } else {
        const msg = await res.text().catch(() => `${res.status} ${res.statusText}`);
        setShowAlert(true); setAlertType('error'); setAlertMessage(`Update failed: ${msg}`);
      }
    } catch (e: unknown) {
      const error = e as Error;
      setShowAlert(true); setAlertType('error'); setAlertMessage(`Update failed: ${error?.message || String(e)}`);
    } finally {
      setEditSubmitting(false);
    }
  };

  const submitCancelAppointment = async () => {
    if (editSubmitting || !editingAppointment) return;
    if (!cancelReason.trim()) { setShowAlert(true); setAlertType('error'); setAlertMessage('Please provide a reason for cancellation.'); return; }
    try {
      setEditSubmitting(true);
      const res = await fetch(`${API_URLS.APPOINTMENTS.replace('/appointments', '')}/lead/appointments/${editingAppointment.id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: cancelReason }),
      });
      if (res.ok) {
        setShowAlert(true); setAlertType('success'); setAlertMessage('Appointment cancelled successfully.');
        setShowEditAppointmentModal(false);
        if (selectedLead) fetchLeadAppointments(selectedLead);
      } else {
        const msg = await res.text().catch(() => `${res.status} ${res.statusText}`);
        setShowAlert(true); setAlertType('error'); setAlertMessage(`Cancellation failed: ${msg}`);
      }
    } catch (e: unknown) {
      const error = e as Error;
      setShowAlert(true); setAlertType('error'); setAlertMessage(`Cancellation failed: ${error?.message || String(e)}`);
    } finally {
      setEditSubmitting(false);
    }
  };

  // Alias for handleCancelAppointment
  const handleCancelAppointment = submitCancelAppointment;

  // Helper function to get proper Lead ID (not MongoDB _id)
  const getLeadId = (lead: Lead): string => {
    // Check if id exists and is in Lead ID format (LD-XX)
    const leadId = lead.id;
    if (leadId && typeof leadId === 'string' && leadId.startsWith('LD-')) {
      return leadId;
    }
    // If id exists but is a MongoDB ObjectId (24 hex characters), try to find the actual Lead ID
    if (leadId && typeof leadId === 'string' && leadId.length === 24 && /^[0-9a-fA-F]{24}$/.test(leadId)) {
      // This is a MongoDB ObjectId, not a Lead ID - return null/undefined to indicate missing Lead ID
      return '';
    }
    // Check _id if it's a Lead ID format
    if (lead._id && typeof lead._id === 'string' && lead._id.startsWith('LD-')) {
      return lead._id;
    }
    // If nothing matches, return empty string
    return '';
  };

  // Restore fetchLeads function

  const fetchLeads = () => {
    setLoading(true);

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          // Normalize lead IDs - ensure id field contains Lead ID, not MongoDB _id
          const normalizedLeads = data.map((lead: Lead) => {
            const leadId = getLeadId(lead);
            // If id is MongoDB ObjectId, we need to get the actual Lead ID from the database
            // For now, keep the lead as is but we'll filter out MongoDB _id in display

            // Extract detailed form data from metadata.raw_responses
            const enhancedLead = { ...lead };
            if (lead.lead_metadata && typeof lead.lead_metadata === 'object') {
              const metadata = lead.lead_metadata as Record<string, unknown>;
              if (metadata.raw_responses) {
                const rawResponses = metadata.raw_responses as Record<string, unknown>;

                // Override basic fields with detailed form data
                if (rawResponses.name) enhancedLead.name = rawResponses.name as string;
                if (rawResponses.email) enhancedLead.email = rawResponses.email as string;
                if (rawResponses.phone) enhancedLead.phone = rawResponses.phone as string;

                // Add form-specific fields
                enhancedLead.gender = (rawResponses.gender as string) || 'Not specified';
                enhancedLead.preferred_branch = (rawResponses.preferred_branch as string) || (rawResponses.company_name as string) || 'Not specified';
                enhancedLead.requested_service = (rawResponses.requested_service as string) || (rawResponses.services as string) || (rawResponses.interest as string) || 'Not specified';
                enhancedLead.source = (rawResponses.source as string) || 'Not specified';
                enhancedLead.preferred_stylist = (rawResponses.preferred_stylist as string) || 'Not specified';
                enhancedLead.message = (rawResponses.message as string) || 'Not provided';
                enhancedLead.whatsapp_opt_in = typeof rawResponses.whatsapp_opt_in === 'boolean' ? rawResponses.whatsapp_opt_in : false;
              }
            }

            if (leadId) {
              // Also map potential backend score fields to unified score
              const scoreVal = lead.lead_score ?? lead.ats_score ?? lead.score;
              return { ...enhancedLead, id: leadId, score: scoreVal };
            }
            // If no proper Lead ID found, keep original but mark it
            return enhancedLead;
          });

          const sortedLeads = normalizedLeads.sort(
            (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
          setLeadsData(sortedLeads);
          setFilteredLeads(sortedLeads);
        } else {
          // [STANDARD] Do not show dummy data if API returns empty list - show "No records found" state
          setLeadsData([]);
          setFilteredLeads([]);
        }
      })
      .catch((error) => {
        console.error('Error fetching leads:', error);
        setLeadsData([]);
        setFilteredLeads([]);
      })
      .finally(() => setLoading(false));

  };

  // Click-away listener for custom popover

  useEffect(() => {

    function handleClickOutside(event: MouseEvent) {

      if (

        showCustomPopover &&

        customPopoverRef.current &&

        !customPopoverRef.current.contains(event.target as Node) &&

        customSelectRef.current &&

        !customSelectRef.current.contains(event.target as Node)

      ) {

        setShowCustomPopover(false);

      }

    }

    if (showCustomPopover) {

      document.addEventListener("mousedown", handleClickOutside);

    } else {

      document.removeEventListener("mousedown", handleClickOutside);

    }

    return () => {

      document.removeEventListener("mousedown", handleClickOutside);

    };

  }, [showCustomPopover]);

  // Load timelineFilter and customRange from localStorage on mount

  useEffect(() => {

    const saved = localStorage.getItem('timelineFilter');

    if (saved) setTimelineFilter(saved);

    const savedRange = localStorage.getItem('customRange');

    if (savedRange) {
      const parsed = JSON.parse(savedRange);
      if (parsed && typeof parsed === 'object' && 'start' in parsed && 'end' in parsed) {
        setPendingCustomRange(parsed);
      }
    }

  }, []);

  // Save timelineFilter to localStorage on change

  useEffect(() => {

    localStorage.setItem('timelineFilter', timelineFilter);

  }, [timelineFilter]);

  // Save customRange to localStorage on change (only if custom is selected)

  useEffect(() => {

    if (timelineFilter === 'custom') {

      localStorage.setItem('customRange', JSON.stringify(pendingCustomRange));

    }

  }, [pendingCustomRange, timelineFilter]);

  // CSV export helper


  // Handle file upload

  const handleFileUpload = async (file: File) => {

    try {

      // Validate file type (Excel only)

      const allowedTypes = [

        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx

        'application/vnd.ms-excel', // .xls

      ];



      if (!allowedTypes.includes(file.type)) {

        showAlertMessage('Please upload a valid Excel (.xlsx, .xls) file.', 'error');

        return;

      }

      // Validate file size (max 10MB)

      const maxSize = 10 * 1024 * 1024; // 10MB

      if (file.size > maxSize) {

        showAlertMessage('File size must be less than 10MB.', 'error');

        return;

      }

      showAlertMessage('Uploading file...', 'success');



      // Create FormData

      const formData = new FormData();

      formData.append('file', file);

      // Upload file to backend (canonical endpoint first, legacy fallback second)
      const uploadEndpoints = [
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads-integration/upload-excel`,
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/upload-excel`,
      ];

      let response: Response | null = null;
      let lastErrorMessage = "";

      for (const endpoint of uploadEndpoints) {
        const attempt = await fetch(endpoint, {
          method: 'POST',
          body: formData,
        });
        if (attempt.ok) {
          response = attempt;
          break;
        }
        const errorData = await attempt.json().catch(() => ({}));
        lastErrorMessage = errorData.detail || `Upload failed: ${attempt.statusText}`;
        if (attempt.status !== 404) {
          throw new Error(lastErrorMessage);
        }
      }

      if (!response) {
        throw new Error(lastErrorMessage || "Upload failed: no supported upload endpoint available.");
      }

      const result = await response.json();

      const uploadedCount = (typeof result.inserted_leads === 'number')

        ? result.inserted_leads

        : (typeof result.valid_leads === 'number')

          ? result.valid_leads

          : (typeof result.total_rows === 'number')

            ? result.total_rows

            : 0;

      showAlertMessage(`Successfully uploaded ${uploadedCount} leads from file!`, 'success');



      // Refresh leads data

      fetchLeads();



    } catch (error) {

      console.error('Upload error:', error);

      showAlertMessage(

        error instanceof Error ? error.message : 'Failed to upload file. Please try again.',

        'error'

      );

    }

  };

  const handleDownloadTemplate = async () => {

    try {
      // Pull canonical schema from backend to avoid hardcoded template drift.
      const schemaResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads-integration/schema`);
      if (!schemaResponse.ok) {
        throw new Error(`Schema fetch failed (${schemaResponse.status})`);
      }
      const schema = await schemaResponse.json();
      const schemaProperties = schema?.properties || {};

      const preferredOrder = [
        'session_id',
        'name',
        'customer_name',
        'email',
        'phone',
        'company_name',
        'interest',
        'message',
        'source',
        'lead_source',
        'channel',
        'lead_type',
      ];

      const availableHeaders = preferredOrder.filter((field) => field in schemaProperties);
      const headers = availableHeaders.length > 0 ? availableHeaders : ['session_id', 'name', 'email', 'phone', 'interest', 'source', 'channel'];

      const sampleValues: Record<string, string> = {
        session_id: `bulk_${Date.now()}`,
        name: 'John Doe',
        customer_name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1234567890',
        company_name: 'Acme Inc',
        interest: 'Hair Spa',
        message: 'Interested in premium packages',
        source: 'Website',
        lead_source: 'bulk_upload',
        channel: 'Excel Upload',
        lead_type: 'inbound',
      };
      const sampleRow = headers.map((header) => sampleValues[header] || '');

      const worksheet = XLSX.utils.aoa_to_sheet([headers, sampleRow]);

      const columnWidths = headers.map(() => ({ wch: 20 }));

      (worksheet as unknown as Record<string, unknown>)['!cols'] = columnWidths;

      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workbook, worksheet, "CRM Leads Template");

      const now = new Date();

      const dateStr = now.toISOString().split('T')[0];

      const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-');

      const fileName = `CRM_Leads_Template_${dateStr}_${timeStr}.xlsx`;

      XLSX.writeFile(workbook, fileName);

      showAlertMessage(`Template downloaded successfully! File: ${fileName}`, 'success');

    } catch (error) {

      console.error('Template download error:', error);

      showAlertMessage('Failed to download template. Please try again.', 'error');

    }

  };

  /* Simplified handleExport using exportService */
  const handleExport = (type: 'csv' | 'xlsx' | 'excel' = 'csv') => {
    try {
      // If any rows are selected, export only those; otherwise export all currentLeads
      const leadsToExport = selectedIds.length > 0
        ? currentLeads.filter(lead => selectedIds.includes(lead.id))
        : currentLeads;

      if (leadsToExport.length === 0) {
        showAlertMessage('No data to export. Please select some leads or ensure there are leads to export.', 'error');
        setDownloadMenuOpen(false);
        setMobileDownloadMenuOpen(false);
        return;
      }

      const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      };

      const dataToExport = leadsToExport.map((lead, index) => ({
        '#': index + 1,
        'Lead ID': lead.id,
        'Name': lead.name,
        'Email': lead.email,
        'Phone': lead.phone,
        'Interest': (() => {
          try {
            const meta = typeof lead.lead_metadata === "string" ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;
            return meta?.interest || "—";
          } catch {
            return "—";
          }
        })(),
        'Source': lead.source,
        'Lead Score': lead.score ?? "—",
        'Date': new Date(lead.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "2-digit" }),
        'Time': new Date(lead.created_at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      }));

      // Map 'excel' type (from legacy calls) to 'xlsx'
      const format = type === 'excel' ? 'xlsx' : type;

      exportService.exportData({
        data: dataToExport,
        format: format as 'csv' | 'xlsx',
        meta: {
          tenant: "GlamourSalon",
          module: "Leads",
          scope: filterQuery ? "filtered" : "all",
          exportedBy: user?.full_name || user?.email || 'Admin',
          environment: process.env.NODE_ENV || 'production',
          filters: { query: filterQuery }
        }
      });

      showAlertMessage(`Export initiated for ${leadsToExport.length} leads`, 'success');

    } catch (error) {
      console.error('Export error:', error);
      showAlertMessage('Failed to export data. Please try again.', 'error');
    } finally {
      setDownloadMenuOpen(false);
      setMobileDownloadMenuOpen(false);
    }
  };

  const handleSortDate = () => {

    const sorted = [...filteredLeads].sort((a, b) => {

      const dateA = new Date(a.created_at).getTime();

      const dateB = new Date(b.created_at).getTime();

      return sortAsc ? dateA - dateB : dateB - dateA;

    });

    setFilteredLeads(sorted);

    setSortAsc(!sortAsc);

  };

  // total pages is computed inside Pagination; keep page slicing only

  const currentLeads = filteredLeads.slice(

    (currentPage - 1) * leadsPerPage,

    currentPage * leadsPerPage

  );


  // Helper to get IDs for current page

  const handleEditLead = async (lead: Lead) => {
    setIsCreateModalOpen(true);
    setEditingLead(null);
    setEditingLeadLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`);
      const list = await res.json();
      const fresh = Array.isArray(list) ? list.find((l: Lead) => l.id === lead.id) : null;
      setEditingLead(fresh || lead);
    } catch (err) {
      console.error('Failed to fetch lead for edit:', err);
      setEditingLead(lead);
      showAlertMessage('Using cached values.', 'error');
    } finally {
      setEditingLeadLoading(false);
    }
  };

  const handleDeleteLead = async (id: number | string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setLeadsData(prev => prev.filter(l => l.id !== id));
        setFilteredLeads(prev => prev.filter(l => l.id !== id));
        showAlertMessage('Lead deleted successfully', 'success');
      } else {
        throw new Error('Delete failed');
      }
    } catch (err) {
      showAlertMessage('Failed to delete lead', 'error');
    }
  };

  const currentPageIds = currentLeads.map(lead => lead.id);
  const allSelected = currentPageIds.length > 0 && currentPageIds.every(id => selectedIds.includes(id));

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {

    if (e.target.checked) {

      setSelectedIds(prev => Array.from(new Set([...prev, ...currentPageIds])));

    } else {

      setSelectedIds(prev => prev.filter(id => !currentPageIds.includes(id)));

    }

  };

  const handleSelectOne = (id: number | string) => (e: React.ChangeEvent<HTMLInputElement>) => {

    if (e.target.checked) {

      setSelectedIds(prev => [...prev, id]);

    } else {

      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));

    }

  };

  // Add click outside to close download menu

  useEffect(() => {

    function handleClickOutside(event: MouseEvent) {

      if (downloadMenuRef.current && !downloadMenuRef.current.contains(event.target as Node)) {

        setDownloadMenuOpen(false);

      }

      if (mobileDownloadMenuRef.current && !mobileDownloadMenuRef.current.contains(event.target as Node)) {

        setMobileDownloadMenuOpen(false);

      }

    }

    if (downloadMenuOpen || mobileDownloadMenuOpen) {

      document.addEventListener("mousedown", handleClickOutside);

    } else {

      document.removeEventListener("mousedown", handleClickOutside);

    }

    return () => {

      document.removeEventListener("mousedown", handleClickOutside);

    };

  }, [downloadMenuOpen, mobileDownloadMenuOpen]);

  // Prevent background scrolling when modal is open

  useEffect(() => {

    if (isCreateModalOpen) {

      // Save current scroll position

      const scrollY = window.scrollY;

      // Prevent scrolling on body

      document.body.style.overflow = 'hidden';

      document.body.style.position = 'fixed';

      document.body.style.top = `-${scrollY}px`;

      document.body.style.width = '100%';

      return () => {

        // Restore scrolling when modal closes

        document.body.style.overflow = '';

        document.body.style.position = '';

        document.body.style.top = '';

        document.body.style.width = '';



        // Restore scroll position

        window.scrollTo(0, scrollY);

      };

    }

  }, [isCreateModalOpen]);

  // Handle Escape key to close help panel

  useEffect(() => {

    const handleEscape = () => {

      // No-op: help overlay removed

    };

    document.addEventListener('keydown', handleEscape);

    return () => document.removeEventListener('keydown', handleEscape);

  }, []);

  // Render Toast using portal above the bell

  // useEffect(() => {

  //   if (error) setError(error);

  // }, [error]);

  // Move the useEffect that closes the modal after error outside of the JSX return, to the top level of the LeadsPage component.

  // useEffect(() => {

  //   if (isCreateModalOpen) {

  //     const timer = setTimeout(() => setIsCreateModalOpen(false), 1200);

  //     return () => clearTimeout(timer);

  //   }

  // }, [isCreateModalOpen]);

  useEffect(() => {

    const handleCloseForm = () => setIsCreateModalOpen(false);

    window.addEventListener("close-lead-form", handleCloseForm);

    // Auto-refresh leads when a lead is added/updated elsewhere in the app

    const handleLeadsUpdated = () => fetchLeads();

    window.addEventListener('leads-updated', handleLeadsUpdated);

    return () => {

      window.removeEventListener("close-lead-form", handleCloseForm);

      window.removeEventListener('leads-updated', handleLeadsUpdated);

    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // fetchLeads is intentionally excluded from dependencies

  // Filtering logic for filterField and filterQuery

  useEffect(() => {

    let filtered = leadsData;

    // Apply Sales role-based filtering
    // Sales users only see leads assigned to them, Super Admin sees all
    if (isSalesUser && user && !isSuperAdmin) {
      const userEmail = user.email?.toLowerCase() || '';

      filtered = filtered.filter((lead: Lead) => {
        // Check if lead is assigned to current Sales user
        let assignedAgent = '';

        try {
          const meta = typeof lead.lead_metadata === 'string'
            ? JSON.parse(lead.lead_metadata)
            : (lead.lead_metadata as unknown as Record<string, unknown>);
          assignedAgent = String(meta?.agent || lead.agent || '').toLowerCase();
        } catch {
          assignedAgent = String(lead.agent || '').toLowerCase();
        }

        // Check if agent email matches current user's email
        return assignedAgent === userEmail || assignedAgent.includes(userEmail);
      });
    }

    // Timeline filter

    if (timelineFilter && timelineFilter !== 'all' && timelineFilter !== '') {

      const now = new Date();

      let start: Date | null = null;

      let end: Date | null = null;

      if (timelineFilter === 'today') {

        start = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

      } else if (timelineFilter === 'yesterday') {

        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);

        end = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      } else if (timelineFilter === 'last12') {

        start = new Date(now.getTime() - 12 * 60 * 60 * 1000);

        end = now;

      } else if (timelineFilter === 'last30') {

        start = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        end = now;

      } else if (timelineFilter === 'thisweek') {

        const day = now.getDay();

        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);

        end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

      } else if (timelineFilter === 'lastweek') {

        const day = now.getDay();

        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day - 7);

        end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - day);

      } else if (timelineFilter === 'thismonth') {

        start = new Date(now.getFullYear(), now.getMonth(), 1);

        end = new Date(now.getFullYear(), now.getMonth() + 1, 1);

      } else if (timelineFilter === 'lastmonth') {

        start = new Date(now.getFullYear(), now.getMonth() - 1, 1);

        end = new Date(now.getFullYear(), now.getMonth(), 1);

      } else if (timelineFilter === 'custom' && pendingCustomRange.start && pendingCustomRange.end) {

        start = new Date(pendingCustomRange.start);

        end = new Date(pendingCustomRange.end);

        end.setHours(23, 59, 59, 999);

      }

      if (start && end) {

        filtered = filtered.filter(lead => {

          const created = new Date(lead.created_at);

          return created >= start && created < end;

        });

      }

    }

    // Field filter

    if (filterQuery.trim()) {

      const q = filterQuery.trim().toLowerCase();

      filtered = filtered.filter((lead) => {

        if (filterField === 'name') {

          return lead.name?.toLowerCase().includes(q);

        } else if (filterField === 'email') {

          return lead.email?.toLowerCase().includes(q);

        } else if (filterField === 'phone') {

          return lead.phone?.toLowerCase().includes(q);

        } else if (filterField === 'source') {

          return lead.source?.toLowerCase().includes(q);

        } else if (filterField === 'interest') {

          let interest = '';

          try {

            const meta = typeof lead.lead_metadata === 'string' ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;

            interest = meta?.interest || '';

          } catch { }

          return interest.toLowerCase().includes(q);

        } else if (filterField === 'score') {

          // Use the getLeadScore function to get the calculated score

          const calculatedScore = getLeadScore(lead);

          return String(calculatedScore).toLowerCase().includes(q);

        } else if (filterField === 'lead') {

          // Filter by Lead ID

          return String(lead.id).toLowerCase().includes(q);

        } else if (filterField === 'agent') {

          // Filter by agent; match raw value and friendly display name

          let rawAgent = '';

          try {

            const meta = typeof lead.lead_metadata === 'string' ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;

            rawAgent = (lead.agent && lead.agent.trim()) ? lead.agent : (meta?.agent || '');

          } catch {

            rawAgent = (lead.agent && lead.agent.trim()) ? lead.agent : '';

          }

          const rawMatch = rawAgent.toLowerCase().includes(q);

          let displayName = rawAgent;

          if (displayName && displayName.includes('@')) {

            const local = displayName.split('@')[0];

            displayName = local

              .replace(/[._-]+/g, ' ')

              .trim()

              .split(' ')

              .filter(Boolean)

              .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())

              .join(' ');

          }

          const displayMatch = displayName ? displayName.toLowerCase().includes(q) : false;

          return rawMatch || displayMatch;

        }

        return false;

      });

    }

    setFilteredLeads(filtered);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leadsData, filterField, filterQuery, timelineFilter, pendingCustomRange, isSalesUser, isSuperAdmin, user]);

  // Fetch leads on initial mount and when user role changes

  useEffect(() => {

    fetchLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch services on initial mount
  useEffect(() => {
    const loadServices = async () => {
      try {
        const res = await fetch(API_URLS.ADMIN_SERVICES);
        if (res.ok) {
          const data = await res.json();
          const servicesData = (data || []).map((s: { id: string; name: string }) => ({ id: s.id, name: s.name }));
          setServices(servicesData);
        }
      } catch (e) {
        console.warn('Failed to load services', e);
      }
    };

    if (services.length === 0) {
      loadServices();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Duplicate detection helpers

  const emailCount: Record<string, number> = {};

  const phoneCount: Record<string, number> = {};

  const nameCount: Record<string, number> = {};

  const duplicateGroups: Record<string, string[]> = {};

  leadsData.forEach(lead => {

    if (lead.email) emailCount[lead.email] = (emailCount[lead.email] || 0) + 1;

    if (lead.phone) phoneCount[lead.phone] = (phoneCount[lead.phone] || 0) + 1;

    if (lead.name) nameCount[lead.name] = (nameCount[lead.name] || 0) + 1;

    // Create a unique key for name+email+mobile combination

    const duplicateKey = `${lead.name?.toLowerCase().trim()}-${lead.email?.toLowerCase().trim()}-${lead.phone?.trim()}`;

    if (!duplicateGroups[duplicateKey]) {

      duplicateGroups[duplicateKey] = [];

    }

    duplicateGroups[duplicateKey].push(lead.id.toString());

  });

  // helpers kept for reference; not used in current UI

  // const isEmailDuplicate = (lead: Lead) => lead.email && emailCount[lead.email] > 1;

  // const isPhoneDuplicate = (lead: Lead) => lead.phone && phoneCount[lead.phone] > 1;

  // const isNameDuplicate = (lead: Lead) => lead.name && nameCount[lead.name] > 1;

  // New function to check if lead is a true duplicate (name, email, AND mobile all match)

  const isTrueDuplicate = (lead: Lead) => {

    const duplicateKey = `${lead.name?.toLowerCase().trim()}-${lead.email?.toLowerCase().trim()}-${lead.phone?.trim()}`;

    return duplicateGroups[duplicateKey] && duplicateGroups[duplicateKey].length > 1;

  };

  // Modal state for showing last lead detail

  const [modalLead, setModalLead] = useState<Lead | null>(null);

  const [modalType, setModalType] = useState<'email' | 'phone' | null>(null);

  // const handleCellClick = (type: 'email' | 'phone', value: string) => {

  //   // Find the last (most recent) lead with this email/phone

  //   const filtered = leadsData.filter(l => (type === 'email' ? l.email === value : l.phone === value));

  //   if (filtered.length > 0) {

  //     // Sort by created_at descending

  //     const sorted = filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  //     setModalLead(sorted[0]);

  //     setModalType(type);

  //   }

  // };

  const closeModal = () => {

    setModalLead(null);

    setModalType(null);

  };

  // Calculate total count for modalType

  const modalCount = modalLead && modalType === 'email'

    ? leadsData.filter(l => l.email === modalLead.email).length

    : modalLead && modalType === 'phone'

      ? leadsData.filter(l => l.phone === modalLead.phone).length

      : 0;

  const [leadScores, setLeadScores] = useState<LeadScore[]>([]);
  // Mirror Lead Integration score cache (id -> score)
  const [scoreCache, setScoreCache] = useState<Record<string, number>>({});

  // Fetch lead scores on mount

  useEffect(() => {
    const fetchLeadScores = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/wk-lead-scores`, {
          method: 'GET',
          headers: {
            'accept': 'application/json',
          },
        });

        if (!response.ok) {
          console.error('Failed to fetch lead scores:', response.status, response.statusText);
          setLeadScores([]);
          return;
        }

        const data = await response.json();
        setLeadScores(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching lead scores:', error);
        setLeadScores([]);
      }
    };

    fetchLeadScores();
    // Load scores persisted by Lead Integration page (if available)
    try {
      if (typeof window !== 'undefined') {
        const cached = localStorage.getItem('leadIntegrationScoreCache');
        if (cached) setScoreCache(JSON.parse(cached));
      }
    } catch { }
  }, []);

  // Helper to calculate lead score
  const getLeadScore = React.useCallback((lead: Lead): number | string => {
    // If lead already has a score property, use it
    if (lead.score !== undefined && lead.score !== null) {
      return lead.score;
    }

    // Check alternative score fields commonly used by backend
    const anyLead = lead as unknown as Record<string, unknown>;
    const altScore = (anyLead?.lead_score as number) ?? (anyLead?.ats_score as number) ?? undefined;
    if (typeof altScore === 'number') return altScore;

    // Try cached per-lead score (same key as Lead Integration)
    try {
      const key = String(getLeadId(lead) || lead._id || (lead as Lead & { lead_id?: string; leadId?: string })?.lead_id || (lead as Lead & { leadId?: string })?.leadId || '');
      if (key && scoreCache && typeof scoreCache[key] === 'number') {
        return scoreCache[key];
      }
    } catch { }

    // Try to get interest from lead object first, then from metadata
    let interest = lead.interest || '';

    if (!interest) {
      try {
        const meta = typeof lead.lead_metadata === 'string' ? JSON.parse(lead.lead_metadata) : lead.lead_metadata;
        interest = meta?.interest || '';
      } catch { }
    }

    // Try to find score for interest
    if (interest && leadScores.length > 0) {
      const scoreInterest = leadScores.find(
        (ls) => ls.label && ls.label.trim().toLowerCase() === interest.trim().toLowerCase()
      );
      if (scoreInterest) return scoreInterest.score;
    }

    // Try to find score for source
    if (lead.source && leadScores.length > 0) {
      const scoreSource = leadScores.find(
        (ls) => ls.label && ls.label.trim().toLowerCase() === lead.source.trim().toLowerCase()
      );
      if (scoreSource) return scoreSource.score;
    }

    // Fallback
    return '—';
  }, [leadScores, scoreCache]);

  // Dynamic status summary computation

  const statusCounts = React.useMemo(() => {

    const counts: Record<string, number> = {};

    try {

      for (const lead of leadsData) {

        const raw = (lead?.status || '').toString().trim();

        if (!raw) continue;

        const key = raw.toLowerCase();

        counts[key] = (counts[key] || 0) + 1;

      }

    } catch { }

    return counts;

  }, [leadsData]);


  const getStatusCardClasses = (status: string) => {
    // Handle undefined or null status
    if (!status) {
      return { badgeBg: 'bg-gray-700', ring: 'hover:ring-2 hover:ring-gray-400 dark:hover:ring-gray-500' };
    }

    const s = status.toLowerCase();

    if (s === 'in process') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'open') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'pending') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'new') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'won') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'lost') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'junk') return { badgeBg: 'bg-gray-700', ring: 'hover:ring-2 hover:ring-gray-400 dark:hover:ring-gray-500' };

    if (s === 'under contract' || s === 'contract') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'hot') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'engaged') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'prospect') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'qualified') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    if (s === 'closed' || s === 'close') return { badgeBg: 'bg-[#D4AF37]', ring: 'hover:ring-2 hover:ring-[#D4AF37] dark:hover:ring-[#F5E6BE]' };

    return { badgeBg: 'bg-gray-700', ring: 'hover:ring-2 hover:ring-gray-400 dark:hover:ring-gray-500' };

  };

  return (
    <div className="relative min-h-screen bg-transparent">

      {/* Professional Header */}
      <DashboardHeader
        variant="default"
        size="lg"
        title="Lead Studio"
        subtitle="Generate and convert haircut, makeup, grooming & bridal leads end-to-end with stylist assignment, offers, and booking flows."
        breadcrumbs={[
          { label: 'Home', href: '/Home' },
          { label: 'Lead Studio', href: '/crm-leads' }
        ]}
        icon={() => (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-8 sm:h-8 text-white" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        )}
      />

      <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-12 space-y-6 sm:space-y-8">

        {/* Professional Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* Total Leads Card */}
          <div className="group relative overflow-hidden bg-white dark:bg-gray-950 rounded-[32px] p-8 cursor-pointer hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(201,169,98,0.2)] dark:hover:shadow-[0_20px_60px_-15px_rgba(201,169,98,0.1)] border border-brand-100 dark:border-brand-900/30 transition-all duration-500">
            {/* Professional gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 to-transparent dark:from-brand-500/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Card content */}
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-8">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-xl shadow-brand-500/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-full border border-emerald-100 dark:border-emerald-800/30">
                  <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="text-xs font-bold text-emerald-600">+12%</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-4xl font-bold font-heading text-gray-900 dark:text-white group-hover:text-brand-500 transition-colors duration-300">
                  {leadsData.length.toLocaleString()}
                </div>
                <div className="text-brand-700 dark:text-brand-300 font-bold text-sm uppercase tracking-widest">Total Enquiries</div>
                <div className="text-sm text-gray-600 dark:text-gray-300 mt-2 font-medium">Luxe bridal & grooming leads</div>
              </div>

              {/* Progress indicator */}
              <div className="mt-8 pt-6 border-t border-brand-50 dark:border-brand-900/10">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-brand-700 dark:text-brand-300 mb-3">
                  <span>Conversion rate</span>
                  <span>24.5%</span>
                </div>
                <div className="w-full bg-brand-50 dark:bg-gray-800 rounded-full h-1.5">
                  <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: '24.5%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Open Leads Card */}
          <div className="group relative overflow-hidden bg-white dark:bg-gray-950 rounded-[32px] p-8 cursor-pointer hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(201,169,98,0.2)] dark:hover:shadow-[0_20px_60px_-15px_rgba(201,169,98,0.1)] border border-brand-100 dark:border-brand-900/30 transition-all duration-500">
            {/* Professional gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 to-transparent dark:from-brand-500/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Card content */}
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-8">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-xl shadow-brand-500/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-brand-50 dark:bg-brand-900/20 rounded-full border border-brand-100 dark:border-brand-800/30">
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">Active Status</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-4xl font-bold font-heading text-gray-900 dark:text-white group-hover:text-brand-500 transition-colors duration-300">
                  {statusCounts['open'] || 0}
                </div>
                <div className="text-brand-700 dark:text-brand-300 font-bold text-sm uppercase tracking-widest">Active Studio Hub</div>
                <div className="text-sm text-gray-600 dark:text-gray-300 mt-2 font-medium">Awaiting stylist response</div>
              </div>

              {/* Progress indicator */}
              <div className="mt-8 pt-6 border-t border-brand-50 dark:border-brand-900/10">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-brand-700 dark:text-brand-300 mb-3">
                  <span>Response speed</span>
                  <span>2.4 h</span>
                </div>
                <div className="w-full bg-brand-50 dark:bg-gray-800 rounded-full h-1.5">
                  <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* New Leads Card */}
          <div className="group relative overflow-hidden bg-white dark:bg-gray-950 rounded-[32px] p-8 cursor-pointer hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(201,169,98,0.2)] dark:hover:shadow-[0_20px_60px_-15px_rgba(201,169,98,0.1)] border border-brand-100 dark:border-brand-900/30 transition-all duration-500">
            {/* Professional gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 to-transparent dark:from-brand-500/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Card content */}
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-8">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-xl shadow-brand-500/20">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-full border border-emerald-100 dark:border-emerald-800/30">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Growth Phase</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-4xl font-bold font-heading text-gray-900 dark:text-white group-hover:text-brand-500 transition-colors duration-300">
                  {statusCounts['new'] || 0}
                </div>
                <div className="text-brand-700 dark:text-brand-300 font-bold text-sm uppercase tracking-widest">Fresh Acquisitions</div>
                <div className="text-sm text-gray-600 dark:text-gray-300 mt-2 font-medium">New luxury opportunities await</div>
              </div>

              {/* Progress indicator */}
              <div className="mt-8 pt-6 border-t border-brand-50 dark:border-brand-900/10">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-brand-700 dark:text-brand-300 mb-3">
                  <span>Growth velocity</span>
                  <span>+18%</span>
                </div>
                <div className="w-full bg-brand-50 dark:bg-gray-800 rounded-full h-1.5">
                  <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Enhanced Control Bar */}
        {/* Lead Filter Bar */}
        <LeadFilterBar
          searchQuery={filterQuery}
          onSearchChange={setFilterQuery}
          statusFilter="all"
          onStatusChange={() => { }}
          onAddLead={() => setIsCreateModalOpen(true)}
          onUpload={() => document.getElementById('file-upload')?.click()}
          onDownload={() => setDownloadMenuOpen(!downloadMenuOpen)}
          onRefresh={fetchLeads}
        />

        {/* Hidden File Input for Upload */}
        <input
          type="file"
          id="file-upload"
          accept=".csv,.xlsx,.xls"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              handleFileUpload(file);
            }
          }}
          className="hidden"
        />

        {/* Download Dropdown */}
        {downloadMenuOpen && (
          <div className="absolute mt-[-20px] ml-[80%] w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50">
            <div className="py-2">
              <button
                onClick={() => {
                  handleExport('csv');
                  setDownloadMenuOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CSV
              </button>
              <button
                onClick={() => {
                  handleExport('xlsx');
                  setDownloadMenuOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Excel
              </button>
              <button
                onClick={() => {
                  handleDownloadTemplate();
                  setDownloadMenuOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Template
              </button>
            </div>
          </div>
        )}




        {/* Alert Messages */}

        {showAlert && (

          <div className="fixed top-24 right-6 z-[99999] w-96 max-w-sm">

            <Alert

              variant={alertType}

              title={alertType === 'success' ? 'Success' : alertType === 'error' ? 'Error' : 'Info'}

              message={alertMessage}

              showLink={false}

            />

          </div>

        )}

        {/* Enhanced Leads Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
          <div className="px-3 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Leads Table</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and track all leads in one place</p>
          </div>

          {/* Desktop Table View */}
          <div className="hidden lg:block w-full overflow-hidden bg-white dark:bg-gray-950 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-900/30">
            <LeadTable
              leads={currentLeads}
              loading={loading}
              selectedIds={selectedIds}
              onSelectAll={handleSelectAll}
              onSelectOne={handleSelectOne}
              onEdit={handleEditLead}
              onDelete={handleDeleteLead}
              onOpenAppointments={openBookModal}
            />
          </div>

          {/* Tablet View */}
          <div className="hidden md:block lg:hidden w-full overflow-hidden bg-white dark:bg-gray-950 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-900/30">
            <LeadTable
              leads={currentLeads}
              loading={loading}
              selectedIds={selectedIds}
              onSelectAll={handleSelectAll}
              onSelectOne={handleSelectOne}
              onEdit={handleEditLead}
              onDelete={handleDeleteLead}
              onOpenAppointments={openBookModal}
            />

          </div>

          {/* Mobile Card View */}
          <div className="md:hidden w-full overflow-hidden bg-white dark:bg-gray-950 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-900/30">
            <LeadTable
              leads={currentLeads}
              loading={loading}
              selectedIds={selectedIds}
              onSelectAll={handleSelectAll}
              onSelectOne={handleSelectOne}
              onEdit={handleEditLead}
              onDelete={handleDeleteLead}
              onOpenAppointments={openBookModal}
            />
          </div>

          {/* Enhanced Pagination */}
          < div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-4 sm:p-6" >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="hidden sm:inline">Showing </span>
                  <span className="font-semibold">{(currentPage - 1) * leadsPerPage + 1}</span>
                  <span className="hidden sm:inline"> to </span>
                  <span className="sm:hidden">-</span>
                  <span className="font-semibold">
                    {Math.min(currentPage * leadsPerPage, filteredLeads.length)}
                  </span>
                  <span className="hidden sm:inline"> of </span>
                  <span className="sm:hidden">/</span>
                  <span className="font-semibold">{filteredLeads.length}</span>
                  <span className="hidden sm:inline"> results</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                    <span className="hidden sm:inline">Rows per page:</span>
                    <span className="sm:hidden">Rows:</span>
                  </label>
                  <select
                    value={leadsPerPage}
                    onChange={(e) => {
                      setLeadsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="px-2 sm:px-3 py-1 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-xs sm:text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <span className="hidden sm:inline">First</span>
                  <span className="sm:hidden">«</span>
                </button>
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">‹</span>
                </button>

                {/* Page Numbers */}
                {Array.from({ length: Math.ceil(filteredLeads.length / leadsPerPage) }, (_, i) => i + 1)
                  .filter(page => {
                    const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);
                    return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 2;
                  })
                  .map((page, index, array) => (
                    <React.Fragment key={page}>
                      {index > 0 && array[index - 1] !== page - 1 && (
                        <span className="px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${currentPage === page
                          ? 'bg-[#D4AF37] text-white shadow-lg'
                          : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  ))}

                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage >= Math.ceil(filteredLeads.length / leadsPerPage)}
                  className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <span className="hidden sm:inline">Next</span>
                  <span className="sm:hidden">›</span>
                </button>
                <button
                  onClick={() => setCurrentPage(Math.ceil(filteredLeads.length / leadsPerPage))}
                  disabled={currentPage >= Math.ceil(filteredLeads.length / leadsPerPage)}
                  className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <span className="hidden sm:inline">Last</span>
                  <span className="sm:hidden">»</span>
                </button>
              </div>
            </div>
          </div >
        </div >


        {/* Blur overlay for modal */}

        {
          isCreateModalOpen && (

            <div className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]" />

          )
        }

        {/* Modal */}

        {
          isCreateModalOpen && (

            <div

              className="fixed inset-0 z-50 flex items-start justify-center p-2 sm:p-4 pt-12 sm:pt-16 lg:pt-24 overflow-y-auto"

              onClick={() => { setIsCreateModalOpen(false); setEditingLead(null); setEditingLeadLoading(false); }}

            >

              <div

                className="relative w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-transparent rounded-2xl outline-none focus:outline-none mt-2 sm:mt-4 mb-4 sm:mb-6"

                onClick={e => e.stopPropagation()}

              >

                {/* Alert messages now handled by the main Alert component above */}

                {editingLeadLoading ? (

                  <div className="w-full bg-white dark:bg-gray-900 pt-6 sm:pt-10 pb-8 sm:pb-12 rounded-2xl flex items-center justify-center">

                    <Loader />

                  </div>

                ) : (

                  <LeadsForm

                    showAlertMessage={showAlertMessage}

                    onSuccess={() => {

                      setIsCreateModalOpen(false);

                      setEditingLead(null);

                      setEditingLeadLoading(false);

                      fetchLeads();

                    }}


                    onClose={() => { setIsCreateModalOpen(false); setEditingLead(null); setEditingLeadLoading(false); }}

                  />

                )}

              </div>

            </div>

          )
        }

        {/* Modal for last lead detail */}

        {
          modalLead && (

            <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/30">

              <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-8  max-w-md w-full relative">

                <button

                  onClick={closeModal}

                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"

                  aria-label="Close"

                >

                  &times;

                </button>

                <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Last Lead Details</h2>

                <div className="space-y-2 text-gray-700 dark:text-gray-200">

                  {modalType === 'email' && (

                    <div><b>Total Leads with this Email:</b> {modalCount}</div>

                  )}

                  {modalType === 'phone' && (

                    <div><b>Total Leads with this Phone:</b> {modalCount}</div>

                  )}

                  <div><b>Name:</b> {modalLead?.name}</div>

                  <div><b>Email:</b> {modalLead?.email}</div>

                  <div><b>Phone:</b> {modalLead?.phone}</div>

                  <div><b>Interest:</b> {(() => { try { const meta = typeof modalLead?.lead_metadata === 'string' ? JSON.parse(modalLead.lead_metadata) : modalLead?.lead_metadata; return meta?.interest || '—'; } catch { return '—'; } })()}</div>

                  <div><b>Source:</b> {modalLead?.source}</div>

                  <div><b>Lead Score:</b> {modalLead?.score ?? '—'}</div>

                  <div>

                    <b>Last Lead Date:</b> {modalLead?.created_at ? new Date(modalLead.created_at).toLocaleDateString('en-GB', {

                      day: '2-digit',

                      month: 'short',

                      year: 'numeric'

                    }) : '—'}

                  </div>

                </div>

              </div>

            </div>

          )
        }

        {/* Appointment Modal */}
        {
          showAppointmentModal && selectedLead && (
            <div className="fixed inset-0 bg-black/10 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="w-6 h-6 text-[#D4AF37]" />
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Appointments for {selectedLead.name}
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Lead ID: {getLeadId(selectedLead) || '—'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={closeAppointmentModal}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    <FaTimes className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 overflow-y-auto max-h-[60vh]">
                  {loadingAppointments ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4AF37]"></div>
                      <span className="ml-3 text-gray-600 dark:text-gray-400">Loading appointments...</span>
                    </div>
                  ) : leadAppointments.length > 0 ? (
                    <div className="space-y-4">
                      {leadAppointments.map((appointment) => (
                        <div key={appointment.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <FaCalendarAlt className="w-4 h-4 text-[#D4AF37]" />
                                <span className="font-semibold text-gray-900 dark:text-white">
                                  {new Date(appointment.date).toLocaleDateString('en-GB', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric'
                                  })}
                                </span>
                                <FaClock className="w-4 h-4 text-gray-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                  {appointment.time}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Service:</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                  {appointment.service_name}
                                </span>
                              </div>
                              {appointment.reason && (
                                <div className="flex items-start gap-2">
                                  <span className="text-sm text-gray-600 dark:text-gray-400">Reason:</span>
                                  <span className="text-sm text-gray-900 dark:text-white">
                                    {appointment.reason}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => openEditAppointmentModal(appointment)}
                                className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-[#D4AF37] dark:hover:text-[#F5E6BE] hover:bg-[#F5E6BE]/30 dark:hover:bg-[#D4AF37]/20 transition-all duration-200"
                                title="Edit appointment"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${appointment.status === 'confirmed'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                }`}>
                                {appointment.status}
                              </span>
                              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${appointment.source === 'customer'
                                ? 'bg-[#F5E6BE]/30 text-[#D4AF37] dark:bg-[#D4AF37]/20 dark:text-[#F5E6BE]'
                                : appointment.source === 'lead'
                                  ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                }`}>
                                {appointment.source}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FaCalendarAlt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        No appointments found
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        This lead doesn&apos;t have any appointments yet.
                      </p>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={closeAppointmentModal}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )
        }

        {/* Book Appointment Modal */}
        {
          showBookModal && bookingLead && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-xl max-h-[90vh] overflow-auto">
                <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Book appointment</h3>
                      <p className="text-xs text-gray-500">Lead: {bookingLead.name} • {bookingLead.email}</p>
                    </div>
                  </div>
                  <button onClick={() => setShowBookModal(false)} className="p-2 text-gray-400 hover:text-gray-600"><FaTimes className="w-5 h-5" /></button>
                </div>

                <div className="p-5 grid grid-cols-1 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm text-gray-600">Service</label>
                    <div className="w-full border rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white">
                      {bookingSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                          <span>Loading services...</span>
                        </div>
                      ) : (
                        selectedServiceName || 'Service not available'
                      )}
                    </div>

                    <label className="text-sm text-gray-600">Select date</label>
                    <input
                      readOnly
                      value={selectedDate || ''}
                      placeholder={availableDates.length > 0 ? "Click to select date" : "No dates available"}
                      onClick={() => availableDates.length > 0 && setShowDatePicker(!showDatePicker)}
                      className={`w-full border rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${availableDates.length > 0 ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
                    />
                    {showDatePicker && (
                      <div className="mt-2">
                        <VisualCalendar
                          onDateSelect={handleDatePick}
                          availableDates={availableDates}
                          selectedDate={selectedDate}
                          serviceName={selectedServiceName || services.find(s => s.id === selectedServiceId)?.name}
                          compact={true}
                        />
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-600">Available time slots</label>
                      <select
                        value={selectedSlotId}
                        onChange={(e) => setSelectedSlotId(e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="" disabled>{selectedDate ? 'Select a time slot' : 'Please select a date first'}</option>
                        {dateSlots.map(s => (
                          <option key={s.id} value={s.id}>{s.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Contact form fields */}
                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="text-sm text-gray-600">Name *</label>
                        <div className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white">
                          {bookName || selectedLead?.name || '-'}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Email *</label>
                        <div className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white">
                          {bookEmail || selectedLead?.email || '-'}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Phone *</label>
                        <div className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white">
                          {bookPhone || selectedLead?.phone || '-'}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Additional Notes</label>
                        <textarea value={bookNotes} onChange={(e) => setBookNotes(e.target.value)} rows={3} className="w-full border rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" placeholder="Any specific requirements or questions..." />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={submitLeadBooking}
                        disabled={bookingSubmitting}
                        className={`flex-1 px-4 py-3 rounded-lg text-white font-semibold disabled:opacity-50 ${bookingSubmitting ? 'bg-[#BF9B63]' : 'bg-[#D4AF37] hover:bg-[#BF9B63]'}`}
                      >
                        {bookingSubmitting ? 'Booking…' : 'Book Appointment'}
                      </button>
                      <button
                        onClick={() => setShowBookModal(false)}
                        className="px-4 py-3 rounded-lg bg-gray-200 text-gray-700 font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        }

        {/* Edit Appointment Modal */}
        {
          showEditAppointmentModal && editingAppointment && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-xl max-h-[90vh] overflow-auto">
                <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <FaCalendarAlt className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Edit appointment</h3>
                      <p className="text-xs text-gray-500">Service: {editingAppointment.service_name}</p>
                    </div>
                  </div>
                  <button onClick={() => setShowEditAppointmentModal(false)} className="p-2 text-gray-400 hover:text-gray-600"><FaTimes className="w-5 h-5" /></button>
                </div>

                <div className="p-5 grid grid-cols-1 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm text-gray-600">Service</label>
                    <div className="w-full border rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white">
                      {editingAppointment.service_name || 'N/A'}
                    </div>

                    <label className="text-sm text-gray-600">Select date</label>
                    <input
                      readOnly
                      value={editDate || ''}
                      placeholder="Click to select date"
                      onClick={() => !showCancelReason && setEditShowDatePicker(!editShowDatePicker)}
                      disabled={showCancelReason}
                      className={`w-full border rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${showCancelReason ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                    />
                    {editShowDatePicker && !showCancelReason && (
                      <div className="mt-2">
                        <VisualCalendar
                          onDateSelect={handleEditDatePick}
                          availableDates={editAvailableDates}
                          selectedDate={editDate}
                          serviceName={editingAppointment.service_name}
                          compact={true}
                        />
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    {!showCancelReason && (
                      <div>
                        <label className="text-sm text-gray-600">Available time slots</label>
                        <select
                          value={editSelectedSlotId}
                          onChange={(e) => setEditSelectedSlotId(e.target.value)}
                          className="w-full border rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          <option value="" disabled>{editDate ? 'Select a time slot' : 'Please select a date first'}</option>
                          {editDateSlots.map((s) => (
                            <option key={s.id} value={s.id}>{s.label}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {showCancelReason && (
                    <div>
                      <label className="text-sm text-gray-600">Cancellation Reason *</label>
                      <textarea
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                        rows={3}
                        className="w-full border rounded-lg px-3 py-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Please provide a reason for cancellation..."
                        required
                      />
                    </div>
                  )}

                  <div className="flex gap-2 pt-1">
                    {!showCancelReason ? (
                      <>
                        <button
                          onClick={submitUpdateAppointment}
                          disabled={!editDate || !editSelectedSlotId || editSubmitting}
                          className={`flex-1 px-4 py-3 rounded-lg text-white font-semibold disabled:opacity-50 ${editSubmitting ? 'bg-[#BF9B63]' : 'bg-[#D4AF37] hover:bg-[#BF9B63]'}`}
                        >
                          {editSubmitting ? 'Updating…' : 'Update Appointment'}
                        </button>
                        <button
                          onClick={() => { setShowCancelReason(true); setEditShowDatePicker(false); }}
                          className="px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold"
                        >
                          Cancel Appointment
                        </button>
                        <button
                          onClick={() => setShowEditAppointmentModal(false)}
                          className="px-4 py-3 rounded-lg bg-gray-200 text-gray-700 font-semibold"
                        >
                          Close
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => { setShowCancelReason(false); setCancelReason(''); }}
                          className="px-4 py-3 rounded-lg bg-gray-200 text-gray-700 font-semibold"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleCancelAppointment}
                          disabled={!cancelReason.trim() || editSubmitting}
                          className="px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold disabled:opacity-50"
                        >
                          {editSubmitting ? 'Cancelling...' : 'Confirm Cancellation'}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        }

      </div >
    </div >
  );

}
