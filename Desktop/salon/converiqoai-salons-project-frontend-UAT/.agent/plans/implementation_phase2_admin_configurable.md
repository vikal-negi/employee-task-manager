# Implementation Plan: Admin-Configurable Chatbot Features

## Overview
This plan implements admin-configurable features for the Hair Salon chatbot:
1. **Stylists** - Reuse Employee system with "Stylist" designation filter
2. **Bridal/Package Enquiries** - Submit to CRM Leads with lead_type field
3. **Chatbot Config** - New collection and admin page for CTA/welcome message customization

---

## Phase 1: Stylists Feature [COMPLETED]

### 1.1 Backend Changes [COMPLETED]
**File: `/backend-converiqoai-salons-project/backend_routes/EMP_CUS/cust_and_emp.py`**
- Added `/stylists/` endpoint successfully.

### 1.2 Chatbot Changes [COMPLETED]
**File: `/frontend-converiqoai-salons-project/public/chatbot.bundle.js`**
- Updated `fetchStylists` and `renderStylistCards`.
- Fixed API URL to use absolute path.

---

## Phase 2: Bridal/Package Enquiry Forms [COMPLETED]

### 2.1 Lead Model Update [COMPLETED]
- Verified existing `Lead` model in `mongo_models.py` is sufficient.

### 2.2 Chatbot Form Implementation [COMPLETED]
**Bridal Enquiry Form:**
- Implemented `openBridalEnquiryModal` and `showBridalEnquiryFormInChat`.
- Submits to `/api/leads/`.

**Package Enquiry Form:**
- Implemented `openOffersEnquiryModal` and `showOffersEnquiryFormInChat`.
- Submits to `/api/leads/`.

---

## Phase 3: Chatbot Config (Admin Customizable) [PARTIALLY COMPLETED]

### 3.1 New MongoDB Model [COMPLETED]
**File: `/backend-converiqoai-salons-project/mongo_models.py`**
- Added `ChatbotConfig` model.

### 3.2 Backend API [COMPLETED]
**File: `/backend-converiqoai-salons-project/backend_routes/chatbot_config.py`**
- Implemented GET/PUT/RESET endpoints.

### 3.3 Admin Page [PENDING]
**File: `/frontend-converiqoai-salons-project/src/app/(admin)/(ui-elements)/chatbot-settings/page.tsx`** (NEW)

Admin UI to:
- Edit welcome message
- Add/Remove/Reorder CTA buttons
- Edit menu sections
- Configure footer links
- Preview changes

---

## Execution Order
1. **Phase 1**: Stylists API [DONE]
2. **Phase 2**: Chatbot Forms for Bridal/Package [DONE]
3. **Phase 3.1/3.2**: Chatbot Config Backend [DONE]
4. **Phase 3.3**: Chatbot Config Admin Page [NEXT]

