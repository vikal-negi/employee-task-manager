# Calendly Booking Integration - Implementation Plan

## Status: ✅ PHASE 1-4 COMPLETE

### Completed:
- [x] **Phase 1: Backend Calendly API** (`backend_routes/calendly.py`)
  - Calendly API client with event types, availability, booking endpoints
  - CalendlyBooking MongoDB model for storing bookings
  - OTPRecord MongoDB model with TTL expiry
- [x] **Phase 2: OTP System**
  - Send OTP endpoint (`/api/v1/calendly/otp/send`)
  - Verify OTP endpoint (`/api/v1/calendly/otp/verify`)
  - Development mode shows OTP in response
- [x] **Phase 3: UI Past Date Blocking**
  - Date input has `min` attribute set to today
  - Form submission validates datetime is in future
  - Phone number is now REQUIRED for OTP
- [x] **Phase 4: Reschedule & Cancellation**
  - `showMyBookings()` - View user bookings by phone
  - `initiateReschedule()` - OTP + new slot selection
  - `initiateCancel()` - OTP + confirmation
  - Full UI flows with styled forms

### Pending (Optional Enhancements):
- [ ] Actual Calendly API key configuration
- [ ] Real SMS/Email OTP sending (Twilio/AWS SNS)
- [ ] Fetch availability slots from Calendly API

### 2. No Past Bookings Allowed
Booking, rescheduling, or modification cannot be created for any past date or past time.
Enforced at:
- BOT UI level (date picker blocks past dates)
- Backend validation (reject past timestamps)
- Calendly availability sync (only future slots)

### 3. Single Source of Truth
- Calendly availability = authoritative
- Converiqo mirrors and validates, but never overrides Calendly

---

## A. BOOKING FLOW

### Step 1: Entry Point
User initiates via:
- Website BOT widget
- WhatsApp BOT
- QR → WhatsApp deep link

CTA: "Book Appointment"

### Step 2: Intent Confirmation
BOT captures:
- `booking_type` (appointment / meeting / table)
- `tenant_id`
- `channel`

### Step 3: Service Selection
- Services mapped to Calendly event types
- Duration shown
- Only services with valid Calendly mapping are selectable

### Step 4: Date & Time Slot Selection (Calendly-Driven)
- BOT fetches real-time availability from Calendly API
- Only future dates/times shown
- Timezone auto-detected
- Buffer rules inherited from Calendly
- **HARD STOP**: If selected datetime < current datetime → block immediately

### Step 5: Contact Details Capture
- Full Name (required)
- Mobile Number (required)
- Email ID (required)
- Auto-fill if returning user

### Step 6: Identity Verification (Mandatory)
- OTP verification via SMS/WhatsApp or Email
- Limited retries
- Expiry enforced
- **No OTP = No Booking**

### Step 7: Booking Summary
Display:
- Service / Event type
- Date & Time (future only)
- Location / Meeting link
- Cancellation & reschedule policy

### Step 8: Booking Confirmation
System actions:
- Create booking in Calendly via API
- Store Calendly event ID in Converiqo
- Create CRM entry
- Capture audit log

User receives:
- Calendly confirmation
- WhatsApp/BOT confirmation
- Email confirmation
- Calendar invite (from Calendly)

---

## B. RESCHEDULING FLOW

### Step 1: Entry Point
- User selects "Reschedule Booking"
- BOT requests Booking ID or Mobile/Email

### Step 2: Re-Verification
- OTP sent to registered contact
- No OTP → No access

### Step 3: Booking Retrieval
- Fetch existing Calendly event
- Only show FUTURE bookings
- Past bookings: View only, not editable

### Step 4: New Slot Selection
- Pull fresh Calendly availability
- New slot must be future date/time
- Same event type only

### Step 5: Confirmation
Show:
- Old slot
- New slot
- Reschedule fee/rules

### Step 6: Completion
- Update Calendly event
- Update CRM
- Send updated confirmations

---

## C. CANCELLATION FLOW

### Step 1: Entry Point
- User selects "Cancel Booking"
- BOT requests Booking ID or Mobile/Email

### Step 2: Re-Verification
- OTP required

### Step 3: Booking Review
- Show booking details
- Show cancellation policy
- Only future bookings can be cancelled

### Step 4: Cancellation Confirmation
- Ask for confirmation
- Capture cancellation reason (optional)

### Step 5: Execution
- Cancel Calendly event
- Release slot
- Update CRM
- Trigger refund workflow (if applicable)
- Store audit log

---

## D. REQUIRED BACKEND CONFIGURATION

```python
# Required Tenant Configuration
calendly_api_key = "..."                    # Required
calendly_event_type_mapping = {}           # Service → Calendly Event Type
tenant_timezone = "Asia/Kolkata"           # Required
enable_otp_verification = True             # Locked
allow_past_booking = False                 # Locked
allow_past_reschedule = False              # Locked
```

---

## E. IMPLEMENTATION PHASES

### Phase 1: Backend Calendly Integration
- [ ] Create `backend_routes/calendly.py`
- [ ] Implement Calendly API client
- [ ] Event types fetching
- [ ] Availability fetching
- [ ] Booking creation
- [ ] Booking update/cancel
- [ ] Store tenant Calendly config

### Phase 2: OTP Verification System
- [ ] Create OTP generation endpoint
- [ ] Create OTP verification endpoint
- [ ] SMS integration (Twilio/AWS SNS)
- [ ] Email OTP integration
- [ ] Rate limiting

### Phase 3: Chatbot Booking Form Update
- [ ] Fetch services from Calendly event types
- [ ] Fetch available slots from Calendly
- [ ] Block past dates in UI
- [ ] Add OTP verification step
- [ ] Booking summary screen
- [ ] Confirmation with Calendly event ID

### Phase 4: Rescheduling & Cancellation
- [ ] Reschedule form with OTP
- [ ] Cancellation form with OTP
- [ ] Update Calendly via API

### Phase 5: CRM & Audit
- [ ] Link bookings to leads
- [ ] Audit log for all booking actions
- [ ] Confirmation notifications

---

## F. API ENDPOINTS TO CREATE

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/calendly/event-types` | GET | List available event types |
| `/calendly/availability` | GET | Get available slots for date range |
| `/calendly/book` | POST | Create booking in Calendly |
| `/calendly/reschedule` | PUT | Reschedule existing booking |
| `/calendly/cancel` | DELETE | Cancel booking |
| `/otp/send` | POST | Send OTP to phone/email |
| `/otp/verify` | POST | Verify OTP |
| `/bookings/user` | GET | Get user's bookings (by phone/email) |

---

## G. CALENDLY API REFERENCE

Base URL: `https://api.calendly.com`

Key Endpoints:
- `GET /event_types` - List event types
- `GET /event_type_available_times` - Get availability
- `POST /scheduled_events` - Create event (via scheduling link)
- `GET /scheduled_events/{uuid}` - Get event details
- `POST /scheduled_events/{uuid}/cancel` - Cancel event

Authentication: Bearer token (Personal Access Token or OAuth)

---

## H. PRIORITY ORDER

1. **HIGH**: Past date blocking (UI + Backend) - Quick win
2. **HIGH**: Calendly API integration setup
3. **HIGH**: OTP verification system
4. **MEDIUM**: Full booking flow with Calendly
5. **MEDIUM**: Reschedule/Cancel flows
6. **LOW**: WhatsApp integration
