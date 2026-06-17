# GLOBAL MANDATORY BOOKING RULES (Hair Cutting & Grooming Salon Chains)

## 1. CORE SYSTEM RULES (NON-NEGOTIABLE)
- **Calendly is Compulsory**:
  - Calendly is the single **scheduling engine** and **system of record**.
  - All salon appointments must be created, modified, or cancelled **only via Calendly**.
  - **No parallel calendars**, no manual slot creation.
- **Converiqo BOT Role (Web + WhatsApp)**:
  - Acts as:
    - Customer UX layer
    - Identity verification layer
    - Workflow orchestration layer
  - **Converiqo NEVER creates or owns availability**.
  - **Calendly availability is authoritative**.
- **Zero Past-Date Bookings (Hard Lock)**:
  - No booking, reschedule, or modification is allowed for any **past date or past time**.
  - **Enforced at**:
    - BOT UI
    - Backend validation
    - Calendly availability sync
  - Rule is **locked** and cannot be overridden by any tenant or staff.

## 2. SALON APPOINTMENT BOOKING FLOW
### A. ENTRY POINT
- Customer initiates booking via:
  - Salon website BOT widget (RAG-powered)
  - WhatsApp BOT
  - QR code in salon → WhatsApp deep link
- **CTA Examples**: "Book Haircut", "Book Grooming Session", "Schedule Beard Trim", "Book Salon Appointment"

### B. INTENT CONFIRMATION
- BOT captures:
  - `booking_type = salon_appointment`
  - `tenant_id` (brand + branch)
  - `channel` (web / WhatsApp / QR)

### C. SERVICE SELECTION (SALON-SPECIFIC)
- BOT displays **only services mapped to Calendly event types**, such as:
  - Men’s Haircut – 30 min
  - Women’s Haircut – 45 min
  - Beard Trim – 15 min
  - Haircut + Beard – 45 min
  - Hair Spa / Grooming Package – 60 min
- **Rules**:
  - Every service = one Calendly event type.
  - Duration and buffer time **inherited from Calendly**.
  - **No unmapped service can be selected**.

### D. DATE & TIME SELECTION (CALENDLY-DRIVEN)
- BOT fetches **real-time Calendly availability**.
- Timezone auto-detected (**tenant timezone enforced**).
- **Hard Rules**:
  - **Only future dates shown**.
  - **Only future time slots shown**.
  - Staff buffers, breaks, and working hours enforced by Calendly.
- **Hard Stop**:
  - If selected date/time < current system time → **booking blocked instantly**.

### E. CUSTOMER DETAILS CAPTURE
- BOT collects:
  - Full Name
  - Mobile Number (**mandatory**)
  - Email ID (**mandatory**)
- **Returning customers**: Auto-filled from CRM.

### F. IDENTITY VERIFICATION (MANDATORY)
- OTP verification triggered via:
  - WhatsApp or SMS (default)
  - Email (if tenant configured)
- **Rules**:
  - OTP required **before** appointment confirmation.
  - Limited retry attempts.
  - OTP expiry enforced.
  - **No OTP → no booking**.

### G. BOOKING SUMMARY
- BOT displays:
  - Selected service
  - Salon branch location
  - Date & time (**future only**)
  - Stylist (if applicable)
  - Cancellation / reschedule policy (short)
- Customer confirms.

### H. BOOKING CONFIRMATION (CALENDLY WRITE)
- **System actions**:
  - Appointment created in Calendly.
  - Calendly Event ID stored in Converiqo.
  - CRM customer profile updated/created.
  - Audit log recorded.
- **Customer receives**:
  - Calendly confirmation
  - WhatsApp BOT confirmation
  - Email confirmation
  - Calendar invite (from Calendly)

## 3. RESCHEDULING FLOW (SALON APPOINTMENTS)
### A. ENTRY POINT
- Customer selects: "Reschedule Appointment"
- BOT asks for:
  - Booking ID **OR**
  - Mobile / Email used during booking

### B. RE-VERIFICATION (MANDATORY)
- OTP sent to registered contact.
- **No OTP → no access**.

### C. BOOKING RETRIEVAL
- BOT fetches:
  - Existing Calendly appointment
- **Rules**:
  - **Only future appointments are editable**.
  - **Past appointments**:
    - Visible as history via "My Bookings"
    - **Not reschedulable**.

### D. NEW SLOT SELECTION
- BOT pulls **fresh Calendly availability**.
- **Rules**:
  - New slot must be **future date & time**.
  - Reschedule cutoff enforced (e.g., not within X hours).
  - Same service type only.

### E. CONFIRMATION & COMPLETION
- **System actions**:
  - Calendly event updated.
  - CRM updated.
  - Audit log captured.
- **Customer receives**:
  - Updated Calendly confirmation
  - WhatsApp / email notification

## 4. CANCELLATION FLOW
### A. ENTRY POINT
- Customer selects: "Cancel Appointment"
- BOT requests:
  - Booking ID
  - Registered Mobile / Email

### B. OTP VERIFICATION (MANDATORY)
- **No OTP → no cancellation access**.

### C. BOOKING REVIEW
- BOT shows:
  - Appointment details
  - Salon cancellation policy
- **Rules**:
  - **Past appointments → view only**.
  - **Only future appointments can be cancelled**.

### D. CANCELLATION EXECUTION
- **System actions**:
  - Calendly event cancelled.
  - Slot released automatically.
  - CRM updated.
  - Refund workflow triggered (if applicable).
  - Audit log stored.
- **Customer receives**:
  - Calendly cancellation notice
  - WhatsApp / email confirmation

## 5. RAG-BASED WEBSITE & WIDGET BEHAVIOR
- BOT uses RAG to answer:
  - Service FAQs
  - Pricing
  - Grooming advice
  - Salon policies
- **RAG never generates or alters appointment availability**.
- All booking actions **always validate against Calendly**.

## 6. CROSS-CHANNEL ENFORCEMENTS
- **Calendly = single source of truth**.
- **No manual slot creation** in BOT or admin.
- **Past-date protection enforced at**:
  - UI
  - Backend
  - Calendly sync
- **OTP mandatory for**:
  - Booking
  - Reschedule
  - Cancellation

## 7. REQUIRED TENANT CONFIGURATION (LOCKED)
- `calendly_api_key`
- `calendly_event_type_mapping` (per salon service)
- `tenant_timezone`
- `enable_otp_verification = true`
- `allow_past_booking = false` (locked)
- `allow_past_reschedule = false` (locked)

## 8. WHY THIS DESIGN IS NON-NEGOTIABLE (SALON CONTEXT)
- Prevents fake or backdated salon appointments.
- Eliminates staff disputes over missed slots.
- Protects against revenue leakage.
- Ensures clean audit trails across branches.
- Scales reliably across multi-city salon chains.
- Aligns with enterprise-grade operational compliance.
