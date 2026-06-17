# Dummy Data Directory

This directory contains all dummy/mock data organized by module for easy management and deletion.

## Structure

```
dummy-data/
├── landing/          # Landing page components data
│   ├── footer-data.ts
│   └── landing-data.ts
├── community/        # Community module data
│   ├── tips-data.ts
│   ├── moderation-data.ts
│   ├── feed-data.ts
│   └── forum-data.ts
├── crm/              # CRM module data
│   └── leads-data.ts
├── crm-leads/        # CRM Leads sub-modules
│   └── crm-threads-data.ts
├── crm-settings/     # CRM Settings sub-modules
│   └── customize-data.ts
├── customer/         # Customer module data
│   └── customer-data.ts
├── employee/         # Employee module data
│   └── employee-data.ts
├── procurement/      # Procurement module data
│   ├── vendors-data.ts
│   ├── purchase-orders-data.ts
│   ├── maintenance-data.ts
│   ├── ratings-data.ts
│   └── refill-data.ts
├── inbox/           # Inbox module data
│   └── inbox-data.ts
├── dashboard/       # Dashboard module data
│   ├── dashboard-data.ts
│   └── forms-data.ts  # Dashboard forms (Leads, Jobs, Tickets) dummy data
├── helpdesk/        # Helpdesk module data
│   ├── helpdesk-data.ts
│   ├── create-ticket-data.ts
│   ├── customer-ticket-data.ts
│   ├── employee-ticket-data.ts
│   ├── dashboard-data.ts
│   └── settings-data.ts
├── ess/             # ESS (Employee Self-Service) module data
│   ├── ess-data.ts
│   ├── attendance-data.ts
│   ├── analytics-data.ts
│   └── approval-flows-data.ts
├── appointment/     # Appointment module data
│   ├── appointment-data.ts
│   └── chat-data.ts
├── survey-feedback/ # Survey/Feedback module data
│   ├── survey-data.ts
│   ├── dashboard-data.ts
│   └── responses-data.ts
├── jobs/            # Jobs module data
│   └── jobs-data.ts
├── job-listings/    # Job Listings sub-modules
│   └── job-form-data.ts
├── applicants-dashboard/ # Applicants Dashboard module
│   └── applicants-data.ts
├── whatsapp-integration/ # WhatsApp Integration sub-modules
│   └── feedback-data.ts
├── telegram-integration/ # Telegram Integration sub-modules
│   └── feedback-data.ts
├── hr-dashboard/    # HR Dashboard module
│   └── hr-dashboard-data.ts
├── hr/              # HR module
│   └── hr-data.ts
├── manager/         # Manager module
│   └── manager-data.ts
├── contacts/        # Contacts module
│   └── contacts-data.ts
├── admin-approval-center/ # Admin Approval Center module
│   └── approval-data.ts
└── tables/          # Table components data
    └── basic-table-data.ts
```

## Usage

Import dummy data from this directory in your components:

```typescript
// Community module
import { sampleTips } from '@/dummy-data/community/tips-data';
import { footerLinks } from '@/dummy-data/landing/footer-data';

// Dashboard module
import { sampleDashboardMetrics } from '@/dummy-data/dashboard/dashboard-data';
import { sampleInterestOptions } from '@/dummy-data/dashboard/forms-data';

// Helpdesk module
import { sampleTickets } from '@/dummy-data/helpdesk/helpdesk-data';
import { sampleCustomerTickets } from '@/dummy-data/helpdesk/customer-ticket-data';
import { sampleHelpdeskDashboardMetrics } from '@/dummy-data/helpdesk/dashboard-data';

// ESS module
import { sampleAttendanceRecords } from '@/dummy-data/ess/attendance-data';
import { sampleAttendanceAnalytics } from '@/dummy-data/ess/analytics-data';

// Appointment module
import { sampleChatSessions } from '@/dummy-data/appointment/chat-data';

// CRM module
import { sampleCRMThreads } from '@/dummy-data/crm-leads/crm-threads-data';
import { samplePipelineStages } from '@/dummy-data/crm-settings/customize-data';

// Procurement module
import { sampleMaintenanceRecords } from '@/dummy-data/procurement/maintenance-data';
import { sampleVendorRatings } from '@/dummy-data/procurement/ratings-data';
import { sampleRefillRequests } from '@/dummy-data/procurement/refill-data';

// Survey module
import { sampleSurveyMetrics } from '@/dummy-data/survey-feedback/dashboard-data';
import { sampleSurveyResponses } from '@/dummy-data/survey-feedback/responses-data';

// Job Listings
import { sampleJobFormFields } from '@/dummy-data/job-listings/job-form-data';

// Applicants Dashboard
import { sampleApplicants } from '@/dummy-data/applicants-dashboard/applicants-data';

// WhatsApp Integration
import { sampleWhatsAppFeedback } from '@/dummy-data/whatsapp-integration/feedback-data';

// Telegram Integration
import { sampleTelegramFeedback } from '@/dummy-data/telegram-integration/feedback-data';

// HR modules
import { sampleHRMetrics } from '@/dummy-data/hr-dashboard/hr-dashboard-data';
import { sampleHREmployees } from '@/dummy-data/hr/hr-data';
import { sampleManagerEmployees } from '@/dummy-data/manager/manager-data';

// Contacts
import { sampleContacts } from '@/dummy-data/contacts/contacts-data';

// Admin Approval Center
import { sampleApprovalRequests, getSampleApprovalsByModule, getCriticalApprovals } from '@/dummy-data/admin-approval-center/approval-data';
```

## Deleting Dummy Data

To remove all dummy data:
1. Delete the entire `dummy-data/` directory
2. Update components to use real data sources or API calls
3. Remove imports from `@/dummy-data/*` in affected files

## Note

All files in this directory are marked with comments indicating they can be easily deleted when no longer needed.

