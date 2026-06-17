# Implementation Plan: Hair Salon & Grooming Chain Chatbot Enhancement

## Objective
Tailor the existing "Glamour Luxury Salon" chatbot to support specific Grooming Chain workflows, including extensive service menus, specialized enquiry forms, and a comprehensive knowledge base.

## A. Fast-Path Actions (CTA Buttons)
We will update the chatbot's initial welcome state to display the following high-priority Call-to-Action (CTA) chips:

| CTA Label | Action Type | Handler Logic |
| :--- | :--- | :--- |
| **Book Appointment** | **Form** | Opens `showBookMeetingFormInChat` (Existing, to be enhanced) |
| **Services & Pricing** | **Faq/Menu** | Triggers "Show me services and pricing" RAG query |
| **Find Stylist** | **Faq/List** | Triggers "List available stylists" query or specific card view |
| **Offers & Packages** | **Form/Faq** | Opens `showPackageEnquiryForm` |
| **Memberships** | **Faq/Form** | Triggers "Tell me about memberships" query or opens Enquiry Form |
| **Bridal / Special** | **Form** | Opens `showBridalFormInChat` |
| **Feedback** | **Link/Form** | Link to `/feedback` or open in-chat feedback form |
| **Support** | **Live Agent** | Handover to human agent |
| **Escalation** | **Ticket** | Opens "Raise a Ticket" form |

### Implementation Steps
1.  **Modify `chatbot.bundle.js`**: Update the `addSuggestionChips` call in the `updateUI` or `render` method to reflect this new list.
2.  **Update `handleChipClick`**: Add cases for each new CTA to trigger the appropriate function.

---

## B. Forms to be Created

### 1. Appointment Booking Form (Enhancement)
*   **Current State**: Collects Name, Email, Phone, Date, Time.
*   **New Requirements**:
    *   **Service Type**: Dropdown (Haircut, Color, Spa, etc.)
    *   **Preferred Stylist**: Dropdown or Text Input.
    *   **Mobile (OTP)**: Add OTP generation/verification step (integrating with `lead/otp/send` endpoint).
*   **Action**: Update `showBookMeetingFormInChat` HTML structure and `handleBookMeetingSubmitFromChat` logic.

### 2. Package / Membership Enquiry Form (New)
*   **Fields**:
    *   Name
    *   Mobile (with OTP)
    *   Package Interested (Dropdown: Gold, Platinum, bridal, etc.)
*   **Action**: Create `showPackageEnquiryFormInChat`. Submits to a new or generic lead endpoint (e.g., `/submit-lead` with type="package_enquiry").

### 3. Bridal / Event Service Form (New)
*   **Fields**:
    *   Name
    *   Mobile (with OTP)
    *   Occasion (Wedding, Reception, Party)
    *   Event Date (Date Picker, future only)
*   **Action**: Create `showBridalFormInChat`. Submits to `/submit-lead` with type="bridal".

---

## C. Extensive Fast-Path Content (Knowledge Base)
We will expand the `faq.csv` to cover all requested categories. This ensures the "Services & Pricing", "Find Stylist", and general queries return accurate, rich responses.

### Content Categories to Add:
1.  **Hair Services** (Cuts, Styling, Coloring types)
2.  **Skin & Grooming** (Facials, Mani-Pedi)
3.  **Pricing Structure** (Tiered pricing)
4.  **Stylist Profiles** (Bios, Specializations)
5.  **Appointment Policy** (Booking rules)
6.  **Hygiene & Sanitisation** (COVID protocols, tools cleaning)
7.  **Product Brands** (L'Oreal, Kerastase, etc.)
8.  **Patch Test Policy** (Allergy tests for color)
9.  **Bridal Packages** (Details, inclusion)
10. **Membership Benefits** (Discounts, priority booking)
11. **Cancellation Policy** (24hr notice, fees)
12. **Refund Rules** (Service guarantees)
13. **Safety Guidelines**
14. **Service Duration** (Estimates)
15. **Walk-in Policy**
16. **Accessibility** (Wheelchair access, etc.)
17. **Feedback Process**
18. **Customer Conduct**
19. **Compliance Standards**
20. **Escalation & Resolution**

### Implementation Steps
1.  **Draft `faq_expansion.csv`**: Compile generic but professional content for all categories.
2.  **Merge**: Append to `backend-converiqoai-salons-project/FAQ/faq.csv`.
3.  **Validate**: Test queries against the chatbot to ensure RAG picks up the new content.

---

## Execution Priority
1.  **Phase 1**: Update CTAs in `chatbot.bundle.js` (High Visibility).
2.  **Phase 2**: Update Content in `faq.csv` (High Value/Low Effort).
3.  **Phase 3**: Implement new Forms (High Effort).
