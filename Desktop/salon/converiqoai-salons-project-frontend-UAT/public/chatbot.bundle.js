/**
 * GlamourSalon Chat Widget v3.2.0 - With Enhanced Voice Intelligence
 * Connects to /api/v1/chat/message endpoint
 * Includes Gemini Live API voice capabilities with function calling
 * Usage: <script src="path/to/chatbot-new.bundle.js"></script>
 */

(function () {
    'use strict';

    // Prevent multiple initializations--------
    if (window.GlamourSalonWidgetNew) {
        return;
    }

    // Configuration options
    const DEFAULT_CONFIG = {
        position: 'bottom-right',
        theme: 'default',
        userName: 'Glamour Luxury Salon',
        userStatus: 'Online',
        autoOpen: false,
        minimizable: true,
        title: 'Salon Assistant',
        subtitle: 'How can I help you today?',
        welcomeMessage: 'Hi, I am Sara, Glamour Luxury Salon\'s virtual assistant. \n How can I help you today?',
        apiEndpoint: {
            baseUrl: 'https://py-stgsalons.converiqo.ai',
            chatMessage: '/api/v1/chatbot/message',
            queryEndpoint: '/api/v1/chatbot/message',
            chatMessageCandidates: [
                '/api/v1/chatbot/message',
                '/api/chatbot/message',
                '/api/v1/conversation',
                '/conversation'
            ],
            analyzeUserType: '/api/v1/analyze-user-type'
        },
        // Guest user defaults
        guestEmail: 'guest@glamoursalon.com',
        guestName: 'Guest User',
        context: 'general',
        department: 'salon',
        useAiAgent: true,
        // Voice features - enabled with Gemini API
        enableVoice: true, // Set to true to enable voice features
        geminiApiKey: 'AIzaSyAioZd_X2wsaWMY9LqjIlDc8mWtrKIPfBI', // Demo default key for voice UAT

        // Ported from Chatbot.tsx intelligence
        keywords: {
            employee: ['salary', 'hr', 'manager', 'employee', 'payroll', 'leave', 'attendance', 'shift', 'promotion', 'boss', 'work id', 'staff', 'it', 'department', 'office', 'colleague', 'supervisor', 'director', 'executive', 'admin', 'administration'],
            customer: ['order', 'support', 'refund', 'product', 'customer', 'buy', 'purchase', 'complaint', 'invoice', 'delivery', 'tracking', 'project', 'client', 'account', 'billing', 'payment', 'subscription', 'renewal', 'upgrade', 'downgrade'],

            customerHelpdesk: [
                'customer helpdesk', 'customer support', 'client helpdesk', 'client support', 'customer service', 'client service', 'customer assistance', 'client assistance', 'customer help', 'client help', 'customer care', 'client care',
                'customer ticket', 'client ticket', 'support ticket', 'service ticket', 'customer issue', 'client issue', 'support issue', 'service issue', 'customer problem', 'client problem', 'support problem', 'service problem',
                'customer complaint', 'client complaint', 'support complaint', 'service complaint', 'customer inquiry', 'client inquiry', 'support inquiry', 'service inquiry', 'customer request', 'client request', 'support request',
                'service request', 'customer feedback', 'client feedback', 'support feedback', 'service feedback', 'customer portal', 'client portal', 'support portal', 'service portal', 'customer dashboard', 'client dashboard',
                'support dashboard', 'service dashboard', 'customer account', 'client account', 'support account', 'service account', 'customer login', 'client login', 'support login', 'service login', 'customer access', 'client access',
                'support access', 'service access', 'customer care', 'client care', 'support care', 'service care', 'customer service desk', 'client service desk', 'support service desk', 'service desk', 'salon support', 'guest support'
            ],
            employeeHelpdesk: [
                'employee helpdesk', 'employee support', 'staff helpdesk', 'staff support', 'employee service', 'staff service', 'employee assistance', 'staff assistance', 'employee help', 'staff help', 'employee care', 'staff care',
                'employee ticket', 'staff ticket', 'hr ticket', 'it ticket', 'employee issue', 'staff issue', 'hr issue', 'it issue', 'employee problem', 'staff problem', 'hr problem', 'it problem',
                'employee complaint', 'staff complaint', 'hr complaint', 'it complaint', 'employee inquiry', 'staff inquiry', 'hr inquiry', 'it inquiry', 'employee request', 'staff request', 'hr request', 'it request',
                'employee feedback', 'staff feedback', 'hr feedback', 'it feedback', 'employee portal', 'staff portal', 'hr portal', 'it portal', 'employee dashboard', 'staff dashboard', 'hr dashboard', 'it dashboard',
                'employee account', 'staff account', 'hr account', 'it account', 'employee login', 'staff login', 'hr login', 'it login', 'employee access', 'staff access', 'hr access', 'it access',
                'employee care', 'staff care', 'hr care', 'it care', 'employee service desk', 'staff service desk', 'hr service desk', 'it service desk', 'helpdesk', 'desk', 'support'
            ],
            leadForm: [
                'contact', 'get in touch', 'request info', 'request information', 'interested', 'want to know more', 'demo', 'enquire', 'enquiry', 'quote', 'pricing', 'price', 'hire', 'consult', 'consultation', 'partner', 'collaborate', 'work with', 'business', 'proposal', 'estimate', 'talk to sales', 'sales', 'assistance',
                'support', 'project', 'website', 'app', 'mobile', 'web', 'design', 'marketing', 'digital', 'solution', 'outsource', 'freelance', 'agency', 'company', 'team', 'expert', 'professional', 'consultant', 'developer', 'designer', 'marketer',
                'cost', 'budget', 'investment', 'package', 'plan', 'strategy', 'implementation', 'deployment', 'launch', 'maintenance', 'upgrade', 'improve', 'optimize', 'enhance', 'modernize', 'transform', 'innovate', 'automate', 'human', 'speak', 'integrate', 'customize', 'tailor', 'bespoke', 'enterprise', 'startup', 'small business',
                'intern', 'internship', 'trainee', 'training', 'apprentice', 'apprenticeship', 'entry level', 'entry-level', 'junior', 'fresher', 'graduate', 'student', 'learning', 'mentorship', 'mentor', 'coaching', 'coach',
            ],
            greeting: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings', 'pleasure to meet you', 'nice to meet you', 'good to see you', 'greetings and salutations'],
            humanRequest: ['i want to speak to a human', 'i want to speak to a live agent', 'can you connect me to an agent'],
            brandMentions: ['Glamour Salon', 'Glamour Luxury Salon'],
            abusive: [
                'abuse', 'asshole', 'bitch', 'bullshit', 'crap', 'damn', 'fuck', 'hell', 'piss', 'shit', 'slut', 'whore',
            ],
        },
        policies: {
            abuse: {
                attempt_1: "We prioritize a respectful environment. Use of offensive language is against our policy. Please maintain professional communication.",
                attempt_2: "Please be advised that further misuse of the chat will require a security challenge.",
                attempt_3: "Access suspended for 10 minutes due to policy violation.",
                attempt_4: "I'm sorry, I'm still struggling to understand. Would you like to speak with a human agent or try one of the options below?"
            }
        },
        // Architecture Aliases for Router Compatibility
        initRouterAliases: function (instance) {
            instance.showMembershipPlansInChat = instance.showMembershipsEnquiryFormInChat;
            instance.showOffersPackagesInChat = instance.showOffersPackagesCatalogInChat;
            instance.showBridalFormInChat = instance.showBridalEnquiryFormInChat;
        }
    };

    // Calendly API Manager
    class CalendlyManager {
        constructor(baseUrl) {
            this.baseUrl = baseUrl;
        }

        async checkStatus() {
            try {
                const response = await fetch(`${this.baseUrl}/api/v1/calendly/status`);
                return await response.json();
            } catch (e) {
                console.error('Failed to check Calendly status:', e);
                return { success: false };
            }
        }

        async getEventTypes(tenantId = 'default') {
            try {
                const response = await fetch(`${this.baseUrl}/api/v1/tenant-config/${tenantId}/event-types`);
                return await response.json();
            } catch (e) {
                console.error('Failed to fetch event types:', e);
                return { event_types: [] };
            }
        }

        async getAvailability(eventTypeUri, startDate, endDate) {
            try {
                const params = new URLSearchParams({
                    event_type_uri: eventTypeUri,
                    start_date: startDate
                });
                const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
                if (timezone) params.append('timezone', timezone);
                if (endDate) params.append('end_date', endDate);

                const response = await fetch(`${this.baseUrl}/api/v1/calendly/availability?${params}`);
                return await response.json();
            } catch (e) {
                console.error('Failed to fetch availability:', e);
                return { availability: {} };
            }
        }

        async sendOtp(identifier, purpose = 'booking', identifierType = 'phone') {
            try {
                const normalizedIdentifier = identifierType === 'email'
                    ? String(identifier || '').trim().toLowerCase()
                    : String(identifier || '').trim().replace(/[^\d+]/g, '');
                const response = await fetch(`${this.baseUrl}/api/v1/calendly/otp/send`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        identifier: normalizedIdentifier,
                        identifier_type: identifierType,
                        purpose: purpose,
                        session_id: window.mobiloliteWidgetNew?.conversationId || null
                    })
                });
                return await response.json();
            } catch (e) {
                console.error('Failed to send OTP:', e);
                return { success: false, message: 'Network error' };
            }
        }

        async verifyOtp(identifier, otp, purpose = 'booking', identifierType = 'phone') {
            try {
                const normalizedIdentifier = identifierType === 'email'
                    ? String(identifier || '').trim().toLowerCase()
                    : String(identifier || '').trim().replace(/[^\d+]/g, '');
                const response = await fetch(`${this.baseUrl}/api/v1/calendly/otp/verify`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        identifier: normalizedIdentifier,
                        identifier_type: identifierType,
                        otp: otp,
                        purpose: purpose,
                        session_id: window.mobiloliteWidgetNew?.conversationId || null
                    })
                });
                const data = await response.json();
                if (!response.ok) {
                    return { success: false, message: data.detail || data.message || 'OTP verification failed' };
                }
                return data;
            } catch (e) {
                console.error('Failed to verify OTP:', e);
                return { success: false, message: 'Network error' };
            }
        }

        async createBooking(bookingData, otpToken) {
            try {
                const response = await fetch(`${this.baseUrl}/api/v1/calendly/book`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        ...bookingData,
                        otp_token: otpToken,
                        session_id: bookingData.session_id || window.mobiloliteWidgetNew?.conversationId || null
                    })
                });
                const data = await response.json();
                if (!response.ok) {
                    return { success: false, message: data.detail || data.message || 'Booking failed' };
                }
                return data;
            } catch (e) {
                console.error('Failed to create booking:', e);
                return { success: false, message: 'Network error' };
            }
        }

        async getUserBookings(phone, email) {
            try {
                const params = new URLSearchParams();
                if (phone) params.append('phone', phone);
                if (email) params.append('email', email);

                const response = await fetch(`${this.baseUrl}/api/v1/calendly/bookings/user?${params}`);
                return await response.json();
            } catch (e) {
                return { success: false, upcoming: [], past: [] };
            }
        }

        async cancelBooking(bookingId, reason, otpToken) {
            try {
                const response = await fetch(`${this.baseUrl}/api/v1/calendly/cancel`, {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        booking_id: bookingId,
                        reason: reason,
                        otp_token: otpToken
                    })
                });
                return await response.json();
            } catch (e) {
                return { success: false, message: 'Network error' };
            }
        }

        async rescheduleBooking(bookingId, newStartTime, otpToken) {
            try {
                const response = await fetch(`${this.baseUrl}/api/v1/calendly/reschedule`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        booking_id: bookingId,
                        new_start_time: newStartTime,
                        otp_token: otpToken
                    })
                });
                return await response.json();
            } catch (e) {
                return { success: false, message: 'Network error' };
            }
        }
    }

    // Translations for multilingual support
    const TRANSLATIONS = {
        en: {
            welcomeMessage: "Hi, I am Sara, Glamour Luxury Salon's virtual assistant.\nHow can I help you today?",
            placeholder: "Type your message...",
            bookMeeting: "Book Appointment",
            descBookMeeting: "Schedule your visit",
            ourServices: "Our Services",
            careerOpportunities: "Join Our Team",
            talkToHuman: "Talk to Human",
            poweredBy: "Powered By",
            privacyPolicy: "Privacy & Policy",
            connecting: "Connecting...",
            online: "We're online!",
            offline: "We're offline",
            send: "Send",
            minimize: "Minimize",
            close: "Close",
            inactivityMessage: "Just checking — are you still there? Tap <strong>Contact Front Desk</strong> to talk to our team, or <strong>Have more questions?</strong> to continue chatting.",
            contactSales: "Contact Front Desk",
            haveMoreQuestions: "Have more questions?",
            aiMlSolutions: "Hair Services",
            webMobile: "Skin & Facial",
            blockchain: "Nail Care",
            cloudDevOps: "Spa & Wellness",
            cybersecurity: "Bridal Makeup",
            iotSolutions: "Groom Packages",
            arVr: "Memberships",
            gameDev: "Offers & Packages",
            talkToAgent: "Talk to Stylist",
            contactUs: "Contact Us",
            descAiMl: "Cuts, styling and hair care",
            descWebMobile: "Facials and skin treatments",
            descBlockchain: "Manicure and pedicure",
            descCloud: "Relaxation and body care",
            descCybersecurity: "Bridal and event makeup",
            descIoT: "Men's grooming essentials",
            descArVr: "Loyalty and subscription plans",
            descGame: "Seasonal offers and bundles",
            careers: "Careers",
            descCareers: "Join our team",

            loc_bookMeetingTitle: "Book Appointment",
            step1Label: "Step 1 • Service Type",
            serviceTypeLabel: "Service Type",
            selectServiceOption: "Select a service...",
            step2Label: "Step 2 • Preferred Stylist",
            optionalTextStr: "(optional)",
            preferredStylistLabel: "Preferred Stylist",
            noPreferenceOption: "No Preference",
            step3Label: "Step 3 • Date & Time",
            preferredDateLabel: "Preferred Date",
            preferredTimeLabel: "Preferred Time",
            selectDateFirstOption: "Select date first...",
            futureDateNote: "Preferred date & time (future only)",
            step4Label: "Step 4 • Your Details",
            mobileLabel: "Mobile",
            otpVerifyNote: "(OTP Verification)",
            privacyNote: "We'll only use your number to confirm your booking.",
            notesLabel: "Notes / Special Requests",
            notesPlaceholder: "Share preferences, allergies, or access info",
            submitApptButton: "Book Appointment",
            loc_formNameLabel: "Name",
            loc_formNamePlaceholder: "Enter your full name",
            loc_formEmailLabel: "Email",
            loc_formEmailPlaceholder: "your.email@example.com",
            loc_formPhoneLabel: "Phone Number",
            formPhonePlaceholder: "(555) 000-0000",
            formPhoneOtpLabel: "Phone (for OTP)",
            bridalEnquiryTitle: "Bridal Enquiry",
            bridalEnquiryDesc: "Tell us about your special day",
            formOccasionLabel: "Occasion",
            formEventDateLabel: "Event Date (future only)",
            formServiceTypeLabel: "Type of Service",
            selectOccasionPlaceholder: "Select occasion...",
            submitBridalEnquiry: "Submit Bridal Enquiry",
            offersTitle: "Offers & Packages",
            offersDesc: "Claim our latest deals",
            formPackageLabel: "Package Interested",
            submitOfferEnquiry: "Submit Enquiry",
            membershipTitle: "💎 VIP Membership Club",
            membershipDesc: "Choose the plan that fits your lifestyle",
            formMobileOtpLabel: "Mobile (OTP)",
            membershipInterestedTitle: "Interested? Fill your details below:",
            submitMembershipInterest: "Submit Membership Interest",
            formMessageLabel: "Additional Message",
            formMessagePlaceholder: "Your message...",
            formScheduleButton: "Book Appointment",
            formSubmitting: "Submitting...",
            formSubmitted: "✓ Submitted",
            optionalText: "(Optional)",
            connect: "Connect",
            technologyServices: "Salon Services",
            quickActions: "Quick Actions",

            customerPortal: "Customer Portal",
            aboutUs: "About Us",
            caseStudies: "Case Studies",
            jobApplicationTitle: "Job Application",
            formJobPositionLabel: "Job Position",
            formJobPositionPlaceholder: "e.g., Python Developer",
            formResumeLabel: "Resume",
            formResumePlaceholder: "Choose file (PDF, DOC, DOCX)",
            formCoverLetterLabel: "Cover Letter",
            formCoverLetterPlaceholder: "Tell us why you're interested...",
            formSubmitApplicationButton: "Submit Application",
            formSubmittingApplication: "Submitting...",
            formApplicationSubmitted: "✓ Application Submitted",
            jobDetails: "Details",
            jobApply: "Apply",
            jobUntitledPosition: "Untitled Position",
            jobLocationNotSpecified: "Location not specified",
            jobNoDescription: "No description available",
            showJobOpenings: "Show me job openings",
            jobDetailsRequest: "Tell me more details about the {jobTitle} position",
            // MOST IMPORTANT CTA BUTTONS
            bookAppointment: "Book Appointment",
            servicesPricing: "Services & Pricing",
            findStylist: "Find Stylist",
            offersPackages: "Offers & Packages",
            memberships: "Memberships",
            bridalSpecial: "Bridal / Special Services",
            feedback: "Feedback",
            support: "Support",
            customerSupport: "Customer Support",
            talkToFrontDesk: "Talk to Front Desk",
            escalation: "Escalation",
            fieldRequired: "This field is required",
            invalidEmail: "Please enter a valid email address",
            invalidPhone: "Please enter a valid phone number",
            verifyPhoneTitle: "Verify Your Phone",
            verifyPhoneDesc: "We sent a 6-digit OTP to {identifier}",
            enterOtp: "Enter verification code",
            verifyButton: "Verify",
            resendOtp: "Resend Code",
            pastDateAlert: "Past dates are not allowed. Please select a future date.",
            selectServiceFirst: "Select a service type first",
            loadingSlots: "Loading available slots...",
            noSlotsAvailable: "No slots available for this date",
            errorGeneric: "Sorry, I encountered an error. Please try again.",
            errorNetwork: "Network error. Please check your connection.",
            gibberishPhase1: "I'm having trouble understanding that. Could you rephrase?",
            gibberishPhase2: "I'm still having trouble understanding. Could you please clarify?",
            gibberishPhase3: "I'm struggling to follow. Let's try starting over or contact support.",
            formSubmitSuccess: "Message Sent!",
            formSubmitSuccessDetail: "We will contact you shortly.",
            formFieldsRequired: "Please fill in all required fields",
            formSubmitFailed: "Failed to send message. Please try again.",
            helpdeskExited: "No problem! I've cancelled the support ticket. How else can I help you?",
            abuseWarning1: "We prioritize a respectful environment. Use of offensive language is against our policy.",
            abuseWarning2: "Please keep the conversation respectful. Your input has been temporarily paused.",
            abuseWarning3: "Inappropriate language detected multiple times. Input is disabled for 2 minutes.",
            thankYouResponse: "You're welcome! Is there anything else I can help you with? 😊",
            clarifyRequest: "Could you tell me a bit more? For example, what topic or service are you asking about?",

            // New Category & UI Keys
            hairServicesTitle: "💇 Hair Services",
            hairServicesSubtitle: "Premium hair care by expert stylists",
            skinServicesTitle: "✨ Skin & Facial Services",
            skinServicesSubtitle: "Glow with expert skin treatments",
            nailServicesTitle: "💅 Nail Services",
            nailServicesSubtitle: "Perfect nails, every time",

            securityCheck: "Security Check",
            solvePuzzle: "Please solve this puzzle to unlock the chat",
            captchaPlaceholder: "Result",
            verify: "Verify",
            accessSuspended: "Access Suspended",
            violationDesc: "Due to repeated policy violations, your access has been temporarily suspended.",
            tryAgainIn: "Try again in ",
            minutes: " minutes",
            blocked: "Blocked",
            accessSuspendedPolicy: "Access suspended for 10 minutes due to policy violation.",

            escalationMessage: "We take your concerns seriously. Connecting you to a senior manager for immediate attention.",
            imInterested: "I'm Interested",
            sending: "Sending...",
            submissionSuccess: "Enquiry Submitted Successfully!",
            weWillBeInTouch: "We'll be in touch soon.",

            // Offer Titles (Fallbacks)
            offerBridalTitle: "Bridal Glow Package",
            offerBridalDesc: "Complete bridal makeup, hair trial, mehendi styling & event-day look.",
            offerHairTitle: "Luxe Hair Revival",
            offerHairDesc: "Hair spa, deep repair mask, scalp treatment, trim & blow dry.",
            offerGoldTitle: "Gold Membership",
            offerGoldDesc: "15% off all services, priority booking & monthly styling credit.",
            offerFamilyTitle: "Family Beauty Bundle",
            offerFamilyDesc: "4 services for family: haircuts, facials, spa & more."
        },
    };

    const DYNAMIC_FETCH_CACHE = {
        services: null,
        servicesPromise: null,
        leadOptions: null,
        leadOptionsPromise: null,
    };

    function normalizeServiceList(payload) {
        if (!payload) return [];
        if (Array.isArray(payload)) return payload;
        if (Array.isArray(payload.data)) return payload.data;
        if (Array.isArray(payload.items)) return payload.items;
        return [];
    }

    async function loadServiceCatalog(baseUrl) {
        if (DYNAMIC_FETCH_CACHE.services) return DYNAMIC_FETCH_CACHE.services;
        if (DYNAMIC_FETCH_CACHE.servicesPromise) return DYNAMIC_FETCH_CACHE.servicesPromise;
        const promise = (async () => {
            try {
                const response = await fetch(`${baseUrl}/api/v1/services/?status=active&limit=100`);
                if (!response.ok) return [];
                const data = await response.json().catch(() => null);
                const services = normalizeServiceList(data);
                DYNAMIC_FETCH_CACHE.services = services;
                return services;
            } catch (error) {
                console.warn('Service catalog fetch failed:', error);
                return [];
            } finally {
                DYNAMIC_FETCH_CACHE.servicesPromise = null;
            }
        })();
        DYNAMIC_FETCH_CACHE.servicesPromise = promise;
        return promise;
    }

    function normalizeLeadOptionsList(payload) {
        if (!payload) return [];
        const candidates = Array.isArray(payload)
            ? payload
            : Array.isArray(payload.data)
                ? payload.data
                : Array.isArray(payload.options)
                    ? payload.options
                    : [];
        return candidates;
    }

    async function loadLeadDropdowns(baseUrl) {
        if (DYNAMIC_FETCH_CACHE.leadOptions) return DYNAMIC_FETCH_CACHE.leadOptions;
        if (DYNAMIC_FETCH_CACHE.leadOptionsPromise) return DYNAMIC_FETCH_CACHE.leadOptionsPromise;
        const promise = (async () => {
            try {
                const response = await fetch(`${baseUrl}/api/v1/leads/options`);
                if (!response.ok) return { interest: [], source: [] };
                const data = await response.json().catch(() => null);
                const options = normalizeLeadOptionsList(data);
                const buckets = { interest: [], source: [] };
                options.forEach((opt) => {
                    const id = Number(opt.optionid || opt.option_id || opt.optionId || opt.optionId || 0);
                    const label = opt.list_label || opt.listLabel || opt.value || opt.display;
                    if (!label) return;
                    if (id === 1) buckets.interest.push(label);
                    if (id === 2) buckets.source.push(label);
                });
                DYNAMIC_FETCH_CACHE.leadOptions = buckets;
                return buckets;
            } catch (error) {
                console.warn('Lead dropdown fetch failed:', error);
                return { interest: [], source: [] };
            } finally {
                DYNAMIC_FETCH_CACHE.leadOptionsPromise = null;
            }
        })();
        DYNAMIC_FETCH_CACHE.leadOptionsPromise = promise;
        return promise;
    }


    // Generate CSS
    function generateCSS() {
        return `
        /* CSS Reset for Widget Isolation */
        .mobilolite-new-widget,
        .mobilolite-new-widget * {
            box-sizing: border-box !important;
        }
        
        .mobilolite-new-widget button, 
        .mobilolite-new-widget input,
        .mobilolite-new-widget textarea,
        .mobilolite-new-widget select {
            font-family: inherit !important;
        }

        /* CSS Variables */
        /* CSS Variables */
        :root {
            --primary-gradient: linear-gradient(135deg, #d4af37 0%, #b78f2e 100%) !important;
            --primary-color: #d4af37 !important;
            --shadow-xl: 0 20px 60px rgba(0, 0, 0, 0.15) !important;
            --shadow-2xl: 0 30px 80px rgba(0, 0, 0, 0.2) !important;
            --radius-full: 9999px !important;
            --radius-2xl: 24px !important;
            --space-2xl: 24px !important;
            --space-3xl: 32px !important;
            --transition-spring: 0.6s cubic-bezier(0.19, 1, 0.22, 1) !important;
        }

        .mobilolite-new-widget {
            font-family: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            width: 430px !important;
            height: 700px !important;
            max-width: 95vw !important;
            max-height: 90vh !important;
            background: rgba(255, 255, 255, 0.75) !important;
            backdrop-filter: blur(20px) !important;
            -webkit-backdrop-filter: blur(20px) !important;
            border: 1px solid rgba(255, 255, 255, 0.3) !important;
            border-radius: 28px !important;
            overflow: hidden !important;
            box-shadow: var(--shadow-2xl), 0 0 0 1px rgba(255, 255, 255, 0.2) inset !important;
            display: flex !important;
            flex-direction: column !important;
            position: fixed !important;
            bottom: 52px !important;
            right: 0 !important;
            z-index: 999999 !important;
            transition: all var(--transition-spring) !important;
        }

        @media (max-width: 480px) {
            .mobilolite-new-widget {
                width: 100% !important;
                height: 100% !important;
                max-width: 100% !important;
                max-height: 100% !important;
                bottom: 0 !important;
                right: 0 !important;
                border-radius: 0 !important;
            }
            .mobilolite-new-header {
                border-radius: 0 !important;
            }
            .mobilolite-new-input-area {
                border-radius: 0 !important;
            }
        }

        @media (max-height: 720px) {
            .mobilolite-new-widget {
                height: 85vh !important;
                max-height: 550px !important;
                bottom: 10px !important;
            }
        }

        .mobilolite-new-widget.position-left {
            right: auto !important;
            left: var(--space-2xl) !important;
        }

        .mobilolite-new-widget.fullscreen {
            width: 100vw !important;
            height: 100vh !important;
            max-width: none !important; /* Override base max-width */
            max-height: none !important; /* Override base max-height */
            bottom: 0 !important;
            right: 0 !important;
            left: 0 !important;
            top: 0 !important;
            border-radius: 0 !important;
            z-index: 9999999 !important;
            border: none !important;
        }

        .mobilolite-new-widget.fullscreen .mobilolite-new-header {
            border-radius: 0 !important;
        }

        .mobilolite-new-widget.fullscreen .mobilolite-new-input-area {
            border-radius: 0 !important;
        }


        .mobilolite-new-widget.minimized {
            width: auto !important;
            height: auto !important;
            background: transparent !important;
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            border-radius: 0 !important;
            overflow: visible !important;
        }

        .mobilolite-new-widget.minimized:hover {
            transform: none !important;
            box-shadow: none !important;
        }

        .mobilolite-new-widget.minimized .mobilolite-new-header {
            display: none !important;
        }

        .mobilolite-new-widget.minimized .mobilolite-new-chat-area,
        .mobilolite-new-widget.minimized .mobilolite-new-input-area,
        .mobilolite-new-widget.minimized .mobilolite-new-quick-actions,
        .mobilolite-new-widget.minimized .mobilolite-new-user-details,
        .mobilolite-new-widget.minimized .mobilolite-new-header-icons {
            display: none !important;
        }

        .mobilolite-new-widget.minimized .mobilolite-new-user-info,
        .mobilolite-new-widget.minimized .mobilolite-new-avatar {
            display: none !important;
        }

        /* Hide the previous pill launcher content */
        .mobilolite-launcher-content {
            display: none !important;
        }

        .mobilolite-new-header {
            background: linear-gradient(135deg, #fcf2e0 0%, #f9e6c5 100%) !important;
            padding: 20px 24px 40px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            border-radius: 28px 28px 0 0 !important;
            position: relative !important;
            /* overflow: hidden; Removed to allow dropdown to show */
        }

        .mobilolite-new-header::after {
            content: "" !important;
            position: absolute !important;
            bottom: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 20px !important;
            background-color: #ffffff !important;
            border-top-left-radius: 50% 100% !important;
            border-top-right-radius: 50% 100% !important;
        }

        .mobilolite-new-user-info {
            display: flex !important;
            align-items: center !important;
            gap: 16px !important;
            flex: 1 !important;
        }

        .mobilolite-new-avatar {
            width: 56px !important;
            height: 56px !important;
            background: transparent !important;
            border: none !important;
            border-radius: var(--radius-full) !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            color: #ffffff !important;
            font-size: 18px !important;
            font-weight: 700 !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12) !important;
        }

        .mobilolite-new-user-details h3 {
            margin: 0 !important;
            color: #2d2d2d !important;
            font-size: 16px !important;
            font-weight: 700 !important;
        }

        .mobilolite-new-header-title {
            color: #111827 !important;
            margin: 0 !important;
            font-size: 20px !important;
            font-weight: 500 !important;
            display: flex !important;
            align-items: center !important;
            gap: 6px !important;
        }

        .mobilolite-new-user-details p {
            margin: 0 !important;
            color: #525252 !important;
            font-size: 11px !important;
            font-weight: 500 !important;
            display: flex !important;
            align-items: center !important;
            gap: 6px !important;
        }

        .mobilolite-new-status-dot {
            width: 8px !important;
            height: 8px !important;
            background: #22c55e !important;
            border-radius: 50% !important;
            display: inline-block !important;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.2); }
        }

        .mobilolite-new-header-subtitle {
            font-size: 13px !important;
            color: #4b5563 !important;
            margin: 4px 0 0 0 !important;
            align-items: center !important;
            gap: 6px !important;
            margin-top: 2px !important;
        }

        .mobilolite-connection-status {
            font-size: 12px !important;
            color: rgba(255, 255, 255, 0.8) !important;
            display: flex !important;
            align-items: center !important;
            gap: 6px !important;
            margin-top: 2px !important;
        }

        .mobilolite-connection-status.connecting {
            color: rgba(255, 255, 255, 0.6) !important;
        }

        .mobilolite-connection-status.online {
            color: #22c55e !important;
        }

        .mobilolite-connection-dot {
            width: 6px !important;
            height: 6px !important;
            border-radius: 50% !important;
            background: currentColor !important;
        }

        .mobilolite-connection-status.connecting .mobilolite-connection-dot {
            animation: pulse 1.5s ease-in-out infinite !important;
        }

        .mobilolite-new-header-icons {
            display: flex !important;
            gap: 8px !important;
            align-items: center !important;
        }

        .mobilolite-new-icon {
            width: 32px !important;
            height: 32px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            color: #2d2d2d !important;
            cursor: pointer !important;
            opacity: 0.9 !important;
            transition: all 0.2s !important;
            border-radius: 8px !important;
            background: rgba(0, 0, 0, 0.05) !important;
            border: 1px solid rgba(0, 0, 0, 0.1) !important;
        }

        .mobilolite-new-icon:hover {
            opacity: 1 !important;
            background: rgba(255, 255, 255, 0.3) !important;
            transform: translateY(-2px) !important;
        }

        .mobilolite-new-chat-area {
            flex: 1 !important;
            background: #ffffff !important;
            padding: 16px !important;
            overflow-y: auto !important;
            overflow-x: hidden; /* Prevent horizontal overflow */
            display: flex !important;
            flex-direction: column !important;
            gap: 16px !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        .mobilolite-new-message {
            display: flex !important;
            gap: 12px !important;
            align-items: flex-start !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        .mobilolite-new-message.user {
            flex-direction: row-reverse !important;
            text-align: right !important;
        }

        .mobilolite-new-message-avatar {
            width: 32px !important;
            height: 32px !important;
            background: var(--primary-gradient) !important;
            border: none !important;
            border-radius: var(--radius-full) !important;
            margin-top: 4px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            flex-shrink: 0 !important;
            border: 2px solid #d1d5db !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12) !important;
            color: #ffffff !important;
            font-size: 12px !important;
            font-weight: 700 !important;
        }

        .mobilolite-new-message.user .mobilolite-new-message-avatar {
            background: var(--primary-gradient) !important;
        }

        .mobilolite-new-message-content {
            flex: 1 !important;
            min-width: 0 !important; /* Critical: prevents flex children from overflowing */
            max-width: calc(100% - 44px) !important; /* 32px avatar + 12px gap */
            overflow: visible !important; /* Allow form to overflow if needed */
            box-sizing: border-box !important;
        }

        /* Special handling for form messages in window mode */
        .mobilolite-new-message-content:has(form),
        .mobilolite-new-message-content:has(#book-meeting-chat-form) {
            max-width: 100% !important;
            overflow: visible !important;
        }

        .mobilolite-new-message-bubble:has(form),
        .mobilolite-new-message-bubble:has(#book-meeting-chat-form) {
            max-width: 100% !important;
            width: 100% !important;
            display: block !important;
            margin-left: 0 !important;
            padding: 0 !important;
        }

        /* Extend forms in fullscreen mode */
        .mobilolite-new-widget.fullscreen .mobilolite-new-message-content {
            max-width: 100% !important;
        }
        
        .mobilolite-new-widget.fullscreen .mobilolite-new-message-bubble:has(form),
        .mobilolite-new-widget.fullscreen .mobilolite-new-message-bubble:has(#book-meeting-chat-form),
        .mobilolite-new-widget.fullscreen .mobilolite-new-message-bubble:has(#contact-us-chat-form),
        .mobilolite-new-widget.fullscreen .mobilolite-new-message-bubble:has(#job-application-chat-form) {
            max-width: 90% !important;
            width: auto !important;
        }
        
        /* Force form width in fullscreen using attribute selector as well */
        .mobilolite-new-widget.fullscreen [data-form-type] .mobilolite-new-message-bubble {
            max-width: 90% !important;
        }

        /* Ensure form container fits in window mode */
        #book-meeting-chat-form {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        #book-meeting-chat-form input,
        #book-meeting-chat-form textarea {
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        .mobilolite-new-message-bubble {
            background: #ffffff !important;
            color: #111827 !important;
            padding: 8px 12px 8px 12px !important;
            border-radius: 0 12px 12px 12px !important;
            font-size: 14.2px !important;
            font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
            line-height: 19px !important;
            word-wrap: break-word !important;
            display: inline-block !important;
            max-width: 92% !important;
            text-align: left !important;
            border: none !important;
            box-shadow: 0 1px 0.5px rgba(0,0,0,0.13) !important;
            position: relative !important;
            margin-left: 8px !important;
        }

        .mobilolite-new-message-bubble::before {
            content: "" !important;
            position: absolute !important;
            top: 0 !important;
            left: -8px !important;
            width: 0 !important;
            height: 0 !important;
            border: 8px solid transparent !important;
            border-top-color: #ffffff !important;
            border-right: 0 !important;
            margin-top: 0 !important;
        }

        .mobilolite-new-message.user .mobilolite-new-message-bubble {
            background: var(--primary-gradient) !important;
            color: #ffffff !important;
            border-radius: 12px 0 12px 12px !important;
            margin-left: 0 !important;
            margin-right: 8px !important;
        }

        .mobilolite-new-message.user .mobilolite-new-message-bubble::before {
            content: "" !important;
            position: absolute !important;
            top: 0 !important;
            left: auto !important; /* Reset left positioning */
            right: -8px !important;
            width: 0 !important;
            height: 0 !important;
            border: 8px solid transparent !important;
            border-top-color: #d4af37 !important; /* Gold */
            border-left: 0 !important;
        }

        .mobilolite-new-message-bubble a {
            color: #d4af37 !important;
            text-decoration: underline !important;
            font-weight: 500 !important;
        }

        .mobilolite-new-message-bubble a:hover {
            color: #937125 !important;
            text-decoration: underline !important;
        }

        .mobilolite-new-message.user .mobilolite-new-message-bubble a {
            color: #ffffff !important;
            text-decoration: underline !important;
        }

        .mobilolite-new-message-bubble b,
        .mobilolite-new-message-bubble strong {
            font-weight: 700 !important;
            color: inherit !important;
            font-family: inherit !important;
        }

        /* Markdown styles for message bubbles */
        .mobilolite-new-message-bubble p {
            margin: 2px 0 !important;
            padding: 0 !important;
        }

        .mobilolite-new-message-bubble ul,
        .mobilolite-new-message-bubble ol {
            margin: 0 0 8px 0 !important;
            padding: 0 0 0 24px !important;
            list-style-position: outside !important;
            list-style-image: none !important;
            background: none !important;
            box-sizing: border-box !important;
            text-indent: 0 !important;
        }

        .mobilolite-new-message-bubble ul {
            list-style-type: disc !important;
        }

        .mobilolite-new-message-bubble ol {
            list-style-type: decimal !important;
        }

        .mobilolite-new-message-bubble li {
            margin: 4px 0 0 0 !important;
            padding: 0 !important;
            display: list-item !important;
            line-height: 1.6 !important;
            font-size: 13px !important;
            font-family: inherit !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            background: none !important;
            border: none !important;
            box-sizing: border-box !important;
            text-align: left !important;
            color: inherit !important;
        }

        /* Hide list markers when li is empty or has only whitespace */
        .mobilolite-new-message-bubble li:empty,
        .mobilolite-new-message-bubble li:blank {
            list-style-type: none !important;
            display: none !important;
        }

        /* Hide markers on list items with no visible text content */
        .mobilolite-new-message-bubble ul li:not(:has(*)):empty::before,
        .mobilolite-new-message-bubble ol li:not(:has(*)):empty::before {
            content: none !important;
        }

        .mobilolite-new-message-bubble li::marker {
            unicode-bidi: isolate !important;
            font-variant-numeric: tabular-nums !important;
            text-transform: none !important;
            color: inherit !important;
            font-weight: normal !important;
        }

        .mobilolite-new-message-bubble pre {
            background: #1e293b !important;
            color: #e2e8f0 !important;
            padding: 12px !important;
            border-radius: 8px !important;
            overflow-x: auto !important;
            margin: 8px 0 !important;
        }

        .mobilolite-new-message-bubble code {
            font-family: 'Courier New', Courier, monospace !important;
            font-size: 0.9em !important;
        }

        .mobilolite-new-message-bubble pre code {
            background: transparent !important;
            padding: 0 !important;
            border-radius: 0 !important;
        }

        .mobilolite-new-message-bubble h3,
        .mobilolite-new-message-bubble h4,
        .mobilolite-new-message-bubble h5,
        .mobilolite-new-message-bubble h6 {
            margin: 12px 0 8px 0 !important;
            font-weight: 700 !important;
            font-size: inherit !important;
            color: #1e293b !important;
            line-height: 1.3 !important;
        }


        .mobilolite-new-message.user .mobilolite-new-message-bubble h3,
        .mobilolite-new-message.user .mobilolite-new-message-bubble h4,
        .mobilolite-new-message.user .mobilolite-new-message-bubble h5,
        .mobilolite-new-message.user .mobilolite-new-message-bubble h6 {
            color: #ffffff !important;
        }

        .mobilolite-new-message-bubble blockquote {
            border-left: 3px solid #cbd5e1 !important;
            padding-left: 12px !important;
            margin: 8px 0 !important;
            color: #64748b !important;
            font-style: italic !important;
        }

        .mobilolite-new-message-bubble hr {
            border: none !important;
            border-top: 1px solid #e2e8f0 !important;
            margin: 12px 0 !important;
        }

        /* Protection for dynamic content like job cards */
        .mobilolite-new-message-bubble p {
            margin: 0 !important;
            padding: 0 !important;
            line-height: inherit !important;
            font-size: inherit !important;
            color: inherit !important;
        }

        .mobilolite-new-message-bubble div {
            box-sizing: border-box !important;
            line-height: inherit !important;
        }

        .mobilolite-new-message-bubble span {
            line-height: inherit !important;
            font-size: inherit !important;
            color: inherit !important;
        }

        .mobilolite-new-message-bubble button {
            box-sizing: border-box !important;
            font-family: inherit !important;
            cursor: pointer !important;
            padding: 8px 16px !important;
            font-size: 14px !important;
            font-weight: 500 !important;
            line-height: 1.4 !important;
            border-radius: 8px !important;
            border: 1px solid transparent !important;
            margin: 0 !important;
            min-height: auto !important;
            max-height: none !important;
            width: auto !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 6px !important;
            text-decoration: none !important;
            text-transform: none !important;
            letter-spacing: normal !important;
            white-space: nowrap !important;
            vertical-align: middle !important;
        }

        .mobilolite-new-message-bubble svg {
            display: inline-block !important;
            vertical-align: middle !important;
        }

        /* Option buttons styling */
        .mobilolite-new-options {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 8px !important;
            margin-top: 12px !important;
            padding: 0 12px !important;
            list-style: none !important;
        }

        .mobilolite-new-option-btn {
            background: linear-gradient(135deg, #b78f2e 0%, #e2a543 100%) !important;
            border: none !important;
            border-radius: 10px !important;
            padding: 12px 20px !important;
            font-size: 14px !important;
            color: #ffffff !important;
            cursor: pointer !important;
            transition: all 0.3s !important;
            display: inline-flex !important;
            align-items: center !important;
            gap: 8px !important;
            font-weight: 600 !important;
            line-height: 1.2 !important;
            text-decoration: none !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            min-height: auto !important;
            max-height: none !important;
            width: 100% !important;
            max-width: 100% !important;
            vertical-align: baseline !important;
            justify-content: center !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            letter-spacing: normal !important;
            text-transform: none !important;
            white-space: nowrap !important;
            box-shadow: 0 4px 12px rgba(212, 175, 55, 0.25) !important;
        }

        .mobilolite-new-option-btn:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(212, 175, 55, 0.35) !important;
            filter: brightness(1.1) !important;
        }

        .mobilolite-new-option-btn:active {
            transform: translateY(0) !important;
        }

        /* Style for message bubbles containing buttons */
        .mobilolite-new-message-bubble:has(.mobilolite-new-options),
        .mobilolite-new-message-bubble:has(.backend-option-btn),
        .mobilolite-new-message-bubble:has(.post-form-action-btn) {
            background: linear-gradient(135deg, #fdf8ec 0%, #fcf2e0 100%) !important;
            border: 1px solid #f9e6c5 !important;
            box-shadow: 0 2px 8px rgba(0, 82, 204, 0.1) !important;
            width: 100% !important;
        }

        .mobilolite-new-message-bubble:has(.mobilolite-new-options)::before,
        .mobilolite-new-message-bubble:has(.backend-option-btn)::before,
        .mobilolite-new-message-bubble:has(.post-form-action-btn)::before {
            border-top-color: #fdf8ec !important;
            width: 100% !important;
        }


        .mobilolite-new-message-meta {
            display: flex !important;
            align-items: center !important;
            justify-content: flex-end !important;
            gap: 4px !important;
            margin-top: 2px !important;
            float: right !important;
            padding-left: 8px !important;
            position: relative !important;
            top: 4px !important;
        }

        .mobilolite-new-message-time,
        .mobilolite-new-message-bubble .mobilolite-new-message-time {
            font-size: 9px !important;
            color: #667781 !important;
            white-space: nowrap !important;
        }

        .mobilolite-new-message.user .mobilolite-new-message-time {
            color: rgba(255, 255, 255, 0.85) !important;
        }

        /* Clearfix */
        .mobilolite-new-message-bubble::after {
            content: "" !important;
            clear: both !important;
            display: table !important;
        }

        .mobilolite-new-input-area {
            padding: 16px !important;
            background: #ffffff !important;
            border-top: 1px solid #e5e7eb !important;
            border-radius: 0 0 28px 28px !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
        }

        .mobilolite-new-input-wrapper {
            width: 100% !important;
            display: flex !important;
            gap: 12px !important;
            align-items: center !important;
            background: #f8fafc !important;
            border: 1px solid #e5e7eb !important; /* Reverted to light border */
            border-radius: 24px !important;
            padding: 6px 12px !important;
            transition: all 0.2s !important;
            background-image: none !important; /* Removed gradient */
            background-origin: initial !important;
            background-clip: initial !important;
        }

        .mobilolite-new-input-wrapper:focus-within {
            border-color: #d4af37 !important;
            box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.2) !important; /* Adjusted shadow color */
        }

        .mobilolite-new-input {
            flex: 1 !important;
            border: none !important;
            background: transparent !important;
            padding: 8px !important;
            font-size: 16px !important;
            outline: none !important;
            color: #000000 !important;
        }

        .mobilolite-new-input::placeholder {
            color: #9ca3af !important; /* Reverted to light mode placeholder color */
        }

        .mobilolite-new-send-btn {
            width: 40px !important;
            height: 40px !important;
            background: var(--primary-gradient) !important;
            border: none !important;
            border-radius: var(--radius-full) !important;
            color: #ffffff !important;
            cursor: pointer !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.2s !important;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3) !important;
        }

        .mobilolite-new-send-btn:hover {
            transform: scale(1.1) !important;
            box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4) !important;
        }

        .mobilolite-new-send-btn:disabled {
            opacity: 0.5 !important;
            cursor: not-allowed !important;
            transform: scale(1) !important;
        }

        .mobilolite-new-typing {
            display: flex !important;
            gap: 4px !important;
            padding: 12px !important;
        }

        .mobilolite-new-typing span {
            display: block !important;
            width: 8px !important;
            height: 8px !important;
            background: #d4af37 !important;
            border-radius: 50% !important;
            animation: typing 1.4s infinite !important;
        }

        .mobilolite-new-typing span:nth-child(2) {
            animation-delay: 0.2s !important;
        }

        .mobilolite-new-typing span:nth-child(3) {
            animation-delay: 0.4s !important;
        }

        @keyframes typing {
            0%, 60%, 100% { transform: translateY(0); }
            30% { transform: translateY(-10px); }
        }

        .mobilolite-new-thinking-text {
            display: inline-block !important;
            animation: thinkingFade 1.5s ease-in-out infinite !important;
        }

        @keyframes thinkingFade {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }

        .mobilolite-new-powered-by {
            text-align: center !important;
            font-size: 11px !important;
            color: #94a3b8 !important;
            margin-top: 8px !important;
            font-weight: 500 !important;
            line-height: 1.4 !important;
        }

        .mobilolite-new-powered-by a {
            color: #b78f2e !important;
            text-decoration: none !important;
            font-weight: 600 !important;
        }

        .mobilolite-new-powered-by a:hover {
            text-decoration: underline !important;
            color: #b78f2e !important;
        }

        .mobilolite-new-powered-by strong {
            color: #94a3b8 !important;
            font-weight: 500 !important;
        }

        .mobilolite-new-char-counter {
            font-size: 11px !important;
            color: #94a3b8 !important;
            margin-top: 4px !important;
            text-align: right !important;
            transition: color 0.2s !important;
        }

        .mobilolite-new-char-counter.warning {
            color: #f59e0b !important;
        }

        .mobilolite-new-char-counter.error {
            color: #ef4444 !important;
            font-weight: 600 !important;
        }

        .mobilolite-new-validation-message {
            font-size: 12px !important;
            color: #ef4444 !important;
            margin-top: 4px !important;
            display: none !important;
            animation: shake 0.3s !important;
        }

        .mobilolite-new-validation-message.show {
            display: block !important;
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }

        .mobilolite-new-input-wrapper.error {
            border-color: #ef4444 !important;
        }

        /* Language Selector Styles */
        .mobilolite-language-selector {
            width: 36px !important;
            height: 36px !important;
            border-radius: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            background: rgba(255, 255, 255, 0.1) !important;
            position: relative !important;
        }

        .mobilolite-language-selector:hover {
            background: rgba(255, 255, 255, 0.2) !important;
            transform: scale(1.05) !important;
        }

        .mobilolite-language-selector svg {
            width: 20px !important;
            height: 20px !important;
            color: #ffffff !important;
        }

        .mobilolite-language-menu {
            position: absolute !important;
            top: 60px !important;
            right: 80px !important;
            background: #ffffff !important;
            border-radius: 12px !important;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15) !important;
            padding: 8px !important;
            min-width: 180px !important;
            display: none !important;
            z-index: 10000 !important;
            animation: slideDown 0.2s ease-out !important;
            max-height: 300px !important;
            overflow-y: auto !important;
        }

        .mobilolite-language-menu.show {
            display: block !important;
        }

        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .language-option {
            padding: 10px 12px !important;
            cursor: pointer !important;
            border-radius: 8px !important;
            transition: all 0.2s !important;
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
            font-size: 14px !important;
            color: #1e293b !important;
        }

        .language-option:hover {
            background: #f1f5f9 !important;
        }

        .language-option.active {
            background: #fcf2e0 !important;
            color: #0369a1 !important;
            font-weight: 600 !important;
        }

        .language-option .flag {
            font-size: 18px !important;
        }

        /* Suggestion Chips */
        .mobilolite-suggestion-chips {
            display: flex !important;
            flex-direction: column !important; /* Stack vertically like screenshot */
            gap: 8px !important;
            margin-top: 12px !important;
            flex-wrap: nowrap !important;
            padding: 0 4px !important;
            width: 100% !important;
            box-sizing: border-box !important;
            list-style: none !important;
        }

        .mobilolite-suggestion-chip {
            background: linear-gradient(135deg, #d4af37 0%, #b78f2e 100%) !important; /* Gold Gradient */
            border: none !important;
            border-radius: 20px !important;
            padding: 12px 20px !important;
            font-size: 14px !important;
            color: #ffffff !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
            font-weight: 600 !important;
            line-height: 1.2 !important;
            text-decoration: none !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            min-height: auto !important;
            max-height: none !important;
            width: 100% !important; /* Full width */
            max-width: 100% !important;
            vertical-align: baseline !important;
            justify-content: center !important; /* Center content */
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            letter-spacing: normal !important;
            text-transform: none !important;
            white-space: nowrap !important;
            box-shadow: 0 4px 10px rgba(212, 175, 55, 0.2) !important;
        }

        @keyframes chipFadeIn {
            to {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        }

        .mobilolite-suggestion-chip:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 15px rgba(212, 175, 55, 0.3) !important;
            filter: brightness(1.1) !important;
        }

        .mobilolite-suggestion-chip:active {
            transform: translateY(0) !important;
        }

        .mobilolite-suggestion-chip svg {
            width: 14px !important;
            height: 14px !important;
            flex-shrink: 0 !important;
            stroke: #ffffff !important;
        }

        .mobilolite-new-widget.fullscreen .mobilolite-suggestion-chip {
            width: calc(25% - 8px) !important; /* 4 per row in fullscreen */
        }

        /* Feedback Buttons */
        .mobilolite-feedback-actions {
            display: flex !important;
            gap: 8px !important;
            margin-top: 8px !important;
            justify-content: flex-end !important;
            padding-right: 4px !important;
        }

        .mobilolite-feedback-btn {
            background: transparent !important;
            border: none !important;
            cursor: pointer !important;
            padding: 4px !important;
            border-radius: 4px !important;
            color: #94a3b8 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.2s !important;
            width: 20px !important;
            height: 20px !important;
        }

        .mobilolite-new-widget.fullscreen .mobilolite-feedback-btn {
            width: 24px !important;
            height: 24px !important;
        }

        .mobilolite-feedback-btn:hover {
            background: #f1f5f9 !important;
            color: #64748b !important;
        }

        .mobilolite-feedback-btn.active {
            color: #d4af37 !important;
            background: #eff6ff !important;
        }

        .mobilolite-feedback-btn.speaker.speaking {
            color: #2563eb !important;
            animation: pulse-speaker 1.5s infinite !important;
        }

        @keyframes pulse-speaker {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
        }

        .mobilolite-feedback-btn svg {
            width: 13px !important;
            height: 13px !important;
            stroke-width: 2 !important;
        }

        .mobilolite-new-widget.fullscreen .mobilolite-feedback-btn svg {
            width: 16px !important;
            height: 16px !important;
        }

        .mobilolite-leave-duration-error {
            font-size: 12px !important;
            color: #ef4444 !important;
            margin-top: 4px !important;
            display: none !important;
            font-weight: 500 !important;
        }

        .mobilolite-leave-duration-error.show {
            display: block !important;
        }

        .mobilolite-new-get-started {
            display: none !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            height: 100% !important;
            padding: 24px !important;
            text-align: center !important;
            background: #ffffff !important;
            border-radius: 28px !important;
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            z-index: 10 !important;
        }

        .mobilolite-new-widget.not-started:not(.minimized) .mobilolite-new-get-started {
            display: flex !important;
        }

        .mobilolite-new-widget.not-started:not(.minimized) .mobilolite-new-header,
        .mobilolite-new-widget.not-started:not(.minimized) .mobilolite-new-chat-area,
        .mobilolite-new-widget.not-started:not(.minimized) .mobilolite-new-input-area {
            display: none !important;
        }

        .mobilolite-new-gs-avatar {
            width: 140px !important;
            height: 140px !important;
            border-radius: 50% !important;
            margin-bottom: 24px !important;
            object-fit: cover !important;
            /* box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1); */
        }

        .mobilolite-new-gs-title {
            font-size: 24px !important;
            font-weight: 700 !important;
            color: #1e293b !important;
            margin-bottom: 8px !important;
        }

        .mobilolite-new-gs-subtitle {
            font-size: 16px !important;
            color: #64748b !important;
            margin-bottom: 32px !important;
            line-height: 1.5 !important;
        }

        .mobilolite-new-gs-btn {
            background: var(--primary-gradient) !important;
            color: #ffffff !important;
            border: none !important;
            padding: 14px 32px !important;
            border-radius: 24px !important;
            font-size: 16px !important;
            font-weight: 600 !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3) !important;
            width: 100% !important;
            max-width: 240px !important;
        }

        .mobilolite-new-gs-btn:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 16px rgba(0, 123, 255, 0.4) !important;
        }

        .mobilolite-new-gs-close {
            position: absolute !important;
            top: 16px !important;
            right: 16px !important;
            width: 32px !important;
            height: 32px !important;
            border-radius: 50% !important;
            background: #f1f5f9 !important;
            border: none !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            cursor: pointer !important;
            color: #64748b !important;
            transition: all 0.2s !important;
        }

        .mobilolite-new-gs-close:hover {
            background: #e2e8f0 !important;
            color: #1e293b !important;
            transform: rotate(90deg) !important;
        }

        .mobilolite-new-dropdown {
            position: absolute !important;
            top: 60px !important;
            right: 24px !important;
            background: #ffffff !important;
            border-radius: 12px !important;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;
            padding: 8px !important;
            display: none !important;
            flex-direction: column !important;
            gap: 4px !important;
            z-index: 1000 !important;
            min-width: 160px !important;
            max-width: 200px !important;
            border: 1px solid #e5e7eb !important;
            animation: fadeIn 0.2s ease-out !important;
            box-sizing: border-box !important;
            margin: 0 !important;
        }

        .mobilolite-new-dropdown.show {
            display: flex !important;
        }

        .mobilolite-new-dropdown-item {
            padding: 10px 16px !important;
            color: #1e293b !important;
            text-decoration: none !important;
            font-size: 14px !important;
            font-weight: 500 !important;
            border-radius: 8px !important;
            transition: all 0.2s !important;
            cursor: pointer !important;
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            width: auto !important;
            min-height: auto !important;
            max-height: none !important;
            line-height: 1.4 !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            letter-spacing: normal !important;
            text-transform: none !important;
            white-space: nowrap !important;
            background: transparent !important;
            border: none !important;
        }

        .mobilolite-new-dropdown-item:hover {
            background: #f1f5f9 !important;
            color: #d4af37 !important;
        }

        .mobilolite-new-dropdown-item svg {
            width: 18px !important;
            height: 18px !important;
            flex-shrink: 0 !important;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Login Modal Styles */
        .mobilolite-new-modal-overlay {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: rgba(0, 0, 0, 0.5) !important;
            z-index: 2000 !important;
            display: none !important;
            align-items: center !important;
            justify-content: center !important;
            border-radius: 28px !important;
        }

        .mobilolite-new-modal-overlay.show {
            display: flex !important;
        }

        .mobilolite-new-modal {
            background: #ffffff !important;
            width: 90% !important;
            max-width: 320px !important;
            padding: 24px !important;
            border-radius: 16px !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2) !important;
            position: relative !important;
            animation: slideUp 0.3s ease-out !important;
        }

        .mobilolite-new-password-wrapper {
            position: relative !important;
            display: flex !important;
            align-items: center !important;
        }

        .mobilolite-new-password-toggle {
            position: absolute !important;
            right: 12px !important;
            background: none !important;
            border: none !important;
            cursor: pointer !important;
            padding: 0 !important;
            display: flex !important;
            align-items: center !important;
            color: #64748b !important;
        }
        
        .mobilolite-new-password-toggle:hover {
            color: #d4af37 !important;
        }

        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .mobilolite-new-modal-header {
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            margin-bottom: 20px !important;
        }

        .mobilolite-new-modal-title {
            font-size: 18px !important;
            font-weight: 700 !important;
            color: #1e293b !important;
            margin: 0 !important;
        }

        .mobilolite-new-modal-close {
            background: none !important;
            border: none !important;
            cursor: pointer !important;
            color: #64748b !important;
            padding: 4px !important;
            transition: color 0.2s !important;
        }

        .mobilolite-new-modal-close:hover {
            color: #1e293b !important;
        }

        .mobilolite-new-form-group {
            margin-bottom: 16px !important;
        }

        .mobilolite-new-form-label {
            display: block !important;
            font-size: 14px !important;
            font-weight: 500 !important;
            color: #475569 !important;
            margin-bottom: 6px !important;
        }

        .mobilolite-new-form-input {
            width: 100% !important;
            padding: 10px 12px !important;
            border: 1px solid #e2e8f0 !important;
            border-radius: 8px !important;
            font-size: 14px !important;
            transition: all 0.2s !important;
            box-sizing: border-box !important;
        }

        .mobilolite-new-form-input:focus {
            outline: none !important;
            border-color: #d4af37 !important;
            box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1) !important;
        }

        .mobilolite-new-btn-primary {
            width: 100% !important;
            padding: 12px !important;
            background: var(--primary-gradient) !important;
            color: white !important;
            border: none !important;
            border-radius: 8px !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            cursor: pointer !important;
            transition: transform 0.1s !important;
        }

        .mobilolite-new-btn-primary:active {
            transform: scale(0.98) !important;
        }

        .mobilolite-new-btn-primary:disabled,
        .mobilolite-leave-btn-primary:disabled {
            opacity: 0.5 !important;
            cursor: not-allowed !important;
            background: #94a3b8 !important;
            transform: none !important;
        }

        .mobilolite-new-btn-primary:disabled:hover,
        .mobilolite-leave-btn-primary:disabled:hover {
            transform: none !important;
            box-shadow: none !important;
        }

        .mobilolite-new-quick-actions {
            padding: 6px 8px !important;
            background: #f8fafc !important;
            border-top: 1px solid #e2e8eb !important;
            display: flex !important;
            gap: 4px !important;
            flex-wrap: nowrap !important;
            justify-content: space-between !important;
            box-sizing: border-box !important;
        }

        .mobilolite-new-quick-btn {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 2px !important;
            padding: 4px 2px !important;
            background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%) !important;
            border: 1px solid #0284c7 !important;
            border-radius: 6px !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            font-size: 9px !important;
            color: #ffffff !important;
            min-width: 0 !important;
            flex: 1 !important;
            box-sizing: border-box !important;
            text-align: center !important;
            line-height: 1.2 !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            font-weight: 500 !important;
            text-decoration: none !important;
            margin: 0 !important;
        }

        .mobilolite-new-quick-btn:hover {
            background: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%) !important;
            border-color: #0ea5e9 !important;
            color: #ffffff !important;
            transform: translateY(-2px) !important;
            box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3) !important;
        }

        .mobilolite-new-quick-btn svg {
            width: 16px !important;
            height: 16px !important;
            flex-shrink: 0 !important;
            display: block !important;
            color: #ffffff !important;
        }

        .mobilolite-new-options {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 10px !important;
            margin-top: 16px !important;
            padding: 4px 0 !important;
        }

        .mobilolite-new-option-btn {
            background: linear-gradient(135deg, #b78f2e 0%, #e2a543 100%) !important;
            border: none !important;
            border-radius: 20px !important;
            padding: 8px 14px !important;
            font-size: 13px !important;
            color: #ffffff !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            display: inline-flex !important;
            align-items: center !important;
            gap: 6px !important;
            font-weight: 500 !important;
            box-shadow: 0 4px 12px rgba(212, 175, 55, 0.25) !important;
            position: relative !important;
            overflow: hidden !important;
            width: 100% !important; /* Full width for same size */
            justify-content: center !important; /* Center content */
            text-align: center !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        }

        .mobilolite-new-option-btn::before {
            display: none !important;
        }

        .mobilolite-new-option-btn:hover {
            background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%) !important;
            color: #ffffff !important;
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(212, 175, 55, 0.35) !important;
        }

        .mobilolite-new-widget.fullscreen .mobilolite-new-option-btn {
            width: calc(25% - 10px) !important; /* 4 per row in fullscreen */
        }

        .mobilolite-new-option-btn:active {
            transform: translateY(0) scale(0.98) !important;
            box-shadow: 0 2px 8px rgba(212, 175, 55, 0.2) !important;
        }

        /* File Upload Styles */
        .mobilolite-new-file-btn {
            width: 40px !important;
            height: 40px !important;
            background: #f1f5f9 !important;
            border: none !important;
            border-radius: 50% !important;
            color: #64748b !important;
            cursor: pointer !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.3s !important;
            flex-shrink: 0 !important;
            opacity: 0.4 !important;
            pointer-events: none !important;
        }

        .mobilolite-new-file-btn.enabled {
            opacity: 1 !important;
            pointer-events: auto !important;
            animation: pulse-upload 2s infinite !important;
        }

        @keyframes pulse-upload {
            0%, 100% { box-shadow: 0 0 0 0 rgba(0, 123, 255, 0.4); }
            50% { box-shadow: 0 0 0 8px rgba(0, 123, 255, 0); }
        }

        .mobilolite-new-file-btn:hover {
            background: #e2e8f0 !important;
            color: #d4af37 !important;
        }

        .mobilolite-new-file-btn:disabled {
            opacity: 0.5 !important;
            cursor: not-allowed !important;
        }

        .mobilolite-new-hamburger-btn {
            width: 40px !important;
            height: 40px !important;
            background: #f1f5f9 !important;
            border: none !important;
            border-radius: 50% !important;
            color: #64748b !important;
            cursor: pointer !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.3s !important;
            flex-shrink: 0 !important;
        }

        .mobilolite-new-hamburger-btn:hover {
            background: #e2e8f0 !important;
            color: #d4af37 !important;
        }

        .mobilolite-new-file-input {
            display: none !important;
        }

        .mobilolite-new-upload-status {
            display: none !important;
            align-items: center !important;
            gap: 8px !important;
            padding: 8px 12px !important;
            background: #f0fdf4 !important;
            border: 1px solid #bbf7d0 !important;
            border-radius: 8px !important;
            margin-bottom: 8px !important;
            font-size: 13px !important;
            color: #15803d !important;
        }

        .mobilolite-new-suggestion-chip {
            background: linear-gradient(135deg, #d4af37 0%, #b78f2e 100%) !important; /* Gold Gradient */
            border: none !important;
            border-radius: 20px !important; /* Fully rounded/pill shape */
            padding: 12px 16px !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            color: #ffffff !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important; /* Center content */
            gap: 8px !important;
            width: 100% !important; /* Full width */
            box-shadow: 0 4px 10px rgba(212, 175, 55, 0.2) !important;
            text-align: center !important;
        }

        .mobilolite-new-suggestion-chip svg {
            width: 18px !important;
            height: 18px !important;
            stroke-width: 2 !important;
            flex-shrink: 0 !important;
        }

        .mobilolite-new-suggestion-chip:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 15px rgba(212, 175, 55, 0.3) !important;
            filter: brightness(1.1) !important;
        }

        .mobilolite-new-upload-status.show {
            display: flex !important;
        }

        .mobilolite-new-upload-status.error {
            background: #fef2f2 !important;
            border-color: #fecaca !important;
            color: #dc2626 !important;
        }

        .mobilolite-new-upload-status.uploading {
            background: #eff6ff !important;
            border-color: #bfdbfe !important;
            color: #2563eb !important;
        }

        .mobilolite-new-upload-spinner {
            width: 16px !important;
            height: 16px !important;
            border: 2px solid #2563eb !important;
            border-top-color: transparent !important;
            border-radius: 50% !important;
            animation: spin 1s linear infinite !important;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        /* ========================================
           JOB CARDS CAROUSEL - Enterprise Grade
           ======================================== */
        .job-carousel-container {
            width: 100% !important;
            max-width: 100% !important;
            overflow: hidden !important;
            box-sizing: border-box !important;
            margin: 8px 0 !important;
        }

        .job-carousel-wrapper {
            position: relative !important;
            width: 100% !important;
            max-width: 100% !important;
            overflow: hidden !important;
            box-sizing: border-box !important;
        }

        /* Constrain job carousel width in fullscreen mode */
        .mobilolite-new-widget.fullscreen .job-carousel-wrapper,
        .mobilolite-new-widget.fullscreen .job-carousel-container {
            max-width: 900px !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }

        .job-cards-carousel {
            display: flex !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            gap: 0 !important;
            padding: 4px 0 !important;
            scroll-snap-type: x mandatory !important;
            scroll-behavior: smooth !important;
            -webkit-overflow-scrolling: touch !important;
            scrollbar-width: none !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
        }

        .job-cards-carousel::-webkit-scrollbar {
            display: none !important;
        }

        /* Enterprise-grade card container - constrained width */
        .job-card {
            flex: 0 0 100% !important;
            width: 100% !important;
            min-width: 0 !important;
            max-width: 100% !important;
            scroll-snap-align: start !important;
            background: #ffffff !important;
            border-radius: 10px !important;
            padding: 12px !important;
            margin: 0 !important;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
            border: 1px solid #e5e7eb !important;
            position: relative !important;
            overflow: hidden !important;
            box-sizing: border-box !important;
            /* Compact card for widget */
            min-height: 180px !important;
            display: flex !important;
            flex-direction: column !important;
        }

        /* Show multiple cards in fullscreen mode */
        .mobilolite-new-widget.fullscreen .job-card {
            flex: 0 0 calc(32% - 8px) !important;
            width: calc(32% - 8px) !important;
            max-width: calc(32% - 8px) !important;
            margin: 0 4px !important;
        }

        .mobilolite-new-widget.fullscreen .job-cards-carousel {
            gap: 8px !important;
            padding: 4px !important;
        }

        .job-card::before {
            content: '' !important;
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            height: 4px !important;
            background: linear-gradient(90deg, #3b82f6, #8b5cf6) !important;
        }

        .job-card-header {
            margin-bottom: 8px !important;
            min-width: 0 !important;
            max-width: 100% !important;
            overflow: hidden !important;
            box-sizing: border-box !important;
        }

        .job-card-title {
            font-size: 13px !important;
            font-weight: 600 !important;
            color: #1f2937 !important;
            margin: 0 0 4px 0 !important;
            line-height: 1.3 !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 1 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            word-wrap: break-word !important;
            word-break: break-word !important;
            max-width: 100% !important;
        }

        .job-card-company {
            font-size: 13px !important;
            color: #000000 !important;
            display: flex !important;
            align-items: center !important;
            gap: 4px !important;
            min-width: 0 !important;
            overflow: hidden !important;
        }

        .job-card-company svg {
            width: 12px !important;
            height: 12px !important;
            flex-shrink: 0 !important;
        }

        .job-card-company span {
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            white-space: nowrap !important;
        }

        .job-card-meta {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 4px !important;
            margin-bottom: 8px !important;
            min-width: 0 !important;
            max-width: 100% !important;
            overflow: hidden !important;
        }

        .job-card-tag {
            display: inline-flex !important;
            align-items: center !important;
            padding: 2px 6px !important;
            background: #f3f4f6 !important;
            color: #000000 !important;
            border-radius: 4px !important;
            font-size: 13px !important;
            font-weight: 500 !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            flex-shrink: 0 !important;
            text-transform: capitalize !important;
        }

        .job-card-tag.salary {
            background: #fef3c7 !important;
            color: #92400e !important;
        }

        .job-card-description {
            font-size: 13px !important;
            color: #000000 !important;
            line-height: 1.4 !important;
            margin-bottom: 10px !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 2 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            word-wrap: break-word !important;
            max-width: 100% !important;
            flex-grow: 1 !important;
        }

        .job-card-actions {
            display: flex !important;
            gap: 6px !important;
            margin-top: auto !important;
            max-width: 100% !important;
        }

        .job-card-btn {
            flex: 1 !important;
            min-width: 0 !important;
            max-width: 50% !important;
            padding: 8px 10px !important;
            border: none !important;
            border-radius: 6px !important;
            font-size: 13px !important;
            font-weight: 500 !important;
            cursor: pointer !important;
            transition: all 0.2s ease !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 4px !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            box-sizing: border-box !important;
        }

        .job-card-btn svg {
            width: 14px !important;
            height: 14px !important;
            flex-shrink: 0 !important;
        }

        .job-card-btn.view {
            background: #f3f4f6 !important;
            color: #374151 !important;
            border: 1px solid #e5e7eb !important;
        }

        .job-card-btn.view:hover {
            background: #e5e7eb !important;
            border-color: #d1d5db !important;
        }

        .job-card-btn.apply {
            background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
            color: white !important;
        }

        .job-card-btn.apply:hover {
            background: linear-gradient(135deg, #2563eb, #b78f2e) !important;
            box-shadow: 0 2px 6px rgba(59, 130, 246, 0.3) !important;
        }

        /* Carousel Navigation */
        .carousel-nav {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 12px !important;
            margin-top: 10px !important;
            padding: 4px 0 !important;
        }

        .carousel-nav-btn {
            width: 28px !important;
            height: 28px !important;
            border-radius: 50% !important;
            border: 1px solid #d1d5db !important;
            background: white !important;
            color: #6b7280 !important;
            cursor: pointer !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.2s ease !important;
            padding: 0 !important;
            flex-shrink: 0 !important;
        }

        .carousel-nav-btn svg {
            width: 14px !important;
            height: 14px !important;
        }

        .carousel-nav-btn:hover {
            background: #3b82f6 !important;
            border-color: #3b82f6 !important;
            color: white !important;
        }

        .carousel-dots {
            display: flex !important;
            justify-content: center !important;
            gap: 6px !important;
        }

        .carousel-dot {
            width: 8px !important;
            height: 8px !important;
            border-radius: 50% !important;
            background: #d1d5db !important;
            transition: all 0.2s ease !important;
            cursor: pointer !important;
        }

        .carousel-dot.active {
            background: #3b82f6 !important;
            width: 20px !important;
            border-radius: 4px !important;
        }

        /* ========================================
           RESPONSIVE BREAKPOINTS - Enterprise Grade
           ======================================== */
        
        /* Small widget view (typical chatbot embed) */
        @media (max-width: 400px) {
            .job-card {
                flex: 0 0 calc(100% - 4px) !important;
                width: calc(100% - 4px) !important;
                max-width: calc(100% - 4px) !important;
                margin: 0 2px !important;
                padding: 12px !important;
                min-height: 170px !important;
            }
            .job-card-title {
                font-size: 13px !important;
            }
            .job-card-company {
                font-size: 11px !important;
            }
            .job-card-tag {
                font-size: 10px !important;
                padding: 2px 6px !important;
            }
            .job-card-description {
                font-size: 11px !important;
            }
            .job-card-btn {
                padding: 8px 10px !important;
                font-size: 11px !important;
            }
        }

        /* Very small widget view */
        @media (max-width: 320px) {
            .job-card {
                padding: 10px !important;
                min-height: 160px !important;
            }
            .job-card-title {
                font-size: 12px !important;
                -webkit-line-clamp: 2 !important;
            }
            .job-card-company {
                font-size: 10px !important;
            }
            .job-card-meta {
                gap: 4px !important;
            }
            .job-card-tag {
                font-size: 9px !important;
                padding: 2px 5px !important;
            }
            .job-card-description {
                font-size: 10px !important;
                -webkit-line-clamp: 2 !important;
            }
            .job-card-actions {
                gap: 6px !important;
            }
            .job-card-btn {
                padding: 7px 8px !important;
                font-size: 10px !important;
            }
            .job-card-btn svg {
                width: 12px !important;
                height: 12px !important;
            }
            .carousel-nav-btn {
                width: 24px !important;
                height: 24px !important;
            }
            .carousel-nav-btn svg {
                width: 12px !important;
                height: 12px !important;
            }
        }

        /* Tiny widget view (extreme) */
        @media (max-width: 260px) {
            .job-card {
                padding: 8px !important;
                min-height: 140px !important;
            }
            .job-card-title {
                font-size: 11px !important;
                -webkit-line-clamp: 1 !important;
            }
            .job-card-company {
                font-size: 9px !important;
            }
            .job-card-meta {
                gap: 3px !important;
                margin-bottom: 6px !important;
            }
            .job-card-tag {
                font-size: 8px !important;
                padding: 1px 4px !important;
            }
            .job-card-description {
                display: none !important;
            }
            .job-card-actions {
                gap: 4px !important;
            }
            .job-card-btn {
                padding: 6px !important;
                font-size: 9px !important;
            }
            .job-card-btn svg {
                width: 10px !important;
                height: 10px !important;
            }
            .carousel-nav {
                gap: 8px !important;
                margin-top: 6px !important;
            }
            .carousel-nav-btn {
                width: 22px !important;
                height: 22px !important;
            }
            .carousel-dot {
                width: 6px !important;
                height: 6px !important;
            }
            .carousel-dot.active {
                width: 14px !important;
            }
        }

        /* ========================================
           INTERACTIVE UPLOAD BUTTON
           ======================================== */
        .mobilolite-upload-prompt {
            display: none !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 12px !important;
            padding: 16px !important;
            background: linear-gradient(135deg, #eff6ff 0%, #fcf2e0 100%) !important;
            border-radius: 12px !important;
            margin: 12px 16px !important;
            border: 2px dashed #3b82f6 !important;
            cursor: pointer !important;
            transition: all 0.3s !important;
            animation: slideUp 0.4s ease-out !important;
        }

        @keyframes slideUp {
            from {
                opacity: 0 !important;
                transform: translateY(20px) !important;
            }
            to {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        }

        .mobilolite-upload-prompt.show {
            display: flex !important;
        }

        .mobilolite-upload-prompt:hover {
            background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%) !important;
            border-color: #2563eb !important;
            transform: scale(1.02) !important;
        }

        .mobilolite-upload-prompt-icon {
            width: 48px !important;
            height: 48px !important;
            background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%) !important;
            border-radius: 12px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            color: white !important;
            font-size: 24px !important;
            animation: bounce 2s infinite !important;
        }

        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
        }

        .mobilolite-upload-prompt-text {
            flex: 1 !important;
        }

        .mobilolite-upload-prompt-title {
            font-size: 14px !important;
            font-weight: 700 !important;
            color: #1e40af !important;
            margin: 0 0 4px 0 !important;
        }

        .mobilolite-upload-prompt-subtitle {
            font-size: 12px !important;
            color: #3b82f6 !important;
            margin: 0 !important;
        }

        .mobilolite-upload-prompt-arrow {
            font-size: 20px !important;
            color: #3b82f6 !important;
            animation: pulse 1.5s infinite !important;
        }

        @media (max-width: 600px) {
            .mobilolite-new-widget:not(.minimized) {
                width: 100% !important;
                height: 100% !important;
                max-width: 100% !important;
                max-height: 100% !important;
                bottom: 0 !important;
                right: 0 !important;
                left: 0 !important;
                top: 0 !important;
                border-radius: 0 !important;
                margin: 0 !important;
            }

            .mobilolite-new-widget.minimized {
                bottom: 20px !important;
                right: 20px !important;
            }

            .mobilolite-new-header {
                border-radius: 0 !important;
                padding-top: env(safe-area-inset-top, 20px) !important;
            }

            .mobilolite-new-input-area {
                border-radius: 0 !important;
                padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)) !important;
            }
        }

        /* Apply Leave Modal Styles */
        .mobilolite-leave-modal-overlay {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: rgba(0, 0, 0, 0.6) !important;
            backdrop-filter: blur(2px) !important;
            z-index: 2000 !important;
            display: none !important;
            align-items: center !important;
            justify-content: center !important;
            border-radius: 28px !important;
        }

        .mobilolite-leave-modal-overlay.show {
            display: flex !important;
        }

        /* Login Modal Styles */
        .mobilolite-new-modal-overlay {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: rgba(0, 0, 0, 0.6) !important;
            backdrop-filter: blur(2px) !important;
            z-index: 2000 !important;
            display: none !important;
            align-items: center !important;
            justify-content: center !important;
            border-radius: 28px !important;
        }

        .mobilolite-new-modal-overlay.show {
            display: flex !important;
        }

        .mobilolite-new-modal {
            background: #ffffff !important;
            width: 85% !important;
            max-width: 320px !important;
            padding: 20px !important;
            border-radius: 20px !important;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25) !important;
            position: relative !important;
            animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
            max-height: 85% !important;
            overflow-y: auto !important;
            scrollbar-width: thin !important;
            scrollbar-color: #cbd5e1 transparent !important;
        }

        .mobilolite-new-modal::-webkit-scrollbar {
            width: 6px !important;
        }

        .mobilolite-new-modal::-webkit-scrollbar-track {
            background: transparent !important;
        }

        .mobilolite-new-modal::-webkit-scrollbar-thumb {
            background-color: #cbd5e1 !important;
            border-radius: 20px !important;
            border: 2px solid transparent !important;
            background-clip: content-box !important;
        }

        .mobilolite-new-modal::-webkit-scrollbar-thumb:hover {
            background-color: #94a3b8 !important;
        }

        .mobilolite-new-modal-header {
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            margin-bottom: 16px !important;
            padding-bottom: 12px !important;
            border-bottom: 1px solid #f1f5f9 !important;
        }

        .mobilolite-new-modal-title {
            font-size: 18px !important;
            font-weight: 700 !important;
            color: #0f172a !important;
            margin: 0 !important;
            letter-spacing: -0.02em !important;
        }

        .mobilolite-new-modal-close {
            background: #f1f5f9 !important;
            border: none !important;
            cursor: pointer !important;
            color: #64748b !important;
            width: 28px !important;
            height: 28px !important;
            border-radius: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.2s !important;
        }

        .mobilolite-new-modal-close:hover {
            background: #e2e8f0 !important;
            color: #0f172a !important;
            transform: rotate(90deg) !important;
        }

        .mobilolite-new-form-group {
            margin-bottom: 14px !important;
        }

        .mobilolite-new-form-label {
            display: block !important;
            font-size: 12px !important;
            font-weight: 600 !important;
            color: #475569 !important;
            margin-bottom: 6px !important;
            text-transform: uppercase !important;
            letter-spacing: 0.02em !important;
        }

        .mobilolite-new-input-field {
            flex: 1 !important;
            border: 1px solid #e5e7eb !important;
            border-radius: 9999px !important;
            padding: 12px 20px !important;
            font-size: 15px !important;
            outline: none !important;
            transition: all 0.2s !important;
            background: #f9fafb !important;
            color: #111827 !important;
            box-shadow: 0 2px 5px rgba(0,0,0,0.02) inset !important;
        }

        .mobilolite-new-input-field:focus {
            border-color: #d4af37 !important;
            box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.15) !important;
            background: #ffffff !important;
        }

        .mobilolite-new-input-field::placeholder {
            color: #9ca3af !important;
        }

        .mobilolite-new-password-wrapper {
            position: relative !important;
        }

        .mobilolite-new-password-toggle {
            position: absolute !important;
            right: 10px !important;
            top: 50% !important;
            transform: translateY(-50%) !important;
            background: none !important;
            border: none !important;
            cursor: pointer !important;
            color: #64748b !important;
            padding: 4px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: color 0.2s !important;
        }

        .mobilolite-new-password-toggle:hover {
            color: #0f172a !important;
        }

        .mobilolite-new-btn-primary {
            width: 100% !important;
            padding: 14px !important;
            background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%) !important;
            color: white !important;
            border: none !important;
            border-radius: 12px !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            margin-top: 8px !important;
            box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2) !important;
        }

        .mobilolite-new-btn-primary:hover:not(:disabled) {
            transform: translateY(-1px) !important;
            box-shadow: 0 6px 16px rgba(37, 99, 235, 0.3) !important;
        }

        .mobilolite-new-btn-primary:active:not(:disabled) {
            transform: translateY(0) !important;
        }

        .mobilolite-new-btn-primary:disabled {
            opacity: 0.5 !important;
            cursor: not-allowed !important;
        }

        .mobilolite-leave-modal {
            background: #ffffff !important;
            width: 85% !important;
            max-width: 320px !important;
            padding: 20px !important;
            border-radius: 20px !important;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25) !important;
            position: relative !important;
            animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
            max-height: 85% !important;
            overflow-y: auto !important;
            scrollbar-width: thin !important;
            scrollbar-color: #cbd5e1 transparent !important;
        }

        /* Custom Scrollbar */
        .mobilolite-leave-modal::-webkit-scrollbar {
            width: 6px !important;
        }

        .mobilolite-leave-modal::-webkit-scrollbar-track {
            background: transparent !important;
        }

        .mobilolite-leave-modal::-webkit-scrollbar-thumb {
            background-color: #cbd5e1 !important;
            border-radius: 20px !important;
            border: 2px solid transparent !important;
            background-clip: content-box !important;
        }

        .mobilolite-leave-modal::-webkit-scrollbar-thumb:hover {
            background-color: #94a3b8 !important;
        }

        .mobilolite-leave-modal-header {
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            margin-bottom: 16px !important;
            padding-bottom: 12px !important;
            border-bottom: 1px solid #f1f5f9 !important;
        }

        .mobilolite-leave-modal-title {
            font-size: 18px !important;
            font-weight: 700 !important;
            color: #0f172a !important;
            margin: 0 !important;
            letter-spacing: -0.02em !important;
        }

        .mobilolite-leave-modal-close {
            background: #f1f5f9 !important;
            border: none !important;
            cursor: pointer !important;
            color: #64748b !important;
            width: 28px !important;
            height: 28px !important;
            border-radius: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.2s !important;
        }

        .mobilolite-leave-modal-close:hover {
            background: #e2e8f0 !important;
            color: #0f172a !important;
            transform: rotate(90deg) !important;
        }

        .mobilolite-leave-form-group {
            margin-bottom: 14px !important;
        }

        .mobilolite-leave-form-label {
            display: block !important;
            font-size: 12px !important;
            font-weight: 600 !important;
            color: #475569 !important;
            margin-bottom: 6px !important;
            text-transform: uppercase !important;
            letter-spacing: 0.02em !important;
        }

        .mobilolite-leave-form-input,
        .mobilolite-leave-form-select,
        .mobilolite-leave-form-textarea {
            width: 100% !important;
            padding: 10px 12px !important;
            border: 1px solid #e2e8f0 !important;
            border-radius: 10px !important;
            font-size: 14px !important;
            transition: all 0.2s !important;
            box-sizing: border-box !important;
            font-family: inherit !important;
            background: #f8fafc !important;
            color: #1e293b !important;
        }

        .mobilolite-leave-form-input:hover,
        .mobilolite-leave-form-select:hover,
        .mobilolite-leave-form-textarea:hover {
            border-color: #cbd5e1 !important;
            background: #ffffff !important;
        }

        .mobilolite-leave-form-input:focus,
        .mobilolite-leave-form-select:focus,
        .mobilolite-leave-form-textarea:focus {
            outline: none !important;
            border-color: #3b82f6 !important;
            background: #ffffff !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
        }

        .mobilolite-leave-form-textarea {
            resize: vertical !important;
            min-height: 80px !important;
            line-height: 1.5 !important;
        }

        .mobilolite-leave-btn-primary {
            width: 100% !important;
            padding: 14px !important;
            background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%) !important;
            color: white !important;
            border: none !important;
            border-radius: 12px !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            margin-top: 8px !important;
            box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2) !important;
        }

        .mobilolite-leave-btn-primary:hover {
            transform: translateY(-1px) !important;
            box-shadow: 0 6px 16px rgba(37, 99, 235, 0.3) !important;
        }

        .mobilolite-leave-btn-primary:active {
            transform: translateY(0) !important;
        }

        /* Floating Welcome Bubble */
        .mobilolite-welcome-bubble {
            position: fixed !important;
            bottom: 120px !important;
            right: 32px !important;
            background: #2563eb !important;
            color: white !important;
            padding: 16px 40px 16px 20px !important;
            border-radius: 16px !important;
            box-shadow: 0 8px 24px rgba(37, 99, 235, 0.3) !important;
            max-width: 280px !important;
            font-size: 14px !important;
            line-height: 1.5 !important;
            z-index: 999998 !important;
            opacity: 0 !important;
            transform: translateY(10px) scale(0.95) !important;
            transition: all 0.3s ease !important;
            pointer-events: none !important;
        }

        .mobilolite-welcome-bubble.show {
            opacity: 1 !important;
            transform: translateY(0) scale(1) !important;
            pointer-events: auto !important;
        }

        .mobilolite-welcome-bubble::after {
            content: '' !important;
            position: absolute !important;
            bottom: -8px !important;
            right: 20px !important;
            width: 0 !important;
            height: 0 !important;
            border-left: 10px solid transparent !important;
            border-right: 10px solid transparent !important;
            border-top: 10px solid #2563eb !important;
        }

        .mobilolite-welcome-bubble-close {
            position: absolute !important;
            top: 8px !important;
            right: 8px !important;
            background: rgba(255, 255, 255, 0.2) !important;
            border: none !important;
            color: white !important;
            width: 20px !important;
            height: 20px !important;
            border-radius: 50% !important;
            cursor: pointer !important;
            font-size: 14px !important;
            line-height: 1 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: background 0.2s !important;
        }

        .mobilolite-welcome-bubble-close:hover {
            background: rgba(255, 255, 255, 0.3) !important;
        }

        /* Service Menu Overlay */
        .mobilolite-service-menu-overlay {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: linear-gradient(135deg, #f8fafc 0%, #fcf2e0 100%) !important;
            z-index: 3000 !important;
            display: none !important;
            flex-direction: column !important;
            overflow-y: auto !important;
            border-radius: 28px !important;
            animation: slideIn 0.3s ease-out !important;
        }

        .mobilolite-service-menu-overlay.show {
            display: flex !important;
        }

        @keyframes slideIn {
            from {
                opacity: 0 !important;
                transform: translateY(20px) !important;
            }
            to {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        }

        .mobilolite-menu-header {
            background: linear-gradient(135deg, #b78f2e 0%, #e2a543 100%) !important;
            padding: 16px 20px !important;
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            border-radius: 28px 28px 0 0 !important;
            box-shadow: 0 2px 8px rgba(0, 82, 204, 0.2) !important;
        }

        .mobilolite-menu-header .mobilolite-new-user-info {
            display: flex !important;
            align-items: center !important;
            gap: 12px !important;
        }

        .mobilolite-menu-header .mobilolite-new-avatar {
            width: 40px !important;
            height: 40px !important;
            border-radius: 50% !important;
            overflow: hidden !important;
            flex-shrink: 0 !important;
        }

        .mobilolite-menu-header .mobilolite-new-user-details h3 {
            margin: 0 !important;
            font-size: 16px !important;
            font-weight: 700 !important;
            color: white !important;
        }

        .mobilolite-menu-header .mobilolite-connection-status {
            display: flex !important;
            align-items: center !important;
            gap: 6px !important;
            font-size: 12px !important;
            color: rgba(255, 255, 255, 0.9) !important;
        }

        .mobilolite-menu-header .mobilolite-status-dot {
            width: 8px !important;
            height: 8px !important;
            border-radius: 50% !important;
            background: #10b981 !important;
        }

        .mobilolite-menu-close {
            background: rgba(255, 255, 255, 0.2) !important;
            border: none !important;
            width: 32px !important;
            height: 32px !important;
            border-radius: 50% !important;
            color: white !important;
            cursor: pointer !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: all 0.2s !important;
        }

        .mobilolite-menu-close:hover {
            background: rgba(255, 255, 255, 0.3) !important;
            transform: rotate(90deg) !important;
        }

        .mobilolite-menu-content {
            flex: 1 !important;
            padding: 20px !important;
            overflow-y: auto !important;
        }

        .mobilolite-menu-section-title {
            font-size: 14px !important;
            font-weight: 600 !important;
            color: #64748b !important;
            margin: 0 0 12px 0 !important;
            text-transform: uppercase !important;
            letter-spacing: 0.5px !important;
        }

        .mobilolite-service-grid {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
            margin-bottom: 24px !important;
        }

        .mobilolite-service-card {
            background: #ffffff !important;
            border-radius: 16px !important;
            padding: 12px !important;
            cursor: pointer !important;
            transition: all 0.25s ease-out !important;
            border: 1px solid #f1f5f9 !important;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02) !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            min-height: 90px !important;
            max-height: none !important;
            position: relative !important;
            overflow: hidden !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            width: auto !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        }

        .mobilolite-service-card::before {
            content: '' !important;
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            height: 4px !important;
            background: linear-gradient(90deg, #b78f2e, #e2a543) !important;
            transform: scaleX(0) !important;
            transition: transform 0.3s ease !important;
        }

        .mobilolite-service-card:hover {
            transform: translateY(-2px) !important;
            border-color: #C5A582 !important;
            box-shadow: 0 10px 25px -5px rgba(197, 165, 130, 0.15) !important;
        }

        .mobilolite-service-card:hover::before {
            transform: scaleX(1) !important;
        }

        .mobilolite-service-icon {
            width: 52px !important;
            height: 52px !important;
            background: linear-gradient(135deg, rgba(197, 165, 130, 0.1) 0%, rgba(197, 165, 130, 0.05) 100%) !important;
            border-radius: 14px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            margin-bottom: 12px !important;
            color: #C5A582 !important;
            flex-shrink: 0 !important;
            box-sizing: border-box !important;
        }

        .mobilolite-service-name {
            font-size: 13px !important;
            font-weight: 600 !important;
            color: #1e293b !important;
            margin: 0 !important;
            line-height: 1.3 !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            text-decoration: none !important;
            letter-spacing: normal !important;
        }

        .mobilolite-service-desc {
            font-size: 11px !important;
            color: #64748b !important;
            margin: 4px 0 0 0 !important;
            line-height: 1.4 !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        }

        .mobilolite-quick-actions-grid {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
            margin-bottom: 20px !important;
        }

        .mobilolite-quick-action-btn {
            background: white !important;
            border: 2px solid #e2e8f0 !important;
            border-radius: 12px !important;
            padding: 12px !important;
            cursor: pointer !important;
            transition: all 0.2s !important;
            display: flex !important;
            align-items: center !important;
            gap: 10px !important;
            font-size: 13px !important;
            font-weight: 500 !important;
            color: #475569 !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            width: auto !important;
            min-height: auto !important;
            max-height: none !important;
            line-height: 1.2 !important;
            text-decoration: none !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            letter-spacing: normal !important;
            text-transform: none !important;
        }

        .mobilolite-quick-action-btn:hover {
            background: #f8fafc !important;
            border-color: #e2a543 !important;
            color: #b78f2e !important;
        }

        .mobilolite-quick-action-icon {
            width: 32px !important;
            height: 32px !important;
            background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%) !important;
            border-radius: 8px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            color: #b78f2e !important;
            flex-shrink: 0 !important;
            box-sizing: border-box !important;
        }

        .mobilolite-menu-links {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 8px !important;
            margin-top: 16px !important;
            justify-content: center !important;
        }

        .mobilolite-menu-link {
            font-size: 12px !important;
            color: #64748b !important;
            text-decoration: none !important;
            padding: 6px 12px !important;
            border-radius: 6px !important;
            transition: all 0.2s !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            line-height: 1.2 !important;
            box-sizing: border-box !important;
        }

        .mobilolite-menu-link:hover {
            background: white !important;
            color: #b78f2e !important;
        }

        @media (max-width: 600px) {
            .mobilolite-service-menu-overlay {
                border-radius: 0 !important;
            }
            .mobilolite-menu-header {
                border-radius: 0 !important;
            }
        }

        /* ==========================================================================
           MakeMyTrip Style Floating Teaser (Glamour Luxury Salon Edition)
           ========================================================================== */
        
        .mobilolite-launcher-teaser {
            display: none !important;
        }

        .mobilolite-new-widget.minimized .mobilolite-launcher-teaser {
            display: flex !important;
            flex-direction: column !important;
            width: 330px !important;
            height: auto !important;
            position: relative !important;
            cursor: pointer !important;
        }

        /* 3D Robot Container */
        .mobilolite-teaser-robot {
            position: absolute !important;
            top: -100px !important;
            left: 20px !important;
            width: 140px !important;
            height: 140px !important;
            z-index: 10 !important;
            animation: mobilolite-float 3s ease-in-out infinite !important;
            filter: drop-shadow(0 10px 15px rgba(0,0,0,0.2)) !important;
        }

        .mobilolite-teaser-robot img {
            width: 100% !important;
            height: 100% !important;
            object-fit: contain !important;
        }

        @keyframes mobilolite-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }

        /* Floating Bubbles Container */
        .mobilolite-teaser-bubbles {
            display: flex !important;
            flex-direction: column !important;
            align-items: flex-end !important;
            gap: 12px !important;
            margin-bottom: 20px !important;
            padding-right: 10px !important;
        }

        .mobilolite-teaser-bubble {
            background: #ffffff !important;
            padding: 10px 16px !important;
            border-radius: 20px 20px 4px 20px !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
            font-size: 13px !important;
            font-weight: 500 !important;
            color: #1e293b !important;
            max-width: 220px !important;
            transition: transform 0.2s !important;
            border: 1px solid #f1f5f9 !important;
        }
        
        .mobilolite-teaser-bubble:hover {
            transform: scale(1.05) !important;
            color: #2563eb !important;
        }

        .mobilolite-teaser-bubble.highlight {
            color: #2563eb !important;
            font-weight: 600 !important;
        }

        /* Input / Call to Action Area */
        .mobilolite-teaser-input-wrapper {
            background: #ffffff !important;
            border-radius: 9999px !important; /* Full pill shape */
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08) !important;
            padding: 0px 60px 0px 24px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            height: 56px !important;
            border: 1.5px solid transparent !important;
            background-image: linear-gradient(white, white), linear-gradient(to right, #b78f2e, #71531d) !important;
            background-origin: border-box !important;
            background-clip: padding-box, border-box !important;
            position: relative !important;
            z-index: 5 !important;
            transition: all 0.3s !important;
            animation: mobilolite-glow-pulse 2s infinite !important;
        }

        .mobilolite-new-widget.minimized:hover .mobilolite-teaser-input-wrapper {
             box-shadow: 0 12px 40px rgba(37, 99, 235, 0.2) !important;
             border-color: #2563eb !important;
             transform: translateY(-2px) !important;
        }

        .mobilolite-teaser-text {
            display: none !important;
        }

        .mobilolite-teaser-input {
            font-size: 18px !important;
            font-weight: 600 !important;
            color: #000000 !important;
            font-family: inherit !important;
            border: none !important;
            background: transparent !important;
            width: 100% !important;
            height: 100% !important;
            outline: none !important;
            padding: 0 !important;
            margin: 0 !important;
        }

        .mobilolite-teaser-input::placeholder {
            color: #000000 !important;
            font-weight: 500 !important;
        }

        .mobilolite-teaser-icon {
            width: 64px !important;
            height: 64px !important;
            background: #f1f5f9 !important;
            border-radius: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            color: #2563eb !important; /* Blue color for icon */
            cursor: pointer !important;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
            border: 1.5px solid #b78f2e !important;
            position: absolute !important;
            right: -4px !important;
            top: 50% !important;
            transform: translateY(-50%) !important;
            box-shadow: 0 8px 24px rgba(37, 99, 235, 0.25) !important;
            z-index: 10 !important;
            overflow: hidden !important;
        }
        
        .mobilolite-teaser-icon:hover {
            transform: translateY(-50%) scale(1.1) !important;
            box-shadow: 0 12px 32px rgba(37, 99, 235, 0.4) !important;
        }
        
        .mobilolite-teaser-icon svg {
            animation: mobilolite-pulse-icon 2s infinite !important;
        }

        @keyframes mobilolite-pulse-icon {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }

        @keyframes mobilolite-glow-pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.7) !important;
            }
            70% {
                box-shadow: 0 0 0 15px rgba(37, 99, 235, 0) !important;
            }
            100% {
                box-shadow: 0 0 0 0 rgba(37, 99, 235, 0) !important;
            }
        }



        .mobilolite-captcha-container {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: rgba(255, 255, 255, 0.98) !important;
            backdrop-filter: blur(10px) !important;
            z-index: 20000 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            padding: 24px !important;
            border-radius: 28px !important;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2) !important;
            animation: mobilolite-slide-up-captcha 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
            text-align: center !important;
            transition: all 0.3s ease !important;
        }

        @keyframes mobilolite-slide-up-captcha {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .mobilolite-captcha-title {
            font-size: 18px !important;
            font-weight: 700 !important;
            color: #1e293b !important;
            margin-bottom: 8px !important;
        }

        .mobilolite-captcha-desc {
            font-size: 14px !important;
            color: #64748b !important;
            margin-bottom: 20px !important;
        }

        .mobilolite-captcha-box {
            background: #f8fafc !important;
            border: 1px solid #e2e8f0 !important;
            border-radius: 12px !important;
            padding: 16px !important;
            width: 100% !important;
            margin-bottom: 20px !important;
            display: flex !important;
            flex-direction: column !important;
            gap: 12px !important;
        }

        .mobilolite-captcha-question {
            font-size: 20px !important;
            font-weight: 800 !important;
            letter-spacing: 2px !important;
            color: #0f172a !important;
            user-select: none !important;
        }

        .mobilolite-captcha-input {
            width: 100% !important;
            padding: 12px !important;
            border: 2px solid #e2e8f0 !important;
            border-radius: 8px !important;
            text-align: center !important;
            font-size: 18px !important;
            font-weight: 600 !important;
            outline: none !important;
            transition: border-color 0.2s !important;
        }

        .mobilolite-captcha-input:focus {
            border-color: #d4af37 !important;
        }

        .mobilolite-captcha-verify-btn {
            background: var(--primary-gradient) !important;
            color: white !important;
            border: none !important;
            padding: 12px 32px !important;
            border-radius: 24px !important;
            font-weight: 700 !important;
            cursor: pointer !important;
            width: 100% !important;
            transition: transform 0.2s !important;
        }

        .mobilolite-captcha-verify-btn:hover {
            transform: scale(1.02) !important;
        }

        `;
    }

    // Main Widget Class
    class GlamourSalonWidgetNew {
        constructor(config = {}) {
            this.config = { ...DEFAULT_CONFIG, ...config };
            if (config.apiEndpoint) {
                this.config.apiEndpoint = { ...DEFAULT_CONFIG.apiEndpoint, ...config.apiEndpoint };
            }
            if (config.keywords) {
                this.config.keywords = { ...DEFAULT_CONFIG.keywords, ...config.keywords };
            }
            this.resolvedChatMessagePath = this.normalizeApiPath(this.config.apiEndpoint?.chatMessage);
            this.calendly = new CalendlyManager(this.config.apiEndpoint.baseUrl);
            this.bookingDraft = {}; // Store booking state
            this.pendingLeadSubmission = null;
            this.pendingOtpContext = null;
            this.pendingVoiceBookingPrefill = null;
            this.ttsEnabled = false;
            this.pendingResponseIsVoice = false;
            this.messages = [];
            this.conversationId = null;
            this.isMinimized = !this.config.autoOpen;
            this.isFullscreen = false;
            this.isDropdownOpen = false;
            this.isProcessing = false;
            this.hasStarted = true;
            this.isProcessing = false;
            this.hasStarted = true;
            this.hasStylists = false;

            // Check for existing auth token to determine initial auth state
            const token = localStorage.getItem('mobilolite_auth_token');
            this.isAuthenticated = !!token;

            this.isClockedIn = false; // Track clock in/out status
            this.helpdeskOptions = null;
            this.selectedHelpdeskCategory = null;
            this.selectedHelpdeskSubCategory = null;
            this.waitingForHelpdeskMessage = false; // Track if waiting for message input
            this.helpdeskMessage = null; // Store the message

            // Human Handoff State
            this.isHandoffMode = false;  // Whether currently in handoff mode
            this.handoffPending = false; // Waiting for user confirmation
            this.handoffWebSocket = null; // WebSocket connection for handoff
            this.handoffStatus = null; // 'waiting', 'connected', or null

            // Inactivity timer for engagement message
            this.inactivityTimer = null;
            this.lastActivityTime = Date.now();
            this.engagementMessageShown = false;

            // Language support
            this.currentLanguage = localStorage.getItem('mobilolite_language') || 'en';

            this.init();
            this.loadState(); // Load saved state on initialization

            // Restore abuse counter from session
            this.profanityCount = parseInt(sessionStorage.getItem('mobilolite_profanity_count') || '0', 10);
            this.isCaptchaRequired = (this.profanityCount === 2);
            this.captchaAnswer = null;

            // Check for 10-min block
            const blockExpiry = sessionStorage.getItem('mobilolite_block_expiry');
            this.isTemporarilyBlocked = false;
            if (blockExpiry && parseInt(blockExpiry, 10) > Date.now()) {
                this.isTemporarilyBlocked = true;
                this.isCaptchaRequired = false; // Block takes precedence
                setTimeout(() => this.showBlockOverlay(), 1500);
            }

            if (this.isCaptchaRequired) {
                setTimeout(() => {
                    this.showCaptcha();
                    const inputEl = this.container.querySelector('.mobilolite-new-input');
                    const sendBtnEl = this.container.querySelector('.mobilolite-new-send-btn');
                    if (inputEl) { inputEl.disabled = true; inputEl.placeholder = 'Security check active...'; }
                    if (sendBtnEl) sendBtnEl.disabled = true;
                }, 1000);
            }

            // ── Fix #3: Fetch schema validation rules from backend (cached) ──
            this._validationRules = null;
            this._fetchValidationRules();

            // Start inactivity timer only if widget is not minimized
            if (!this.isMinimized) {
                this.startInactivityTimer();
            }

            // Apply saved language preference after widget is rendered
            setTimeout(() => {
                if (this.currentLanguage !== 'en' && !TRANSLATIONS[this.currentLanguage]) {
                    this.changeLanguage(this.currentLanguage);
                } else {
                    this.updateUILanguage();
                }
            }, 100);

            // Add global click listener to close language dropdown when clicking outside
            document.addEventListener('click', (e) => {
                const menu = this.container.querySelector('#mobilolite-language-menu');
                const button = this.container.querySelector('.mobilolite-language-selector');

                if (menu && menu.classList.contains('show')) {
                    // Check if click is outside both menu and button
                    if (!menu.contains(e.target) && !button.contains(e.target)) {
                        this.closeLanguageMenu();
                    }
                }
            }, true); // Use capture phase to ensure we get the event
        }

        normalizeApiPath(path) {
            if (!path || typeof path !== 'string') {
                return null;
            }

            const trimmedPath = path.trim();
            if (!trimmedPath) {
                return null;
            }

            if (/^https?:\/\//i.test(trimmedPath)) {
                return trimmedPath;
            }

            return trimmedPath.startsWith('/') ? trimmedPath : `/${trimmedPath}`;
        }

        buildApiUrl(path) {
            const normalizedPath = this.normalizeApiPath(path);
            if (!normalizedPath) {
                return this.config.apiEndpoint?.baseUrl || '';
            }

            if (/^https?:\/\//i.test(normalizedPath)) {
                return normalizedPath;
            }

            const baseUrl = (this.config.apiEndpoint?.baseUrl || '').replace(/\/$/, '');
            return `${baseUrl}${normalizedPath}`;
        }

        getChatMessageCandidates(preferredPath = null) {
            const apiEndpoint = this.config.apiEndpoint || {};
            const rawCandidates = [];

            if (preferredPath) {
                rawCandidates.push(preferredPath);
            }
            if (this.resolvedChatMessagePath) {
                rawCandidates.push(this.resolvedChatMessagePath);
            }
            if (Array.isArray(apiEndpoint.chatMessageCandidates)) {
                rawCandidates.push(...apiEndpoint.chatMessageCandidates);
            }
            if (Array.isArray(apiEndpoint.queryEndpointCandidates)) {
                rawCandidates.push(...apiEndpoint.queryEndpointCandidates);
            }
            if (apiEndpoint.chatMessage) {
                rawCandidates.push(apiEndpoint.chatMessage);
            }
            if (apiEndpoint.queryEndpoint) {
                rawCandidates.push(apiEndpoint.queryEndpoint);
            }

            rawCandidates.push(
                '/api/v1/chatbot/message',
                '/api/chatbot/message',
                '/api/v1/conversation',
                '/conversation'
            );

            const seen = new Set();
            return rawCandidates
                .map((candidate) => this.normalizeApiPath(candidate))
                .filter((candidate) => {
                    if (!candidate || seen.has(candidate)) {
                        return false;
                    }
                    seen.add(candidate);
                    return true;
                });
        }

        async postChatMessage(payload, options = {}) {
            const { headers = {}, preferredPath = null } = options;
            const requestHeaders = {
                'accept': 'application/json',
                'Content-Type': 'application/json',
                ...headers
            };

            let lastResponse = null;
            let lastError = null;

            for (const candidate of this.getChatMessageCandidates(preferredPath)) {
                const requestUrl = this.buildApiUrl(candidate);

                try {
                    const response = await fetch(requestUrl, {
                        method: 'POST',
                        headers: requestHeaders,
                        body: JSON.stringify(payload)
                    });

                    if (response.ok) {
                        this.resolvedChatMessagePath = candidate;
                        this.config.apiEndpoint = {
                            ...(this.config.apiEndpoint || {}),
                            chatMessage: candidate,
                            queryEndpoint: candidate,
                            chatMessageCandidates: this.getChatMessageCandidates(candidate)
                        };
                        return response;
                    }

                    lastResponse = response;

                    if (![404, 405, 500, 501, 502, 503, 504].includes(response.status)) {
                        return response;
                    }

                    console.warn(`Chat endpoint ${candidate} responded with status ${response.status}. Trying fallback.`);
                } catch (error) {
                    lastError = error;
                    console.warn(`Chat endpoint ${candidate} request failed. Trying fallback.`, error);
                }
            }

            if (lastResponse) {
                return lastResponse;
            }
            if (lastError) {
                throw lastError;
            }

            throw new Error('Unable to reach any chat endpoint');
        }

        /**
         * Update user context from parent application
         * @param {Object} userInfo - User details {name, email, role, id}
         */
        setUser(userInfo) {
            if (!userInfo) return;

            // Update configuration with user details
            if (userInfo.name) {
                // this.config.userName = userInfo.name; // Keep bot name
                this.config.guestName = userInfo.name;
            }
            if (userInfo.email) this.config.guestEmail = userInfo.email;
            if (userInfo.phone) this.config.guestPhone = userInfo.phone;
            if (userInfo.role) {
                this.config.userRole = userInfo.role;
                // Sync role to localStorage for render() checks
                localStorage.setItem('mobilolite_user_type', userInfo.role.toLowerCase());
            }
            if (userInfo.id) this.config.userId = userInfo.id;

            // Mark as authenticated if we have user info
            this.isAuthenticated = true;

            console.log('👤 User set:', { name: userInfo.name, email: userInfo.email, role: userInfo.role });

            // Re-render to update UI state (e.g. show user name instead of Guest)
            this.render();
        }

        /**
         * Check if user has employee role
         * Checks both SSO config and localStorage for role
         * Valid employee roles: 'employee', 'stylist', 'staff'
         */
        isEmployeeRole() {
            const role = (this.config.userRole || localStorage.getItem('mobilolite_user_type') || '').toLowerCase();
            const employeeRoles = ['employee', 'stylist', 'staff'];
            return employeeRoles.includes(role);
        }

        /**
         * Check if user has admin/superadmin role
         */
        isAdminRole() {
            const role = (this.config.userRole || localStorage.getItem('mobilolite_user_type') || '').toLowerCase();
            const adminRoles = ['admin', 'superadmin', 'super_admin', 'owner', 'manager'];
            return adminRoles.includes(role);
        }

        /**
         * Check if user should see employee quick actions
         * Must be authenticated AND have employee or admin role
         */
        shouldShowEmployeeActions() {
            const isAuthenticated = this.isAuthenticated || !!localStorage.getItem('mobilolite_auth_token');
            return isAuthenticated && (this.isEmployeeRole() || this.isAdminRole());
        }

        async determineUserType(message) {
            // LOGIN & USER DETECTION REMOVED
            return 'guest';
        }

        determineCTAs(text) {
            const lowerText = text.toLowerCase();
            const keywords = this.config.keywords;

            const hasLeadIntent =
                (keywords.leadForm || []).some(k => lowerText.includes(k)) ||
                /interested|how to|can i|want to|buy|purchase|cost|price/.test(lowerText);

            const hasSupportIntent =
                (keywords.employeeHelpdesk || []).some(k => lowerText.includes(k)) ||
                (keywords.customerHelpdesk || []).some(k => lowerText.includes(k)) ||
                /ticket|issue|problem|broken|error|fail|help/.test(lowerText) ||
                lowerText.includes('support') ||
                lowerText.includes('feedback');

            const stylistsLabel = this.hasStylists ? 'Meet Our Stylists' : 'Our Stylists';

            const primaryCTAs = [
                { label: 'Book Appointment', action_type: 'form', value: 'book_appointment', text: 'Book Appointment' },
                { label: 'Services & Pricing', action_type: 'action', value: 'services', text: 'Show services and pricing' },
                { label: stylistsLabel, action_type: 'action', value: 'stylists', text: stylistsLabel }
            ];

            const supportCTAs = [
                { label: 'Customer Support', action_type: 'handoff', value: 'chat_with_support', text: 'Customer Support' },
                { label: 'Talk to Front Desk', action_type: 'handoff', value: 'chat_with_frontdesk', text: 'Talk to Front Desk' },
                { label: 'Feedback', action_type: 'form', value: 'feedback_form', text: 'Share feedback' }
            ];

            // Skip CTAs for service detail responses (Hair/Skin/Nail service listings)
            const serviceDetailPatterns = ['here are our', 'hair services', 'skin & facial', 'nail services', 'men\'s haircut', 'basic clean-up', 'manicures'];
            if (serviceDetailPatterns.some(p => lowerText.includes(p))) {
                return null;
            }

            if (hasSupportIntent) {
                return supportCTAs;
            }

            if (hasLeadIntent || lowerText.length > 40) {
                return primaryCTAs;
            }

            return primaryCTAs;
        }


        // --- Enhanced Data Collection Methods ---

        collectLeadContext() {
            const startTime = this._formStartTime || Date.now();

            return {
                // Browser Context
                browser_context: {
                    current_url: window.location.href,
                    current_path: window.location.pathname,
                    referrer: document.referrer || null,
                    page_title: document.title,

                    // Device Info
                    screen_width: window.screen.width,
                    screen_height: window.screen.height,
                    viewport_width: window.innerWidth,
                    viewport_height: window.innerHeight,
                    pixel_ratio: window.devicePixelRatio || 1,
                    device_type: this.getDeviceType(),
                    is_touch: 'ontouchstart' in window,

                    // Locale & Time
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                    timezone_offset: new Date().getTimezoneOffset(),
                    language: navigator.language,
                    languages: navigator.languages?.join(',') || navigator.language,

                    // Browser Info
                    user_agent: navigator.userAgent,
                    platform: navigator.platform,
                    online: navigator.onLine,

                    // Network (if available)
                    connection_type: navigator.connection?.effectiveType || null,
                    downlink: navigator.connection?.downlink || null,

                    // Preferences
                    color_scheme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
                    reduced_motion: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false,
                },

                // Marketing Attribution
                marketing: {
                    utm_source: this.getUrlParam('utm_source'),
                    utm_medium: this.getUrlParam('utm_medium'),
                    utm_campaign: this.getUrlParam('utm_campaign'),
                    utm_content: this.getUrlParam('utm_content'),
                    utm_term: this.getUrlParam('utm_term'),
                    gclid: this.getUrlParam('gclid'),
                    fbclid: this.getUrlParam('fbclid'),
                    msclkid: this.getUrlParam('msclkid'),

                    // Attribution
                    first_touch_url: localStorage.getItem('_first_touch_url') || window.location.href,
                    first_touch_time: localStorage.getItem('_first_touch_time') || new Date().toISOString(),
                    last_touch_url: window.location.href,
                    entry_page: sessionStorage.getItem('_entry_page') || window.location.pathname,
                },

                // Behavioral
                behavioral: {
                    form_start_time: startTime,
                    form_submit_time: Date.now(),
                    time_to_submit_ms: Date.now() - startTime,
                    pages_viewed: parseInt(sessionStorage.getItem('_pages_viewed') || '1'),
                    chatbot_opened_count: this._openCount || 1,
                    messages_sent: this._messageCount || 0,
                },

                // Bot/Chat Context
                chat_context: {
                    session_id: this.conversationId,
                    tenant_id: this.getTenantId(),
                    locale: this.currentLanguage || 'en',
                    widget_version: this.config?.version || '1.0',
                },

                // Identifiers (anonymous)
                identifiers: {
                    anonymous_id: this.getOrCreateAnonymousId(),
                    session_id: this.getOrCreateSessionId(),
                    form_instance_id: this.generateFormInstanceId(),
                }
            };
        }

        getDeviceType() {
            const ua = navigator.userAgent;
            if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) return 'tablet';
            if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) return 'mobile';
            return 'desktop';
        }

        getUrlParam(param) {
            const urlParams = new URLSearchParams(window.location.search);
            return urlParams.get(param) || null;
        }

        getOrCreateAnonymousId() {
            let id = localStorage.getItem('_anon_id');
            if (!id) {
                id = 'anon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                localStorage.setItem('_anon_id', id);
            }
            return id;
        }

        getOrCreateSessionId() {
            let id = sessionStorage.getItem('_session_id');
            if (!id) {
                id = 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                sessionStorage.setItem('_session_id', id);
            }
            return id;
        }

        generateFormInstanceId() {
            return 'form_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }

        normalizeStableKey(value, prefix = 'key') {
            if (!value) return null;
            const normalized = String(value)
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '_')
                .replace(/^_+|_+$/g, '');
            if (!normalized) return null;
            return `${prefix}_${normalized}`.slice(0, 80);
        }

        generateLeadIdempotencyKey(payload = {}) {
            const seed = [
                payload.session_id || '',
                payload.customer_name || payload.name || '',
                payload.email || '',
                payload.phone || '',
                payload.interest || '',
                payload.lead_type || '',
                payload.message || '',
                payload.locale || this.currentLanguage || 'en'
            ].join('|').toLowerCase();
            let hash = 0;
            for (let i = 0; i < seed.length; i++) {
                hash = ((hash << 5) - hash) + seed.charCodeAt(i);
                hash |= 0;
            }
            return `widget_${Math.abs(hash)}_${seed.length}`;
        }

        prepareLeadSubmissionPayload(payload = {}) {
            const context = this.collectLeadContext();
            const prepared = {
                ...payload,
                browser_context: context.browser_context,
                marketing_attribution: context.marketing,
                behavioral_data: context.behavioral,
                chat_context: context.chat_context,
                anonymous_identifiers: context.identifiers,
                locale: payload.locale || this.currentLanguage || 'en',
                tenant_id: payload.tenant_id || this.getTenantId(),
            };

            // Map legacy fields if needed for canonical schema compatibility
            if (!prepared.customer_name && prepared.name) prepared.customer_name = prepared.name;
            if (!prepared.name && prepared.customer_name) prepared.name = prepared.customer_name;

            prepared.source_key = prepared.source_key || this.normalizeStableKey(prepared.source || prepared.lead_source || 'chatbot', 'source');
            prepared.interest_key = prepared.interest_key || this.normalizeStableKey(prepared.interest || prepared.lead_type || '', 'interest');
            prepared.idempotency_key = prepared.idempotency_key || this.generateLeadIdempotencyKey(prepared);
            return prepared;
        }

        async showLeadFormInChat(leadType = 'contact_us', prefill = {}) {
            if (this.checkInteractionBlock()) return;
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            const variantConfig = {
                contact_us: {
                    title: 'Contact Us',
                    description: 'Get in touch with our team',
                    icon: '📞',
                    formType: 'contact_us',
                    accent: '#2563eb',
                    border: '#bfdbfe',
                    background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 100%)',
                    submitLabel: 'Send Message',
                },
                bridal_enquiry: {
                    title: this.t('bridalEnquiryTitle') || 'Bridal Enquiry',
                    description: this.t('bridalEnquiryDesc') || 'Tell us about your special day',
                    icon: '👰',
                    formType: 'bridal_enquiry',
                    accent: '#db2777',
                    border: '#fbcfe8',
                    background: 'linear-gradient(135deg, #fdf2f8 0%, #fff1f2 100%)',
                    submitLabel: this.t('submitBridalEnquiry') || 'Submit Bridal Enquiry',
                },
                offer_enquiry: {
                    title: this.t('offersTitle') || 'Offers & Packages',
                    description: this.t('offersDesc') || 'Claim our latest deals',
                    icon: '🎁',
                    formType: 'offers_enquiry',
                    accent: '#d97706',
                    border: '#fde68a',
                    background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
                    submitLabel: this.t('submitOfferEnquiry') || 'Submit Enquiry',
                },
                membership_enquiry: {
                    title: this.t('membershipTitle') || 'Memberships',
                    description: this.t('membershipDesc') || 'Choose the plan that fits your lifestyle',
                    icon: '🏆',
                    formType: 'membership_enquiry',
                    accent: '#b45309',
                    border: '#fde68a',
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)',
                    submitLabel: this.t('submitMembershipInterest') || 'Submit Membership Interest',
                },
            };

            const config = variantConfig[leadType] || variantConfig.contact_us;
            const baseUrl = this.config.apiEndpoint?.baseUrl || '';
            const isFullscreen = this.isFullscreen || this.container.classList.contains('fullscreen');
            const formMaxWidth = isFullscreen ? '90%' : '85%';
            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            let detailHtml = '';
            if (leadType === 'contact_us') {
                const leadDropdowns = await loadLeadDropdowns(baseUrl);
                const interestOptions = (leadDropdowns.interest.length
                    ? leadDropdowns.interest
                    : ['General Inquiry', 'Booking Request', 'Membership', 'Bridal', 'Offers'])
                    .map(option => `<option value="${option}" ${prefill.interest === option ? 'selected' : ''}>${option}</option>`).join('');
                const sourceOptions = (leadDropdowns.source.length
                    ? leadDropdowns.source
                    : ['Website', 'Referral', 'Social Media', 'Email', 'Phone', 'Walk-in'])
                    .map(option => `<option value="${option}" ${prefill.source === option ? 'selected' : ''}>${option}</option>`).join('');

                detailHtml = `
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">Name <span style="color:#ef4444">*</span></label><input type="text" name="name" value="${prefill.name || ''}" required style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;"></div>
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">Email <span style="color:#ef4444">*</span></label><input type="email" name="email" value="${prefill.email || ''}" required style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;"></div>
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">Phone</label><input type="tel" name="phone" value="${prefill.phone || ''}" style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;"></div>
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">Company</label><input type="text" name="company" value="${prefill.company || ''}" style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;"></div>
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">Subject <span style="color:#ef4444">*</span></label><input type="text" name="subject" value="${prefill.subject || ''}" required style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;"></div>
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">Message <span style="color:#ef4444">*</span></label><textarea name="message" rows="4" maxlength="1000" required style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;resize:vertical;">${prefill.message || ''}</textarea></div>
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">Interest</label><select name="interest" style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;background:white;"><option value="">Select interest</option>${interestOptions}</select></div>
                    <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#1e293b;margin-bottom:4px;">How did you hear about us?</label><select name="source" style="width:100%;padding:10px 12px;border:2px solid #e2e8f0;border-radius:8px;box-sizing:border-box;background:white;"><option value="">Select source</option>${sourceOptions}</select></div>
                    <div style="margin-bottom: 12px;"><label style="display:flex;align-items:flex-start;gap:8px;font-size:12px;color:#475569;"><input type="checkbox" name="marketing_opt_in" ${prefill.marketing_opt_in ? 'checked' : ''} style="margin-top:2px;"><span>I agree to receive marketing updates and promotional offers via email/SMS.</span></label></div>
                `;
            } else {
                let options = [];
                try {
                    const services = await loadServiceCatalog(baseUrl);
                    if (leadType === 'bridal_enquiry') {
                        options = services.filter((s) => {
                            const cat = (s.category_name || '').toLowerCase();
                            const name = (s.name || '').toLowerCase();
                            return cat.includes('bridal') || name.includes('bridal');
                        });
                    } else if (leadType === 'offer_enquiry') {
                        options = services.filter((s) => {
                            const cat = (s.category_name || '').toLowerCase();
                            const name = (s.name || '').toLowerCase();
                            return cat.includes('offer') || cat.includes('package') || name.includes('offer') || name.includes('package');
                        });
                    } else if (leadType === 'membership_enquiry') {
                        options = services.filter((s) => (s.category_name || '').toLowerCase().includes('membership'));
                    }
                } catch (error) {
                    console.warn(`[LeadForm] Failed loading options for ${leadType}:`, error);
                }

                if (leadType === 'bridal_enquiry') {
                    const serviceOptions = (options.length ? options : [
                        { name: 'Bridal Makeup' },
                        { name: 'Special Occasion Styling' },
                        { name: 'Pre-Bridal Package' },
                    ]).map(item => {
                        const value = item.name || item;
                        const selected = (prefill.selectedService || '') === value ? 'selected' : '';
                        return `<option value="${value}" ${selected}>${value}${item.price ? ` (₹${item.price})` : ''}</option>`;
                    }).join('');

                    detailHtml = `
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#4a044e;margin-bottom:4px;">Name <span style="color:#be185d">*</span></label><input type="text" name="name" value="${prefill.name || ''}" required style="width:100%;padding:10px;border:1px solid #fbcfe8;border-radius:8px;"></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#4a044e;margin-bottom:4px;">Email <span style="color:#be185d">*</span></label><input type="email" name="email" value="${prefill.email || ''}" required style="width:100%;padding:10px;border:1px solid #fbcfe8;border-radius:8px;"></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#4a044e;margin-bottom:4px;">Phone <span style="color:#9ca3af;font-weight:400;font-size:11px;">(Optional)</span></label><input type="tel" name="phone" value="${prefill.phone || ''}" style="width:100%;padding:10px;border:1px solid #fbcfe8;border-radius:8px;"></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#4a044e;margin-bottom:4px;">Occasion <span style="color:#be185d">*</span></label><select name="occasion" required style="width:100%;padding:10px;border:1px solid #fbcfe8;border-radius:8px;background:white;"><option value="">Select occasion</option><option value="Wedding">Wedding</option><option value="Engagement">Engagement</option><option value="Reception">Reception</option><option value="Event/Party">Event / Party</option><option value="Photoshoot">Photoshoot</option><option value="Other">Other</option></select></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#4a044e;margin-bottom:4px;">Event Date <span style="color:#be185d">*</span></label><input type="date" name="event_date" value="${prefill.event_date || ''}" required style="width:100%;padding:10px;border:1px solid #fbcfe8;border-radius:8px;"></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:#4a044e;margin-bottom:4px;">Service Type <span style="color:#be185d">*</span></label><select name="service_type" required style="width:100%;padding:10px;border:1px solid #fbcfe8;border-radius:8px;background:white;">${serviceOptions}</select></div>
                    `;
                } else {
                    const optionName = leadType === 'membership_enquiry' ? 'package' : 'interest';
                    const optionLabel = leadType === 'membership_enquiry' ? 'Membership Plan' : 'Package';
                    const fallbackOptions = leadType === 'membership_enquiry'
                        ? ['Elite Diamond', 'Executive Gold', 'Silver Classic']
                        : ['Family Package', 'Monthly Styling Pass', 'Corporate Benefits', 'Bridal Glow Package', 'Luxe Hair Revival'];
                    const selectedValue = prefill.selectedPackage || '';
                    const optionHtml = (options.length ? options : fallbackOptions.map(name => ({ name }))).map(item => {
                        const value = item.name || item;
                        const selected = selectedValue === value ? 'selected' : '';
                        return `<option value="${value}" ${selected}>${value}${item.price ? ` (₹${item.price})` : ''}</option>`;
                    }).join('');
                    const labelColor = leadType === 'membership_enquiry' ? '#78350f' : '#78350f';
                    const borderColor = leadType === 'membership_enquiry' ? '#fde68a' : '#fde68a';

                    detailHtml = `
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:${labelColor};margin-bottom:4px;">Name <span style="color:#ea580c">*</span></label><input type="text" name="name" value="${prefill.name || ''}" required style="width:100%;padding:10px;border:1px solid ${borderColor};border-radius:8px;"></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:${labelColor};margin-bottom:4px;">Email <span style="color:#ea580c">*</span></label><input type="email" name="email" value="${prefill.email || ''}" required style="width:100%;padding:10px;border:1px solid ${borderColor};border-radius:8px;"></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:${labelColor};margin-bottom:4px;">Phone <span style="color:#9ca3af;font-weight:400;font-size:11px;">(Optional)</span></label><input type="tel" name="phone" value="${prefill.phone || ''}" style="width:100%;padding:10px;border:1px solid ${borderColor};border-radius:8px;"></div>
                        <div style="margin-bottom: 12px;"><label style="display:block;font-size:12px;font-weight:600;color:${labelColor};margin-bottom:4px;">${optionLabel} <span style="color:#ea580c">*</span></label><select name="${optionName}" required style="width:100%;padding:10px;border:1px solid ${borderColor};border-radius:8px;background:white;">${optionHtml}</select></div>
                    `;
                }
            }

            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';
            messageEl.setAttribute('data-form-type', config.formType);
            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width:100%;height:100%;object-fit:contain;padding:0;background:white;border-radius:50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width:100% !important;overflow:visible !important;display:flex !important;justify-content:center !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width:${formMaxWidth} !important;width:100% !important;padding:0 !important;min-width:280px !important;display:block !important;">
                        <div style="background:${config.background};border-radius:18px;padding:20px 18px;box-shadow:0 4px 12px rgba(0,0,0,0.08);width:100%;box-sizing:border-box;max-width:100%;overflow:hidden;border:1px solid ${config.border};">
                            <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;padding-bottom:14px;border-bottom:2px solid ${config.border};">
                                <div style="width:40px;height:40px;background:linear-gradient(135deg, #d4af37 0%, #b8860b 100%);border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.12);flex-shrink:0;color:white;font-size:18px;">${config.icon}</div>
                                <div style="flex:1;min-width:0;">
                                    <h3 style="margin:0;font-size:16px;font-weight:700;color:${config.accent};letter-spacing:-0.3px;line-height:1.3;">${config.title}</h3>
                                    <p style="margin:3px 0 0 0;font-size:12px;color:${config.accent};opacity:0.8;font-weight:400;line-height:1.4;">${config.description}</p>
                                </div>
                            </div>
                            <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleLeadFormSubmitFromChat(event)" data-lead-type="${leadType}" style="margin:0;width:100%;box-sizing:border-box;">
                                <input type="hidden" name="lead_type" value="${leadType}">
                                ${detailHtml}
                                <button type="submit" style="width:100%;padding:12px;background:linear-gradient(135deg, #d4af37 0%, #b8860b 100%);color:white;border:none;border-radius:10px;font-weight:700;cursor:pointer;">${config.submitLabel}</button>
                            </form>
                        </div>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();
            this.messages.push({
                sender: 'bot',
                message: `${config.title} Form`,
                timestamp: timestamp,
                isForm: true,
                formType: config.formType
            });
        }

        async handleLeadFormSubmitFromChat(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');
            const leadType = form.dataset.leadType || form.querySelector('input[name="lead_type"]')?.value || 'contact_us';
            const originalText = btn ? btn.textContent : 'Submit';

            if (btn) {
                btn.disabled = true;
                btn.textContent = this.t('sending') || 'Sending...';
            }

            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';

                if (leadType === 'contact_us') {
                    const name = form.querySelector('input[name="name"]').value.trim();
                    const email = form.querySelector('input[name="email"]').value.trim();
                    const phone = form.querySelector('input[name="phone"]').value.trim();
                    const subject = form.querySelector('input[name="subject"]').value.trim();
                    const message = form.querySelector('textarea[name="message"]').value.trim();
                    const validationErrors = this._validateContactForm({ name, email, phone, message });
                    if (validationErrors.length > 0) {
                        if (btn) {
                            btn.disabled = false;
                            btn.textContent = originalText;
                        }
                        this.showToast(validationErrors[0], 'error', 4000);
                        return;
                    }

                    let payload = {
                        name,
                        email,
                        phone,
                        issue_type: "General Inquiry",
                        issue: subject || "Contact Form Submission",
                        message,
                        session_id: this.conversationId || this.generateSessionId(),
                    };
                    payload = this.prepareLeadSubmissionPayload(payload);
                    payload.marketing_opt_in = form.querySelector('input[name="marketing_opt_in"]')?.checked || false;
                    await this.startLeadOtpVerification({
                        form,
                        email,
                        leadType,
                        requestUrl: `${baseUrl}/api/v1/helpdesk/tickets`,
                        requestPayload: payload,
                        submitLabel: 'Submit Request',
                        successMessageBuilder: () => `<div style="padding:20px;text-align:center;color:#15803d;"><b>${this.t('formSubmitSuccess') || 'Submitted successfully'}</b><br>${this.t('formSubmitSuccessDetail') || 'Our team will get back to you shortly.'}</div>`,
                        onSuccess: async (result) => {
                            await this.sendToConversation(
                                `[CONTACT_FORM_SUBMISSION] name: ${name}, email: ${email}, subject: ${subject || 'General'}`,
                                { form_type: 'contact_us', lead_type: 'contact_us', idempotency_key: payload.idempotency_key, is_duplicate: result.is_duplicate || false },
                                true
                            );
                        }
                    });
                    return;
                }

                const data = Object.fromEntries(new FormData(form).entries());
                const name = String(data.name || '').trim();
                const email = String(data.email || '').trim();
                const phone = String(data.phone || '').trim();
                const validationErrors = this._validateContactForm({ name, email, phone, message: '' });
                if (validationErrors.length > 0) {
                    throw new Error(validationErrors[0]);
                }

                let interest = '';
                let message = '';
                let additionalNotes = '';
                let acknowledgement = 'Thank you. Our team will contact you shortly.';
                let successTone = '#15803d';

                if (leadType === 'bridal_enquiry') {
                    if (!data.event_date || !data.occasion) {
                        throw new Error('Please fill required bridal details');
                    }
                    interest = `Bridal: ${data.occasion} - ${data.service_type}`;
                    message = `Bridal Enquiry for ${data.occasion} on ${data.event_date}. Service: ${data.service_type}`;
                    additionalNotes = `Event Date: ${data.event_date}`;
                    acknowledgement = 'Thank you! Our bridal expert will contact you shortly.';
                    successTone = '#db2777';
                } else if (leadType === 'offer_enquiry') {
                    interest = `Offer: ${data.interest}`;
                    message = `User is interested in ${data.interest}`;
                    acknowledgement = 'Details sent! We will email you our latest offers shortly.';
                    successTone = '#b45309';
                } else if (leadType === 'membership_enquiry') {
                    interest = `Membership: ${data.package}`;
                    message = `Interested in ${data.package} Membership`;
                    acknowledgement = `We'll contact you shortly regarding the ${data.package} Membership.`;
                    successTone = '#b45309';
                }

                const leadData = this.prepareLeadSubmissionPayload({
                    session_id: this.conversationId || this.getOrCreateSessionId(),
                    customer_name: name,
                    email: email,
                    phone: phone || undefined,
                    interest: interest,
                    lead_source: 'chatbot',
                    lead_type: leadType,
                    message: message,
                    additional_notes: additionalNotes || undefined
                });
                await this.startLeadOtpVerification({
                    form,
                    email,
                    leadType,
                    requestUrl: `${baseUrl}/submit-lead`,
                    requestPayload: leadData,
                    submitLabel: 'Submit Enquiry',
                    successMessageBuilder: (result) => `<div style="text-align:center;padding:20px;color:${successTone};"><strong>Success!</strong><br>${result.message || acknowledgement}</div>`,
                    onSuccess: async () => {
                        await this.sendToConversation(
                            `[LEAD_FORM_SUBMISSION] type: ${leadType}, name: ${name}, email: ${email}, interest: ${interest}`,
                            { form_type: 'lead', lead_type: leadType, idempotency_key: leadData.idempotency_key || null },
                            true
                        );
                    }
                });
            } catch (error) {
                console.error('Lead form submission failed:', error);
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = originalText;
                }
                this.showToast(error.message || 'Submission failed. Please try again.', 'error', 4000);
            }
        }

        async startLeadOtpVerification({
            form,
            email,
            leadType,
            requestUrl,
            requestPayload,
            submitLabel = 'Submit Request',
            successMessageBuilder = null,
            onSuccess = null
        }) {
            const normalizedEmail = String(email || '').trim().toLowerCase();
            if (!normalizedEmail) {
                throw new Error('Please enter a valid email address');
            }

            const otpPurpose = 'lead_form';
            const otpResult = await this.calendly.sendOtp(normalizedEmail, otpPurpose, 'email');
            if (!otpResult.success) {
                throw new Error(otpResult.message || 'Failed to send OTP');
            }

            this.pendingLeadSubmission = {
                leadType,
                email: normalizedEmail,
                otpPurpose,
                requestUrl,
                requestPayload,
                successMessageBuilder,
                onSuccess
            };
            this.pendingOtpContext = {
                kind: 'lead',
                identifier: normalizedEmail,
                identifierType: 'email',
                purpose: otpPurpose,
                submitLabel,
                progressLabel: 'Submitting...',
                title: 'Verify Your Email',
                description: 'Enter the code sent to your email to submit this request.',
                privacyMessage: 'We only use your email to verify this request and send the follow-up.'
            };

            this.showOtpFormInChat(normalizedEmail, 'email', {
                title: 'Verify Your Email',
                description: 'Enter the code sent to your email to submit this request.',
                submitLabel,
                privacyMessage: 'We only use your email to verify this request and send the follow-up.'
            });

            const container = form.closest('.mobilolite-new-message-bubble');
            if (container) {
                container.innerHTML = `<div style="padding:20px;text-align:center;color:#3b82f6;background:#eff6ff;border-radius:12px">
                    <div style="font-size:24px;margin-bottom:8px">📩</div>
                    <b>Code Sent!</b><br>
                    Please enter the 6-digit code sent to your email:<br>
                    <b>${normalizedEmail}</b>
                </div>`;
            }

            this.scrollToBottom();
        }

        async finalizeLeadSubmission(token, form) {
            const pendingLead = this.pendingLeadSubmission;
            if (!pendingLead) {
                throw new Error('Verification session expired. Please try again.');
            }

            const payload = {
                ...pendingLead.requestPayload,
                otp_token: token,
                otp_identifier: pendingLead.email,
                otp_identifier_type: 'email',
                otp_purpose: pendingLead.otpPurpose
            };
            const response = await fetch(pendingLead.requestUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || result.success === false) {
                throw new Error(result?.detail?.message || result?.detail || result?.message || 'Failed to submit');
            }

            const container = form.closest('.mobilolite-new-message-bubble');
            if (container) {
                const successHtml = typeof pendingLead.successMessageBuilder === 'function'
                    ? pendingLead.successMessageBuilder(result)
                    : '<div style="text-align:center;padding:20px;color:#15803d;"><strong>Success!</strong><br>Your request has been submitted.</div>';
                container.innerHTML = successHtml;
            }

            if (typeof pendingLead.onSuccess === 'function') {
                await pendingLead.onSuccess(result, payload);
            }

            this.pendingLeadSubmission = null;
            this.pendingOtpContext = null;
            this.scrollToBottom();
        }

        // Track first touch
        initAttribution() {
            if (!localStorage.getItem('_first_touch_url')) {
                localStorage.setItem('_first_touch_url', window.location.href);
                localStorage.setItem('_first_touch_time', new Date().toISOString());
            }

            // Track entry page per session
            if (!sessionStorage.getItem('_entry_page')) {
                sessionStorage.setItem('_entry_page', window.location.pathname);
            }

            // Increment page views
            const views = parseInt(sessionStorage.getItem('_pages_viewed') || '0');
            sessionStorage.setItem('_pages_viewed', String(views + 1));
        }

        async handleContactUsSubmitFromChatEnhanced(event) {
            return this.handleLeadFormSubmitFromChat(event);
        }

        // ── Fix #3: Schema-Aware Validation Helpers ──

        async _fetchValidationRules() {
            try {
                const cached = sessionStorage.getItem('mobilolite_validation_rules');
                if (cached) {
                    this._validationRules = JSON.parse(cached);
                    return;
                }
                const baseUrl = this.config?.apiEndpoint?.baseUrl || '';
                const locale = this.currentLanguage || 'en';
                const resp = await fetch(`${baseUrl}/api/v1/leads-integration/schema?locale=${locale}`);
                if (resp.ok) {
                    const data = await resp.json();
                    this._validationRules = data.validation_rules || null;
                    sessionStorage.setItem('mobilolite_validation_rules', JSON.stringify(this._validationRules));
                }
            } catch (e) {
                console.warn('[Chatbot] Schema validation rules fetch failed (using local defaults):', e.message);
            }
        }

        _validateContactForm({ name, email, phone, message }) {
            const errors = [];
            const rules = this._validationRules || {};

            // Name validation
            const nameMinLen = rules.name?.min_length || 2;
            const nameMaxLen = rules.name?.max_length || 200;
            if (!name) {
                errors.push(this.t('formFieldsRequired'));
            } else if (name.length < nameMinLen) {
                errors.push(`Name must be at least ${nameMinLen} characters`);
            } else if (name.length > nameMaxLen) {
                errors.push(`Name is too long (max ${nameMaxLen} characters)`);
            }

            // Email validation
            if (!email) {
                errors.push(this.t('formFieldsRequired'));
            } else {
                // Basic email format
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    errors.push('Please enter a valid email address');
                }
                // Disposable email domain check (mirrors backend)
                const disposableDomains = new Set([
                    'mailinator.com', 'guerrillamail.com', 'throwaway.email', 'tempmail.com',
                    'yopmail.com', 'sharklasers.com', 'guerrillamailblock.com', 'grr.la',
                    'dispostable.com', 'maildrop.cc', 'temp-mail.org'
                ]);
                const emailDomain = email.split('@')[1]?.toLowerCase();
                if (emailDomain && disposableDomains.has(emailDomain)) {
                    errors.push('Please use a valid email address (disposable emails not accepted)');
                }
            }

            // Phone validation (optional but format-checked if provided)
            if (phone) {
                const phoneRegex = /^[\+]?[\d\s\-\(\)]{7,20}$/;
                if (!phoneRegex.test(phone)) {
                    errors.push('Please provide a valid phone number (7-20 digits)');
                }
            }

            // Message validation
            const msgMaxLen = rules.message?.max_length || 10000;
            if (message && message.length > msgMaxLen) {
                errors.push(`Message is too long (max ${msgMaxLen.toLocaleString()} characters)`);
            }

            return errors;
        }

        _highlightInvalidFields(form, errors) {
            // Reset all field borders first
            form.querySelectorAll('input, textarea').forEach(el => {
                el.style.borderColor = '#e2e8f0';
            });

            // Check each field and highlight if relevant error exists
            const errorText = errors.join(' ').toLowerCase();
            const fieldMap = {
                'name': ['name', 'characters'],
                'email': ['email', 'disposable'],
                'phone': ['phone', 'digits'],
                'message': ['message', 'long']
            };

            for (const [fieldName, keywords] of Object.entries(fieldMap)) {
                if (keywords.some(kw => errorText.includes(kw))) {
                    const field = form.querySelector(`[name="${fieldName}"]`);
                    if (field) {
                        field.style.borderColor = '#ef4444';
                        field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
                        // Reset on input
                        field.addEventListener('input', function resetBorder() {
                            field.style.borderColor = '#e2e8f0';
                            field.style.boxShadow = 'none';
                            field.removeEventListener('input', resetBorder);
                        }, { once: true });
                    }
                }
            }
        }

        // --- State Persistence Methods ---

        saveState() {
            const state = {
                messages: this.messages,
                conversationId: this.conversationId,
                isHandoffMode: this.isHandoffMode,
                handoffStatus: this.handoffStatus,
                waitingForHelpdeskMessage: this.waitingForHelpdeskMessage,
                timestamp: Date.now()
            };
            localStorage.setItem('mobilolite_chat_state', JSON.stringify(state));
        }

        loadState() {
            try {
                const savedState = localStorage.getItem('mobilolite_chat_state');
                if (savedState) {
                    const state = JSON.parse(savedState);

                    // Restore state variables
                    this.messages = state.messages || [];
                    this.conversationId = state.conversationId;
                    this.isHandoffMode = state.isHandoffMode;
                    this.handoffStatus = state.handoffStatus;
                    this.waitingForHelpdeskMessage = state.waitingForHelpdeskMessage;

                    // Restore UI based on state
                    if (this.messages.length > 0) {
                        this.restoreMessages();
                    }

                    if (this.isHandoffMode) {
                        this.updateHandoffStatusUI();
                        // Optional: Reconnect websocket if needed
                        // this.reconnectHandoff(); 
                    }
                }
            } catch (e) {
                console.error('Failed to load chat state:', e);
            }
        }

        // --- Draft Persistence for Booking Form ---
        saveDraft(form) {
            if (!form) return;
            try {
                const formData = new FormData(form);
                const draft = Object.fromEntries(formData.entries());
                // Add conversation ID to prevent cross-session conflicts
                draft._conversationId = this.conversationId;
                draft._timestamp = Date.now();
                localStorage.setItem('glamour_booking_draft', JSON.stringify(draft));
                console.log('📝 Draft saved:', draft);
            } catch (e) {
                console.warn('Failed to save draft:', e);
            }
        }

        loadDraft() {
            try {
                const savedDraft = localStorage.getItem('glamour_booking_draft');
                if (savedDraft) {
                    const draft = JSON.parse(savedDraft);
                    // Check if draft is less than 30 minutes old
                    const thirtyMinutes = 30 * 60 * 1000;
                    if (draft._timestamp && (Date.now() - draft._timestamp) < thirtyMinutes) {
                        return draft;
                    } else {
                        // Expired draft, remove it
                        localStorage.removeItem('glamour_booking_draft');
                    }
                }
            } catch (e) {
                console.warn('Failed to load draft:', e);
            }
            return null;
        }

        clearDraft() {
            localStorage.removeItem('glamour_booking_draft');
            console.log('🗑️ Draft cleared');
        }

        // --- Inline Error Display (replaces intrusive alerts) ---
        showFormError(selector, message) {
            const errorEl = document.querySelector(selector);
            if (errorEl) {
                errorEl.textContent = message;
                errorEl.style.display = 'block';
                // Scroll error into view
                errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // Auto-hide after 6 seconds
                setTimeout(() => {
                    errorEl.style.display = 'none';
                }, 6000);
            } else {
                // Fallback to console if selector not found
                console.error('Form Error:', message);
            }
        }

        // --- Pre-flight Stylist Availability Check ---
        async checkStylistsAvailable() {
            try {
                const baseUrl = this.config.apiEndpoint.baseUrl || '';
                const tenantId = this.config.tenantId || 'default';
                // Try to fetch stylists count from API
                const response = await fetch(`${baseUrl}/api/v1/stylists?tenant_id=${tenantId}&count_only=true`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' }
                });
                if (response.ok) {
                    const data = await response.json();
                    // Check if stylists exist - handle both count_only response and full list
                    if (data.count !== undefined) {
                        this.hasStylists = data.count > 0;
                    } else if (Array.isArray(data.stylists)) {
                        this.hasStylists = data.stylists.length > 0;
                    } else if (Array.isArray(data)) {
                        this.hasStylists = data.length > 0;
                    }
                    console.log('💇 Stylists availability:', this.hasStylists);
                }
            } catch (e) {
                // Fail silently - will use fallback CTA label
                console.warn('Stylists pre-check failed, using fallback:', e.message);
                this.hasStylists = false;
            }
        }

        restoreMessages() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Clear welcome message if we have restored messages
            // chatArea.innerHTML = ''; 

            this.messages.forEach(msg => {
                // Avoid duplicating the initial welcome message if it's already there
                // For now, we'll just check if it's in the DOM? 
                // Simpler: Just render user and bot messages.
                // We need to recreate the DOM elements for each message type.

                if (msg.sender === 'user') {
                    // Re-render user message
                    const messageEl = document.createElement('div');
                    messageEl.className = 'mobilolite-new-message user';
                    messageEl.innerHTML = `
                        <div class="mobilolite-new-message-avatar">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px; color: white;">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        </div>
                        <div class="mobilolite-new-message-content">
                            <div class="mobilolite-new-message-bubble">
                                ${this.parseMarkdown(msg.message)}
                            </div>
                            <div class="mobilolite-new-message-time">
                                ${new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • You
                            </div>
                        </div>
                    `;
                    chatArea.appendChild(messageEl);
                } else if (msg.sender === 'bot') {
                    // Re-render bot message
                    const messageEl = document.createElement('div');
                    messageEl.className = 'mobilolite-new-message';
                    messageEl.innerHTML = `
                        <div class="mobilolite-new-message-avatar">
                            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                        </div>
                        <div class="mobilolite-new-message-content">
                            <div class="mobilolite-new-message-bubble">
                                ${this.parseMarkdown(msg.message)}
                            </div>
                            <div class="mobilolite-new-message-time">
                                ${this.config.userName} • ${new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <div class="mobilolite-feedback-actions">
                                <button class="mobilolite-feedback-btn like" onclick="this.classList.toggle('active'); this.parentElement.querySelector('.dislike').classList.remove('active')">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                                </button>
                                <button class="mobilolite-feedback-btn dislike" onclick="this.classList.toggle('active'); this.parentElement.querySelector('.like').classList.remove('active')">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path></svg>
                                </button>
                                <button class="mobilolite-feedback-btn copy" onclick="navigator.clipboard.writeText(this.closest('.mobilolite-new-message-content').querySelector('.mobilolite-new-message-bubble').textContent.trim())">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                </button>
                                <button class="mobilolite-feedback-btn speaker" onclick="window.mobiloliteWidgetNew.handleTTS(this.closest('.mobilolite-new-message-content').querySelector('.mobilolite-new-message-bubble').textContent.trim(), this)">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                                </button>
                            </div>
                        </div>
                    `;
                    chatArea.appendChild(messageEl);
                } else if (msg.sender === 'agent') {
                    // Re-render agent message
                    const messageEl = document.createElement('div');
                    messageEl.className = 'mobilolite-new-message';
                    messageEl.innerHTML = `
                        <div class="mobilolite-new-message-avatar" style="background: #22c55e;">
                            👤
                        </div>
                        <div class="mobilolite-new-message-content">
                            <div class="mobilolite-new-message-bubble" style="background: #dcfce7; border: 1px solid #22c55e;">
                                ${this.parseMarkdown(msg.message)}
                            </div>
                            <div class="mobilolite-new-message-time">
                                Agent • ${new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    `;
                    chatArea.appendChild(messageEl);
                }
            });


            // Re-add suggestion chips for quick access
            this.addSuggestionChips([
                { labelKey: 'bookAppointment', label: 'Book Appointment', icon: '📅' },
                { labelKey: 'servicesPricing', label: 'Our Services', icon: '💎' },
                { labelKey: 'findStylist', label: 'Our Stylists', icon: '✂️' },
                { labelKey: 'myBookings', label: 'My Bookings', icon: '🗓️' },
                { labelKey: 'offersPackages', label: 'Offers & Packages', icon: '🎁' },
                { labelKey: 'bridalSpecial', label: 'Bridal Services', icon: '👰' }
            ]);

            this.scrollToBottom();
        }

        scrollToBottom() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (chatArea) {
                // Use setTimeout to ensure DOM is fully updated
                setTimeout(() => {
                    chatArea.scrollTop = chatArea.scrollHeight;
                }, 100);
            }
        }

        async fetchConfig() {
            try {
                // Fetch config from backend
                const baseUrl = this.config.apiEndpoint.baseUrl || '';
                const response = await fetch(`${baseUrl}/api/v1/chatbot-config/`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.success && data.config) {
                        this.chatbotConfig = data.config;
                        console.log('✅ Chatbot config loaded:', this.chatbotConfig);

                        // Update main config defaults
                        if (this.chatbotConfig.bot_name) {
                            this.config.title = this.chatbotConfig.bot_name;
                            const titleEl = this.container ? this.container.querySelector('.mobilolite-new-user-details h3') : null;
                            if (titleEl) titleEl.innerText = this.chatbotConfig.bot_name;
                        }
                        if (this.chatbotConfig.bot_avatar) {
                            this.config.botAvatar = this.chatbotConfig.bot_avatar;
                            const avatarEl = this.container ? this.container.querySelector('.mobilolite-new-avatar img') : null;
                            if (avatarEl) avatarEl.src = this.chatbotConfig.bot_avatar;
                        }

                        // Update translations if needed
                        if (this.chatbotConfig.welcome_message) {
                            // Update for all languages or just current
                            if (TRANSLATIONS[this.currentLanguage]) {
                                TRANSLATIONS[this.currentLanguage].welcomeMessage = this.chatbotConfig.welcome_message;
                            }
                            this.config.welcomeMessage = this.chatbotConfig.welcome_message;
                        }
                    }
                }
            } catch (error) {
                console.error('❌ Failed to fetch chatbot config:', error);
            }
        }

        async fetchStylists() {
            try {
                this.isProcessing = true;
                const baseUrl = this.config.apiEndpoint.baseUrl || '';
                const response = await fetch(`${baseUrl}/api/v1/stylists`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.success && data.stylists && data.stylists.length > 0) {
                        this.renderStylistCards(data.stylists);
                    } else {
                        // Show fallback message with booking CTA when no stylists available
                        console.warn('⚠️ API returned no stylists. Showing fallback message.');
                        this.showNoStylistsFallback();
                    }
                } else {
                    this.addBotMessage('Sorry, I encountered an error fetching the stylists.');
                }
            } catch (error) {
                console.error('Error fetching stylists:', error);
                this.addBotMessage('Sorry, I couldn\'t connect to the server to find stylists.');
            } finally {
                this.isProcessing = false;
            }
        }

        // Fallback UI when no stylists are available
        showNoStylistsFallback() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            const fallbackHtml = `
                <div style="background: linear-gradient(135deg, #f8fafc 0%, #fff 100%); border-radius: 16px; padding: 24px; text-align: center; border: 1px solid #e2e8f0; max-width: 320px; margin: 10px auto;">
                    <div style="width: 56px; height: 56px; background: #fef3c7; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
                        <span style="font-size: 28px;">✨</span>
                    </div>
                    <h3 style="margin: 0 0 8px; color: #1e293b; font-size: 16px; font-weight: 600;">Our Stylists Are In High Demand!</h3>
                    <p style="margin: 0 0 16px; color: #64748b; font-size: 13px; line-height: 1.5;">
                        All our expert stylists are currently booked. Book an appointment and we'll match you with the next available stylist.
                    </p>
                    <button onclick="window.mobiloliteWidgetNew.showBookMeetingFormInChat()" style="width: 100%; padding: 12px 18px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3); transition: all 0.2s;">
                        📅 Book Next Available Slot
                    </button>
                    <p style="margin: 12px 0 0; font-size: 11px; color: #94a3b8;">We'll confirm your stylist via SMS</p>
                </div>
            `;

            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';
            const avatarHtml = `
                <div class="mobilolite-new-message-avatar">
                   <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>`;

            messageEl.innerHTML = avatarHtml + `
                <div class="mobilolite-new-message-content" style="justify-content: flex-start;">
                    <div class="mobilolite-new-message-bubble" style="background: transparent; box-shadow: none; padding: 0; max-width: 340px;">
                        ${fallbackHtml}
                    </div>
                </div>`;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();
            this.messages.push({ sender: 'bot', message: 'No stylists available - showing booking fallback', timestamp: new Date().toISOString() });
        }

        handleStylistBooking(stylistName) {
            if (this.checkInteractionBlock()) return;
            this.closeDropdown();
            this.resetInactivityTimer();

            try {
                const existingDraft = this.loadDraft() || {};
                const updatedDraft = {
                    ...existingDraft,
                    preferred_stylist: stylistName,
                    _conversationId: this.conversationId,
                    _timestamp: Date.now()
                };
                localStorage.setItem('glamour_booking_draft', JSON.stringify(updatedDraft));
            } catch (e) {
                console.warn('Failed to prefill stylist booking draft:', e);
            }

            this.showBookMeetingFormInChat();
        }

        // ============================================================================
        // MY BOOKINGS - View, Reschedule, Cancel
        // ============================================================================

        async showMyBookings() {
            this.myBookingsVerifiedEmail = null;
            this.myBookingsFlowActive = true;
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (chatArea) {
                const existingChips = chatArea.querySelector('#mobilolite-welcome-chips');
                if (existingChips) existingChips.remove();
            }
            const formHtml = `
                <div style="background: #f8fafc; border-radius: 12px; padding: 16px; margin-top: 8px;">
                    <h4 style="margin: 0 0 12px; font-size: 14px; color: #1e293b;">Find Your Bookings</h4>
                    <p style="margin: 0 0 12px; font-size: 12px; color: #64748b;">Enter the email used during booking. We will send a verification code before showing your appointments.</p>
                    <div style="margin-bottom: 12px;">
                        <input type="email" id="booking-lookup-email" placeholder="Email address" 
                               style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box;">
                    </div>
                    <button onclick="window.mobiloliteWidgetNew.startMyBookingsLookup()" 
                            style="width: 100%; padding: 10px; background: #2563eb; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                        Email Me a Verification Code
                    </button>
                </div>
            `;

            this.addBotMessage('Let me help you find your bookings:', null, null, true, formHtml);
        }

        async startMyBookingsLookup() {
            const emailInput = document.getElementById('booking-lookup-email');
            const email = String(emailInput?.value || '').trim().toLowerCase();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            const otpResult = await this.sendLeadEmailOtp(email);
            if (!otpResult.success) {
                this.addBotMessage('❌ ' + (otpResult.message || 'Could not send the verification code.'));
                return;
            }

            this.addBotMessage(`📧 We sent a 6-digit verification code to ${email}. Enter it to view your bookings.`);
            this.showOTPVerificationStep(email, async () => {
                this.myBookingsVerifiedEmail = email;
                await this.fetchUserBookings(email);
            }, {
                identifierType: 'email',
                purpose: 'lead_lookup',
                title: 'Verify Your Email',
                description: `Enter the 6-digit code sent to <strong>${email}</strong>.`,
                helperText: 'We use this only to show and manage your bookings securely.'
            });
        }

        async fetchUserBookings(email = null) {
            const verifiedEmail = String(email || this.myBookingsVerifiedEmail || '').trim().toLowerCase();

            if (!verifiedEmail) {
                this.addBotMessage('❌ Please verify your email first.');
                return;
            }

            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const response = await fetch(`${baseUrl}/appointment/lead/appointments/${encodeURIComponent(verifiedEmail)}?user_type=customer`);
                const data = await response.json();

                if (response.ok) {
                    this.renderBookingsList(data.appointments || [], verifiedEmail);
                } else {
                    this.addBotMessage('❌ ' + (data.detail || 'Could not fetch bookings.'));
                }
            } catch (error) {
                console.error('Fetch bookings error:', error);
                this.addBotMessage('❌ Network error. Please try again.');
            }
        }

        renderBookingsList(appointments, email) {
            let html = '';
            const now = new Date();
            const activeAppointments = (appointments || []).filter(booking => (booking.status || '').toLowerCase() !== 'cancelled');
            const upcoming = activeAppointments.filter(booking => {
                const bookingDateTime = new Date(`${booking.date}T${booking.time}`);
                return !Number.isNaN(bookingDateTime.getTime()) && bookingDateTime >= now;
            });
            const past = activeAppointments.filter(booking => {
                const bookingDateTime = new Date(`${booking.date}T${booking.time}`);
                return Number.isNaN(bookingDateTime.getTime()) || bookingDateTime < now;
            });

            if (upcoming.length === 0 && past.length === 0) {
                html = `<div style="text-align: center; padding: 20px; color: #64748b;">
                    <p>No bookings found for ${email}.</p>
                    <button onclick="window.mobiloliteWidgetNew.openBookMeetingModal(false)" 
                            style="margin-top: 12px; padding: 10px 20px; background: #2563eb; color: white; border: none; border-radius: 8px; cursor: pointer;">
                        Book New Appointment
                    </button>
                </div>`;
            } else {
                // Upcoming bookings
                if (upcoming.length > 0) {
                    html += `<div style="margin-bottom: 16px;">
                        <h4 style="margin: 0 0 12px; font-size: 14px; color: #1e293b; display: flex; align-items: center; gap: 6px;">
                            📅 Upcoming Bookings (${upcoming.length})
                        </h4>`;

                    upcoming.forEach(booking => {
                        const dateTime = new Date(`${booking.date}T${booking.time}`);
                        const dateStr = dateTime.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
                        const timeStr = dateTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
                        const serviceName = booking.service_name || booking.service || 'Appointment';
                        const status = booking.status || 'confirmed';
                        const canManage = !['cancelled', 'completed'].includes(String(status).toLowerCase());

                        html += `
                            <div style="background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; margin-bottom: 8px;">
                                <div style="display: flex; justify-content: space-between; align-items: start;">
                                    <div>
                                        <div style="font-weight: 600; color: #1e293b; font-size: 14px;">${serviceName}</div>
                                        <div style="font-size: 12px; color: #64748b; margin-top: 4px;">${dateStr} at ${timeStr}</div>
                                        <div style="font-size: 11px; color: #22c55e; margin-top: 4px;">✓ ${status}</div>
                                    </div>
                                    <div style="display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end;">
                                        ${canManage ? `
                                            <button onclick="window.mobiloliteWidgetNew.initiateReschedule('${booking.id}', '${email}')" 
                                                    style="padding: 6px 10px; background: #f59e0b; color: white; border: none; border-radius: 6px; font-size: 11px; cursor: pointer;">
                                                Reschedule
                                            </button>
                                            <button onclick="window.mobiloliteWidgetNew.initiateCancel('${booking.id}', '${email}')" 
                                                    style="padding: 6px 10px; background: #ef4444; color: white; border: none; border-radius: 6px; font-size: 11px; cursor: pointer;">
                                                Cancel
                                            </button>
                                        ` : ''}
                                    </div>
                                </div>
                            </div>
                        `;
                    });
                    html += `</div>`;
                }

                // Past bookings (collapsed)
                if (past.length > 0) {
                    html += `<div>
                        <h4 style="margin: 0 0 8px; font-size: 13px; color: #94a3b8;">Past Bookings (${past.length})</h4>
                        <div style="font-size: 12px; color: #94a3b8;">
                            ${past.slice(0, 3).map(b => `• ${b.service_name || b.service || 'Appointment'} - ${new Date(`${b.date}T${b.time}`).toLocaleDateString()}`).join('<br>')}
                        </div>
                    </div>`;
                }
            }

            this.addBotMessage('Here are your bookings:', null, null, true, `<div style="background: #f8fafc; border-radius: 12px; padding: 16px;">${html}</div>`);
        }

        async initiateReschedule(bookingId, email) {
            const verifiedEmail = String(this.myBookingsVerifiedEmail || '').trim().toLowerCase();
            if (!verifiedEmail || verifiedEmail !== String(email || '').trim().toLowerCase()) {
                this.addBotMessage('❌ Please verify your email again from My Bookings before rescheduling.');
                return;
            }
            this.showRescheduleForm(bookingId);
        }

        showRescheduleForm(bookingId) {
            const today = new Date().toISOString().split('T')[0];
            const formHtml = `
                <div style="background: #fef3c7; border-radius: 12px; padding: 16px; border: 1px solid #fcd34d;">
                    <h4 style="margin: 0 0 12px; font-size: 14px; color: #92400e;">📅 Reschedule Appointment</h4>
                    <div style="margin-bottom: 12px;">
                        <label style="font-size: 12px; color: #78350f; font-weight: 600;">New Date *</label>
                        <input type="date" id="reschedule-date" min="${today}" required
                               style="width: 100%; padding: 10px; border: 1px solid #fcd34d; border-radius: 8px; margin-top: 4px; box-sizing: border-box;">
                    </div>
                    <div style="margin-bottom: 12px;">
                        <label style="font-size: 12px; color: #78350f; font-weight: 600;">New Time *</label>
                        <input type="time" id="reschedule-time" required
                               style="width: 100%; padding: 10px; border: 1px solid #fcd34d; border-radius: 8px; margin-top: 4px; box-sizing: border-box;">
                    </div>
                    <button onclick="window.mobiloliteWidgetNew.submitReschedule('${bookingId}')" 
                            style="width: 100%; padding: 10px; background: #f59e0b; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                        Confirm Reschedule
                    </button>
                </div>
            `;

            this.addBotMessage('✅ Verified! Select your new preferred date and time:', null, null, true, formHtml);
        }

        async submitReschedule(bookingId) {
            const date = document.getElementById('reschedule-date')?.value;
            const time = document.getElementById('reschedule-time')?.value;

            if (!date || !time) {
                alert('Please select both date and time');
                return;
            }

            // Validate future datetime
            const newDateTime = new Date(`${date}T${time}`);
            if (newDateTime <= new Date()) {
                alert('❌ Please select a future date and time');
                return;
            }

            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const response = await fetch(`${baseUrl}/appointment/lead/appointments/${bookingId}/reschedule?user_type=customer`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        new_date: date,
                        new_time: time,
                        reason: 'Rescheduled from chatbot'
                    })
                });

                const data = await response.json();
                if (response.ok && data.status === 'success') {
                    this.addBotMessage(`✅ **Booking Rescheduled!**\n\nYour new appointment is on **${new Date(`${data.new_date}T${data.new_time}`).toLocaleString('en-IN')}**.\n\nYou will receive a confirmation shortly.`);
                    await this.fetchUserBookings();
                } else {
                    this.addBotMessage('❌ ' + (data.detail || 'Failed to reschedule. Please try again.'));
                }
            } catch (error) {
                console.error('Reschedule error:', error);
                this.addBotMessage('❌ Network error. Please try again.');
            }
        }

        async initiateCancel(bookingId, email) {
            const verifiedEmail = String(this.myBookingsVerifiedEmail || '').trim().toLowerCase();
            if (!verifiedEmail || verifiedEmail !== String(email || '').trim().toLowerCase()) {
                this.addBotMessage('❌ Please verify your email again from My Bookings before cancelling.');
                return;
            }
            this.showCancelConfirmation(bookingId);
        }

        showCancelConfirmation(bookingId) {
            const formHtml = `
                <div style="background: #fef2f2; border-radius: 12px; padding: 16px; border: 1px solid #fecaca;">
                    <h4 style="margin: 0 0 12px; font-size: 14px; color: #991b1b;">⚠️ Cancel Appointment</h4>
                    <p style="font-size: 13px; color: #7f1d1d; margin: 0 0 12px;">Are you sure you want to cancel this booking? This action cannot be undone.</p>
                    <div style="margin-bottom: 12px;">
                        <label style="font-size: 12px; color: #991b1b; font-weight: 600;">Reason (optional)</label>
                        <textarea id="cancel-reason" placeholder="Why are you cancelling?" rows="2"
                                  style="width: 100%; padding: 10px; border: 1px solid #fecaca; border-radius: 8px; margin-top: 4px; box-sizing: border-box; resize: none;"></textarea>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <button onclick="this.closest('.mobilolite-new-message-bubble').innerHTML = '<div style=\\'text-align:center;color:#64748b\\'>Cancellation aborted</div>'" 
                                style="flex: 1; padding: 10px; background: #e5e7eb; color: #374151; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                            Keep Booking
                        </button>
                        <button onclick="window.mobiloliteWidgetNew.submitCancel('${bookingId}')" 
                                style="flex: 1; padding: 10px; background: #ef4444; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                            Yes, Cancel
                        </button>
                    </div>
                </div>
            `;

            this.addBotMessage('✅ Verified! Please confirm cancellation:', null, null, true, formHtml);
        }

        async submitCancel(bookingId) {
            const reason = document.getElementById('cancel-reason')?.value || '';

            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const response = await fetch(`${baseUrl}/appointment/lead/appointments/${bookingId}?user_type=customer`, {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        reason: reason
                    })
                });

                const data = await response.json();
                if (response.ok && data.status === 'success') {
                    this.addBotMessage(`✅ **Booking Cancelled**\n\nYour appointment has been cancelled successfully.\n\nWe hope to see you again soon!`);
                    await this.fetchUserBookings();
                } else {
                    this.addBotMessage('❌ ' + (data.detail || 'Failed to cancel. Please try again.'));
                }
            } catch (error) {
                console.error('Cancel error:', error);
                this.addBotMessage('❌ Network error. Please try again.');
            }
        }

        renderStylistCards(stylists) {
            const carouselId = `stylist-carousel-${Date.now()}`;
            this.hasStylists = Array.isArray(stylists) && stylists.length > 0;
            this.stylistCarouselData = { stylists, currentIndex: 0, carouselId };

            const renderStylistCard = (stylist, index, total) => `
                <div class="stylist-card-single" style="width: 100%; padding: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 12px; background: white;">
                    <div style="height: 180px; width: 100%; background-image: url('${stylist.photo || 'https://placehold.co/400x300/e0e0e0/333333?text=No+Photo'}'); background-size: cover; background-position: center;"></div>
                    <div style="padding: 16px; flex: 1; display: flex; flex-direction: column;">
                        <h3 style="margin: 0 0 4px; font-size: 16px; font-weight: 600; color: #1a1a1a;">${stylist.name}</h3>
                        <div style="font-size: 13px; color: #666; margin-bottom: 8px; font-weight: 500;">${stylist.designation || 'Stylist'}</div>
                        
                        <div style="font-size: 13px; color: #555; margin-bottom: 16px; flex: 1;">
                            ${stylist.rating ? `<div style="display: flex; align-items: center; margin-bottom: 4px;"><span style="color: #fbbf24; margin-right: 4px;">⭐</span> <strong>${stylist.rating}</strong>Rating</div>` : ''}
                            ${stylist.experience_years ? `<div style="margin-bottom: 4px;">✂️ <strong>${stylist.experience_years} Years</strong> Exp</div>` : ''}
                            ${stylist.specialization ? `<div style="margin-top: 6px; font-style: italic; color: #777; font-size: 12px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">"${stylist.specialization}"</div>` : ''}
                        </div>

                        <button class="mobilolite-job-apply-btn" 
                                onclick="window.mobiloliteWidgetNew.handleStylistBooking('${stylist.name.replace(/'/g, "\\'")}')" 
                                style="width: 100%; margin-top: auto; padding: 10px; border-radius: 8px; font-weight: 600; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: white; border: none; cursor: pointer; transition: all 0.3s;">
                            Book Appointment
                        </button>
                    </div>
                </div>
            `;

            const cardsHtml = `
                <div class="stylist-carousel-wrapper" id="${carouselId}" style="width: 100%;">
                    <!-- Card Container -->
                    <div class="stylist-card-container" id="${carouselId}-container" style="overflow: hidden; border-radius: 12px; border: 1px solid #e5e5e5;">
                        ${renderStylistCard(stylists[0], 0, stylists.length)}
                    </div>
                    
                    <!-- Navigation Controls -->
                    ${stylists.length > 1 ? `
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 12px; padding: 0 4px;">
                        <!-- Left Arrow -->
                        <button onclick="window.mobiloliteWidgetNew.navigateStylistCarousel(-1)" 
                                id="${carouselId}-prev"
                                style="width: 36px; height: 36px; border-radius: 50%; background: #f5f5f5; border: 1px solid #e0e0e0; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;"
                                onmouseover="this.style.background='#e0e0e0';"
                                onmouseout="this.style.background='#f5f5f5';">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="15 18 9 12 15 6"></polyline>
                            </svg>
                        </button>
                        
                        <!-- Pagination Dots & Counter -->
                        <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
                            <div style="display: flex; gap: 6px;">
                                ${stylists.map((_, i) => `
                                    <span class="stylist-dot" data-index="${i}" 
                                          onclick="window.mobiloliteWidgetNew.goToStylist(${i})"
                                          style="width: 8px; height: 8px; border-radius: 50%; background: ${i === 0 ? '#262626' : '#d1d5db'}; cursor: pointer; transition: all 0.2s;"></span>
                                `).join('')}
                            </div>
                            <div style="font-size: 11px; color: #888;">
                                <span id="${carouselId}-counter">1</span> of ${stylists.length} stylists
                            </div>
                        </div>
                        
                        <!-- Right Arrow -->
                        <button onclick="window.mobiloliteWidgetNew.navigateStylistCarousel(1)" 
                                id="${carouselId}-next"
                                style="width: 36px; height: 36px; border-radius: 50%; background: #f5f5f5; border: 1px solid #e0e0e0; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;"
                                onmouseover="this.style.background='#e0e0e0';"
                                onmouseout="this.style.background='#f5f5f5';">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>
                    </div>
                    ` : ''}
                </div>
            `;

            this.addBotMessage(`Here are our available stylists:`, null, null, true, cardsHtml);
        }

        navigateStylistCarousel(direction) {
            if (!this.stylistCarouselData) return;

            const { stylists, currentIndex, carouselId } = this.stylistCarouselData;
            let newIndex = currentIndex + direction;

            // Wrap around
            if (newIndex < 0) newIndex = stylists.length - 1;
            if (newIndex >= stylists.length) newIndex = 0;

            this.goToStylist(newIndex);
        }

        goToStylist(index) {
            if (!this.stylistCarouselData) return;

            const { stylists, carouselId } = this.stylistCarouselData;
            this.stylistCarouselData.currentIndex = index;

            const stylist = stylists[index];
            const container = document.getElementById(`${carouselId}-container`);
            const counter = document.getElementById(`${carouselId}-counter`);

            if (container) {
                container.innerHTML = `
                    <div class="stylist-card-single" style="width: 100%; padding: 0; display: flex; flex-direction: column; overflow: hidden; border-radius: 12px; background: white; animation: fadeIn 0.3s ease;">
                        <div style="height: 180px; width: 100%; background-image: url('${stylist.photo || 'https://placehold.co/400x300/e0e0e0/333333?text=No+Photo'}'); background-size: cover; background-position: center;"></div>
                        <div style="padding: 16px; flex: 1; display: flex; flex-direction: column;">
                            <h3 style="margin: 0 0 4px; font-size: 16px; font-weight: 600; color: #1a1a1a;">${stylist.name}</h3>
                            <div style="font-size: 13px; color: #666; margin-bottom: 8px; font-weight: 500;">${stylist.designation || 'Stylist'}</div>
                            
                            <div style="font-size: 13px; color: #555; margin-bottom: 16px; flex: 1;">
                                ${stylist.rating ? `<div style="display: flex; align-items: center; margin-bottom: 4px;"><span style="color: #fbbf24; margin-right: 4px;">⭐</span> <strong>${stylist.rating}</strong>Rating</div>` : ''}
                                ${stylist.experience_years ? `<div style="margin-bottom: 4px;">✂️ <strong>${stylist.experience_years} Years</strong> Exp</div>` : ''}
                                ${stylist.specialization ? `<div style="margin-top: 6px; font-style: italic; color: #777; font-size: 12px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">"${stylist.specialization}"</div>` : ''}
                            </div>

                            <button class="mobilolite-job-apply-btn" 
                                    onclick="window.mobiloliteWidgetNew.handleStylistBooking('${stylist.name.replace(/'/g, "\\'")}')" 
                                    style="width: 100%; margin-top: auto; padding: 10px; border-radius: 8px; font-weight: 600; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: white; border: none; cursor: pointer; transition: all 0.3s;">
                                Book Appointment
                            </button>
                        </div>
                    </div>
                `;
            }

            if (counter) {
                counter.textContent = index + 1;
            }

            // Update dots
            const wrapper = document.getElementById(carouselId);
            if (wrapper) {
                wrapper.querySelectorAll('.stylist-dot').forEach((dot, i) => {
                    dot.style.background = i === index ? '#262626' : '#d1d5db';
                });
            }
        }

        async init() {
            this.initAttribution();
            // Inject model-viewer script for 3D droid
            if (!document.querySelector('script[src*="model-viewer"]')) {
                const script = document.createElement('script');
                script.type = 'module';
                script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
                document.head.appendChild(script);
            }

            // Inject CSS
            const style = document.createElement('style');
            style.textContent = generateCSS();
            document.head.appendChild(style);

            // Create widget container
            this.container = document.createElement('div');
            this.container.className = 'mobilolite-new-widget';
            if (this.isMinimized) {
                this.container.classList.add('minimized');
            }


            // Apply position class
            if (this.config.position === 'bottom-left') {
                this.container.classList.add('position-left');
            }

            this.render();
            document.body.appendChild(this.container);

            // Create hidden file input for resume upload
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.id = 'mobilolite-file-input';
            fileInput.accept = '.pdf,.doc,.docx,.txt,.rtf';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', (e) => {
                this.handleFileUpload(e.target);
            });
            document.body.appendChild(fileInput);

            // Fetch dynamic configuration
            await this.fetchConfig();

            // Load custom DB localization
            await this.loadLocalization(this.currentLanguage || 'en');

            // Pre-flight check for stylist availability (for conditional CTA label)
            await this.checkStylistsAvailable();

            // Create floating welcome bubble - DISABLED (Replaced by Teaser Widget)
            // this.createWelcomeBubble();

            // Add welcome message
            if (!this.isMinimized) {
                const welcomeMsg = (this.chatbotConfig && this.chatbotConfig.welcome_message) ?
                    this.chatbotConfig.welcome_message :
                    this.t('welcomeMessage');

                this.addBotMessage(welcomeMsg, [], null, false, null, 'welcomeMessage').then(() => {
                    const ICON_MAP = {
                        'book': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
                        'stylist': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
                        'service': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
                        'offer': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>',
                        'member': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
                        'contact': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
                        'list': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>'
                    };

                    let chips = [];
                    if (this.chatbotConfig && this.chatbotConfig.cta_buttons && this.chatbotConfig.cta_buttons.length > 0) {
                        chips = this.chatbotConfig.cta_buttons
                            .filter(btn => btn.enabled !== false)
                            .sort((a, b) => (a.order || 0) - (b.order || 0))
                            .map(btn => {
                                let icon = btn.icon || '';
                                if (!icon && btn.label) {
                                    const labelLower = btn.label.toLowerCase();
                                    if (labelLower.includes('book') || labelLower.includes('appointment')) icon = ICON_MAP.book;
                                    else if (labelLower.includes('stylist')) icon = ICON_MAP.stylist;
                                    else if (labelLower.includes('service') || labelLower.includes('price')) icon = ICON_MAP.service;
                                    else if (labelLower.includes('offer') || labelLower.includes('package')) icon = ICON_MAP.offer;
                                    else if (labelLower.includes('member')) icon = ICON_MAP.member;
                                    else if (labelLower.includes('contact') || labelLower.includes('support')) icon = ICON_MAP.contact;
                                    else icon = ICON_MAP.list;
                                }
                                return {
                                    label: btn.label,
                                    text: btn.text || btn.label,
                                    icon: icon,
                                    action_type: btn.action_type
                                };
                            });
                    } else {
                        // Fallback defaults
                        chips = [
                            { label: 'Book Appointment', text: 'Book Appointment', icon: ICON_MAP.book, action_type: 'form' },
                            { label: 'My Bookings', text: 'My Bookings', icon: '🗓️', action_type: 'bookings' },
                            { label: 'Find Stylist', text: 'Find Stylist', icon: ICON_MAP.stylist, action_type: 'stylist' },
                            { label: 'Services & Pricing', text: 'Services & Pricing', icon: ICON_MAP.service, action_type: 'link' },
                            { label: 'Offers & Packages', text: 'Offers & Packages', icon: ICON_MAP.offer, action_type: 'form' }
                        ];
                    }

                    this.addSuggestionChips(chips);

                    // Auto-focus input
                    setTimeout(() => {
                        const input = this.container.querySelector('.mobilolite-new-input');
                        if (input) {
                            input.focus();
                        }
                    }, 500);
                });
            }

            // Auto-open after 3 seconds - DISABLED (only show welcome bubble)
            // setTimeout(() => {
            //     if (this.isMinimized && window.innerWidth > 600) {
            //         this.toggleMinimize();
            //     }
            // }, 3000);

            // Show floating welcome bubble after 2 seconds - DISABLED (Replaced by Teaser Widget)
            /*
            setTimeout(() => {
                this.showWelcomeBubble();
            }, 2000);
            */

            // Check attendance status if user is already authenticated
            const token = localStorage.getItem('mobilolite_auth_token');
            if (token) {
                this.isAuthenticated = true;
                // Check attendance status to update clock-in/out button
                this.checkAttendanceStatus();
            }

            // Check backend connection status on load
            this.checkConnection();

            // Connect to Realtime WebSocket
            this.connectWebSocket();

            // Start inactivity timer if widget is open (not minimized)
            if (!this.isMinimized) {
                // Reset last activity time when widget is first opened
                this.lastActivityTime = Date.now();
                this.startInactivityTimer();
            }
        }

        /**
         * Connect to backend WebSocket for real-time updates
         */
        connectWebSocket() {
            try {
                // Determine protocol (ws or wss) based on current page or config
                // Allow overriding via config if needed, otherwise derive from baseUrl
                let wsUrl;
                if (this.config.wsUrl) {
                    wsUrl = this.config.wsUrl;
                } else {
                    let baseUrl = this.config.apiEndpoint.baseUrl;
                    let protocol, host;

                    if (baseUrl) {
                        protocol = baseUrl.startsWith('https') ? 'wss:' : 'ws:';
                        host = baseUrl.replace(/^https?:\/\//, '');
                    } else {
                        protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
                        host = window.location.host;
                    }

                    // Remove trailing slash
                    if (host.endsWith('/')) host = host.slice(0, -1);

                    wsUrl = `${protocol}//${host}/api/v1/realtime/ws`;
                }

                console.log('Connecting to WebSocket:', wsUrl);

                this.socket = new WebSocket(wsUrl);

                this.socket.onopen = () => {
                    console.log('✅ WebSocket Connected');
                    this.schedulePing();
                };

                this.socket.onmessage = (event) => {
                    try {
                        const data = JSON.parse(event.data);
                        // console.log('📩 WebSocket Message:', data);

                        if (data.type === 'pong') {
                            // Pong received
                        } else if (data.type === 'session_update') {
                            // Handle session update
                            console.log('Session Update:', data.data);
                        }
                    } catch (e) {
                        console.error('Error parsing WebSocket message:', e);
                    }
                };

                this.socket.onclose = () => {
                    console.log('❌ WebSocket Disconnected. Reconnecting in 5s...');
                    setTimeout(() => this.connectWebSocket(), 5000);
                };

                this.socket.onerror = (error) => {
                    console.error('WebSocket Error:', error);
                };

            } catch (err) {
                console.error('Failed to connect to WebSocket:', err);
            }
        }

        schedulePing() {
            // Stop if socket is closed
            if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return;

            try {
                this.socket.send(JSON.stringify({ type: 'ping' }));
            } catch (e) {
                console.error('Error sending ping:', e);
            }

            setTimeout(() => this.schedulePing(), 30000); // Ping every 30s
        }

        render() {
            this.container.innerHTML = `
                <!-- Complex MakeMyTrip Style Teaser -->
                <div class="mobilolite-launcher-teaser">


                    <div class="mobilolite-teaser-input-wrapper">
                        <input type="text" 
                            class="mobilolite-teaser-input" 
                            placeholder="How can I help you today?" 
                            onkeydown="if(event.key === 'Enter') window.mobiloliteWidgetNew.handleTeaserSubmit(this.value)"
                        />
                        <div class="mobilolite-teaser-icon" onclick="window.mobiloliteWidgetNew.handleTeaserSubmit(this.previousElementSibling.value)">

                            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Chat" style="width: 100%; height: 100%; object-fit: contain; padding: 0;" />
                        </div>
                    </div>
                </div>

                <div class="mobilolite-new-header" onclick="window.mobiloliteWidgetNew.handleHeaderClick(event)">






                    <div class="mobilolite-new-user-info">
                <div class="mobilolite-new-avatar">
                    <img src="${this.config.botAvatar || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4='}" alt="Bot" style="width: 100%; height: 100%; border-radius: 50%; object-fit: contain; padding: 0px; background: white;">
                </div>
                <div class="mobilolite-new-user-details">
                    <h3>${this.config.title || 'Glamour Luxury Salon'}</h3>
                            <div class="mobilolite-connection-status connecting" id="mobilolite-connection-status">
                                <span class="mobilolite-connection-dot"></span>
                                <span id="mobilolite-connection-text">Connecting...</span>
                            </div>
                        </div>
                    </div>
                    <div class="mobilolite-new-header-icons">

                            <div class="mobilolite-language-selector" id="mobilolite-language-selector" onclick="event.stopPropagation(); window.mobiloliteWidgetNew.toggleLanguageMenu()">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="2" y1="12" x2="22" y2="12"></line>
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                                </svg>
                            </div>
                            <div class="mobilolite-language-menu" id="mobilolite-language-menu" onclick="event.stopPropagation()">
                                <div class="language-option active" data-lang="en" onclick="window.mobiloliteWidgetNew.changeLanguage('en')">
                                    <span class="language-flag">EN</span>
                                    <span class="language-name">English</span>
                                </div>
                                <div class="language-option" data-lang="ar" onclick="window.mobiloliteWidgetNew.changeLanguage('ar')">
                                    <span class="language-flag">AR</span>
                                    <span class="language-name">العربية</span>
                                </div>
                                <div class="language-option" data-lang="bn" onclick="window.mobiloliteWidgetNew.changeLanguage('bn')">
                                    <span class="language-flag">BN</span>
                                    <span class="language-name">বাংলা</span>
                                </div>
                                <div class="language-option" data-lang="zh" onclick="window.mobiloliteWidgetNew.changeLanguage('zh')">
                                    <span class="language-flag">ZH</span>
                                    <span class="language-name">中文</span>
                                </div>
                                <div class="language-option" data-lang="fa" onclick="window.mobiloliteWidgetNew.changeLanguage('fa')">
                                    <span class="language-flag">FA</span>
                                    <span class="language-name">فارسی</span>
                                </div>
                                <div class="language-option" data-lang="fr" onclick="window.mobiloliteWidgetNew.changeLanguage('fr')">
                                    <span class="language-flag">FR</span>
                                    <span class="language-name">Français</span>
                                </div>
                                <div class="language-option" data-lang="de" onclick="window.mobiloliteWidgetNew.changeLanguage('de')">
                                    <span class="language-flag">DE</span>
                                    <span class="language-name">Deutsch</span>
                                </div>
                                <div class="language-option" data-lang="gu" onclick="window.mobiloliteWidgetNew.changeLanguage('gu')">
                                    <span class="language-flag">GU</span>
                                    <span class="language-name">ગુજરાતી</span>
                                </div>
                                <div class="language-option" data-lang="hi" onclick="window.mobiloliteWidgetNew.changeLanguage('hi')">
                                    <span class="language-flag">HI</span>
                                    <span class="language-name">हिंदी</span>
                                </div>
                                <div class="language-option" data-lang="ja" onclick="window.mobiloliteWidgetNew.changeLanguage('ja')">
                                    <span class="language-flag">JA</span>
                                    <span class="language-name">日本語</span>
                                </div>
                                <div class="language-option" data-lang="kn" onclick="window.mobiloliteWidgetNew.changeLanguage('kn')">
                                    <span class="language-flag">KN</span>
                                    <span class="language-name">ಕನ್ನಡ</span>
                                </div>
                                <div class="language-option" data-lang="mr" onclick="window.mobiloliteWidgetNew.changeLanguage('mr')">
                                    <span class="language-flag">MR</span>
                                    <span class="language-name">मराठी</span>
                                </div>
                                <div class="language-option" data-lang="ps" onclick="window.mobiloliteWidgetNew.changeLanguage('ps')">
                                    <span class="language-flag">PS</span>
                                    <span class="language-name">پښتو</span>
                                </div>
                                <div class="language-option" data-lang="pt" onclick="window.mobiloliteWidgetNew.changeLanguage('pt')">
                                    <span class="language-flag">PT</span>
                                    <span class="language-name">Português</span>
                                </div>
                                <div class="language-option" data-lang="ru" onclick="window.mobiloliteWidgetNew.changeLanguage('ru')">
                                    <span class="language-flag">RU</span>
                                    <span class="language-name">Русский</span>
                                </div>
                                <div class="language-option" data-lang="es" onclick="window.mobiloliteWidgetNew.changeLanguage('es')">
                                    <span class="language-flag">ES</span>
                                    <span class="language-name">Español</span>
                                </div>
                                <div class="language-option" data-lang="ta" onclick="window.mobiloliteWidgetNew.changeLanguage('ta')">
                                    <span class="language-flag">TA</span>
                                    <span class="language-name">தமிழ்</span>
                                </div>
                                <div class="language-option" data-lang="te" onclick="window.mobiloliteWidgetNew.changeLanguage('te')">
                                    <span class="language-flag">TE</span>
                                    <span class="language-name">తెలుగు</span>
                                </div>
                                <div class="language-option" data-lang="tr" onclick="window.mobiloliteWidgetNew.changeLanguage('tr')">
                                    <span class="language-flag">TR</span>
                                    <span class="language-name">Türkçe</span>
                                </div>
                                <div class="language-option" data-lang="ur" onclick="window.mobiloliteWidgetNew.changeLanguage('ur')">
                                    <span class="language-flag">UR</span>
                                    <span class="language-name">اردو</span>
                                </div>
                            </div>
                            <div class="mobilolite-new-icon" onclick="event.stopPropagation(); window.mobiloliteWidgetNew.toggleDropdown()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </div>
                            <div class="mobilolite-new-dropdown" id="mobilolite-dropdown" onclick="event.stopPropagation()">
                                <div class="mobilolite-new-dropdown-item" onclick="window.mobiloliteWidgetNew.handleStartNewChat()">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="8" x2="12" y2="16"></line>
                                        <line x1="8" y1="12" x2="16" y2="12"></line>
                                    </svg>
                                    Start a New Chat
                                </div>

                                ${!this.isAuthenticated ? `
                                <a href="#" class="mobilolite-new-dropdown-item" onclick="event.preventDefault(); window.mobiloliteWidgetNew.handleContactUs()">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                    Talk to Human
                                </a>
                                ` : ''}
                            </div>
                            <div class="mobilolite-new-icon" onclick="event.stopPropagation(); window.mobiloliteWidgetNew.toggleFullscreen()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 3H21M21 3V9M21 3L14 10M9 21H3M3 21V15M3 21L10 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </div>
                            <div class="mobilolite-new-icon" onclick="event.stopPropagation(); window.mobiloliteWidgetNew.toggleMinimize()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </div>
                    </div>
                </div>
                
                <!-- Language Dropdown Menu -->
                <div class="mobilolite-language-menu" id="mobilolite-language-menu" onclick="event.stopPropagation()">
                    <div class="language-option active" data-lang="en" onclick="window.mobiloliteWidgetNew.changeLanguage('en')">
                        <span class="flag">EN</span> English
                    </div>
                    <div class="language-option" data-lang="ar" onclick="window.mobiloliteWidgetNew.changeLanguage('ar')">
                        <span class="flag">AR</span> العربية
                    </div>
                    <div class="language-option" data-lang="bn" onclick="window.mobiloliteWidgetNew.changeLanguage('bn')">
                        <span class="flag">BN</span> বাংলা
                    </div>
                    <div class="language-option" data-lang="zh" onclick="window.mobiloliteWidgetNew.changeLanguage('zh')">
                        <span class="flag">ZH</span> 中文
                    </div>
                    <div class="language-option" data-lang="fa" onclick="window.mobiloliteWidgetNew.changeLanguage('fa')">
                        <span class="flag">FA</span> فارسی
                    </div>
                    <div class="language-option" data-lang="fr" onclick="window.mobiloliteWidgetNew.changeLanguage('fr')">
                        <span class="flag">FR</span> Français
                    </div>
                    <div class="language-option" data-lang="de" onclick="window.mobiloliteWidgetNew.changeLanguage('de')">
                        <span class="flag">DE</span> Deutsch
                    </div>
                    <div class="language-option" data-lang="gu" onclick="window.mobiloliteWidgetNew.changeLanguage('gu')">
                        <span class="flag">GU</span> ગુજરાતી
                    </div>
                    <div class="language-option" data-lang="hi" onclick="window.mobiloliteWidgetNew.changeLanguage('hi')">
                        <span class="flag">HI</span> हिंदी
                    </div>
                    <div class="language-option" data-lang="ja" onclick="window.mobiloliteWidgetNew.changeLanguage('ja')">
                        <span class="flag">JA</span> 日本語
                    </div>
                    <div class="language-option" data-lang="kn" onclick="window.mobiloliteWidgetNew.changeLanguage('kn')">
                        <span class="flag">KN</span> ಕನ್ನಡ
                    </div>
                    <div class="language-option" data-lang="mr" onclick="window.mobiloliteWidgetNew.changeLanguage('mr')">
                        <span class="flag">MR</span> मराठी
                    </div>
                    <div class="language-option" data-lang="ps" onclick="window.mobiloliteWidgetNew.changeLanguage('ps')">
                        <span class="flag">PS</span> پښتو
                    </div>
                    <div class="language-option" data-lang="pt" onclick="window.mobiloliteWidgetNew.changeLanguage('pt')">
                        <span class="flag">PT</span> Português
                    </div>
                    <div class="language-option" data-lang="ru" onclick="window.mobiloliteWidgetNew.changeLanguage('ru')">
                        <span class="flag">RU</span> Русский
                    </div>
                    <div class="language-option" data-lang="es" onclick="window.mobiloliteWidgetNew.changeLanguage('es')">
                        <span class="flag">ES</span> Español
                    </div>
                    <div class="language-option" data-lang="ta" onclick="window.mobiloliteWidgetNew.changeLanguage('ta')">
                        <span class="flag">TA</span> தமிழ்
                    </div>
                    <div class="language-option" data-lang="te" onclick="window.mobiloliteWidgetNew.changeLanguage('te')">
                        <span class="flag">TE</span> తెలుగు
                    </div>
                    <div class="language-option" data-lang="tr" onclick="window.mobiloliteWidgetNew.changeLanguage('tr')">
                        <span class="flag">TR</span> Türkçe
                    </div>
                    <div class="language-option" data-lang="ur" onclick="window.mobiloliteWidgetNew.changeLanguage('ur')">
                        <span class="flag">UR</span> اردو
                    </div>
                </div>
                
                <div class="mobilolite-new-chat-area" onclick="event.stopPropagation()"></div>
                


                <div class="mobilolite-new-input-area" onclick="event.stopPropagation()">
                    <div class="mobilolite-new-upload-status" id="mobilolite-upload-status">
                        <div class="mobilolite-new-upload-spinner"></div>
                        <span id="mobilolite-upload-text">Uploading resume...</span>
                    </div>
                    <div class="mobilolite-new-input-wrapper" id="mobilolite-input-wrapper">
                        <button class="mobilolite-new-hamburger-btn" onclick="window.mobiloliteWidgetNew.toggleServiceMenu()" title="Menu">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="3" y1="12" x2="21" y2="12"></line>
                                <line x1="3" y1="6" x2="21" y2="6"></line>
                                <line x1="3" y1="18" x2="21" y2="18"></line>
                            </svg>
                        </button>
                        <input 
                            type="text" 
                            class="mobilolite-new-input" 
                            placeholder="Type your message..."
                            maxlength="200"
                            oninput="window.mobiloliteWidgetNew.updateCharCounter()"
                            onkeypress="if(event.key==='Enter') window.mobiloliteWidgetNew.sendMessage()"
                        />
                        <button class="mobilolite-new-send-btn" onclick="window.mobiloliteWidgetNew.sendMessage()">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style="transform: rotate(45deg); margin-left: -2px;">
                                <path d="M2 10l16-8-8 16-2-8-6-0z"/>
                            </svg>
                        </button>
                    </div>
                    <div class="mobilolite-new-validation-message" id="mobilolite-validation-message">
                        ⚠️ Message cannot exceed 200 characters
                    </div>
                    <div class="mobilolite-new-powered-by">
                        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy & Policy</a>
                        <span style="margin: 0 8px; color: #94a3b8;">|</span>
                        <strong>Powered By</strong> <a href="https://converiqo.ai/" target="_blank" rel="noopener noreferrer">Converiqo.ai</a>
                    </div>
                </div>
                
                <!--Service Menu Overlay-->
                <div class="mobilolite-service-menu-overlay" id="mobilolite-service-menu" onclick="event.stopPropagation()">
                    <div class="mobilolite-menu-header">
                        <div class="mobilolite-new-user-info">
                            <div class="mobilolite-new-avatar">
                                <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; border-radius: 50%; object-fit: contain; padding: 0px; background: white;">
                            </div>
                            <div class="mobilolite-new-user-details">
                                <h3>Glamour Luxury Salon</h3>
                                <div class="mobilolite-connection-status online">
                                    <span class="mobilolite-status-dot"></span>
                                    <span>We're online!</span>
                                </div>
                            </div>
                        </div>
                        <button class="mobilolite-menu-close" onclick="window.mobiloliteWidgetNew.closeServiceMenu()">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <div class="mobilolite-menu-content">
                        <p class="mobilolite-menu-section-title">📅 Top Actions</p>
                        <div class="mobilolite-service-grid">
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('I want to book an appointment')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                        <line x1="16" y1="2" x2="16" y2="6"></line>
                                        <line x1="8" y1="2" x2="8" y2="6"></line>
                                        <line x1="3" y1="10" x2="21" y2="10"></line>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Book Appt</p>
                                <p class="mobilolite-service-desc">Schedule visit</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('My Bookings')">
                                <div class="mobilolite-service-icon" style="font-size: 24px; display: flex; align-items: center; justify-content: center;">🗓️</div>
                                <p class="mobilolite-service-name">My Booking</p>
                                <p class="mobilolite-service-desc">View or edit</p>
                            </div>
                            <div class="mobilolite-service-card" style="grid-column: span 2;" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('List available stylists')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Find Stylist</p>
                                <p class="mobilolite-service-desc">Our experts</p>
                            </div>
                        </div>

                        <p class="mobilolite-menu-section-title">💇 Services & Offers</p>
                        <div class="mobilolite-service-grid">
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('Show me services and pricing')">
                                <div class="mobilolite-service-icon" style="font-size: 24px; display: flex; align-items: center; justify-content: center;">💰</div>
                                <p class="mobilolite-service-name">Pricing</p>
                                <p class="mobilolite-service-desc">Services list</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('Show me offers and packages')">
                                <div class="mobilolite-service-icon" style="font-size: 24px; display: flex; align-items: center; justify-content: center;">🏷️</div>
                                <p class="mobilolite-service-name">Offers</p>
                                <p class="mobilolite-service-desc">Packages</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('Tell me about memberships')">
                                <div class="mobilolite-service-icon" style="font-size: 24px; display: flex; align-items: center; justify-content: center;">⭐</div>
                                <p class="mobilolite-service-name">Memberships</p>
                                <p class="mobilolite-service-desc">VIP benefits</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('Bridal services')">
                                <div class="mobilolite-service-icon" style="font-size: 24px; display: flex; align-items: center; justify-content: center;">👰</div>
                                <p class="mobilolite-service-name">Bridal</p>
                                <p class="mobilolite-service-desc">Special day</p>
                            </div>
                        </div>

                        <p class="mobilolite-menu-section-title">🛎️ Support</p>
                        <div class="mobilolite-quick-actions-grid">
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('I want to give feedback')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                    </svg>
                                </div>
                                <span>Feedback</span>
                            </button>
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('Connect to support')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                    </svg>
                                </div>
                                <span>Support</span>
                            </button>
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.handleChipClick('Raise a ticket')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                                        <line x1="12" y1="9" x2="12" y2="13"></line>
                                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                                    </svg>
                                </div>
                                <span>Escalation</span>
                            </button>
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.closeServiceMenu(); window.mobiloliteWidgetNew.quickAction('chat')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                </div>
                                <span>Talk to Human</span>
                            </button>
                        </div>

                        <div class="mobilolite-menu-links">
                            <a href="https://www.glamourluxury.com/about-us" target="_blank" class="mobilolite-menu-link">About Us</a>
                            <a href="https://www.glamourluxury.com/careers" target="_blank" class="mobilolite-menu-link">Careers</a>
                            <a href="https://www.glamourluxury.com/faq" target="_blank" class="mobilolite-menu-link">FAQ</a>
                        </div>
                    </div>
                </div>
                
                <!--Login Modal--> 
                <div class="mobilolite-new-modal-overlay" id="mobilolite-login-modal" onclick="window.mobiloliteWidgetNew.closeLoginModal()">
                    <div class="mobilolite-new-modal" onclick="event.stopPropagation()">
                        <div class="mobilolite-new-modal-header">
                            <h3 class="mobilolite-new-modal-title">Login</h3>
                            <button class="mobilolite-new-modal-close" onclick="window.mobiloliteWidgetNew.closeLoginModal()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                        <div style="padding: 20px;">
                            <!-- Step 1: Request OTP -->
                            <div id="login-step-1">
                                <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.requestLoginOTP(event)">
                                    <div class="mobilolite-new-form-group" style="display: none;">
                                        <label class="mobilolite-new-form-label">Login As</label>
                                        <div style="display: flex; gap: 20px; margin-top: 8px;">
                                            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; color: #475569;">
                                                <input type="radio" name="userType" value="customer" checked style="cursor: pointer; width: 18px; height: 18px;">
                                                <span>Customer</span>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="mobilolite-new-form-group">
                                        <label class="mobilolite-new-form-label">Email or Mobile</label>
                                        <input type="text" id="mobilolite-login-identifier" class="mobilolite-new-form-input" placeholder="Enter email or mobile number" required>
                                    </div>
                                    <button type="submit" id="mobilolite-otp-btn" class="mobilolite-new-btn-primary">Send OTP</button>
                                </form>
                            </div>

                            <!-- Step 2: Verify OTP -->
                            <div id="login-step-2" style="display: none;">
                                <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.verifyLoginOTP(event)">
                                    <div class="mobilolite-new-form-group">
                                        <label class="mobilolite-new-form-label">Enter OTP</label>
                                        <div style="margin-bottom: 8px; font-size: 13px; color: #64748b;">
                                            Sent to <span id="otp-sent-to" style="font-weight: 500; color: #0f172a;"></span>
                                            <a href="#" onclick="event.preventDefault(); window.mobiloliteWidgetNew.toggleLoginStep(1)" style="color: #D4AF37; margin-left: 8px;">Change</a>
                                        </div>
                                        <input type="text" id="mobilolite-login-otp" class="mobilolite-new-form-input" placeholder="Enter 6-digit OTP" maxlength="6" pattern="[0-9]*" required style="letter-spacing: 2px; font-weight: 600;">
                                    </div>
                                    <button type="submit" id="mobilolite-login-btn" class="mobilolite-new-btn-primary">Verify & Login</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>



                <!--Book Meeting Modal-->
                <div class="mobilolite-leave-modal-overlay" id="mobilolite-book-meeting-modal" onclick="window.mobiloliteWidgetNew.closeBookMeetingModal()">
                    <div class="mobilolite-leave-modal" onclick="event.stopPropagation()" style="max-width: 400px !important;">
                        <div class="mobilolite-leave-modal-header">
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                        <line x1="16" y1="2" x2="16" y2="6"></line>
                                        <line x1="8" y1="2" x2="8" y2="6"></line>
                                        <line x1="3" y1="10" x2="21" y2="10"></line>
                                    </svg>
                                </div>
                                <h3 class="mobilolite-leave-modal-title" style="margin: 0;">Book a Meeting</h3>
                            </div>
                            <button class="mobilolite-leave-modal-close" onclick="window.mobiloliteWidgetNew.closeBookMeetingModal()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                        <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleBookMeetingSubmit(event)" style="margin-top: 8px;">
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="loc_formNameLabel">${this.t('loc_formNameLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                <input type="text" class="mobilolite-leave-form-input" name="name" placeholder="Enter your full name" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Email <span style="color: #ef4444;">*</span></label>
                                <input type="email" class="mobilolite-leave-form-input" name="email" placeholder="your.email@example.com" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Phone <span style="color: #64748b; font-weight: 400; font-size: 11px;">(Optional)</span></label>
                                <input type="tel" class="mobilolite-leave-form-input" name="phone" placeholder="+1 (555) 123-4567" oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Date <span style="color: #ef4444;">*</span></label>
                                <input type="date" class="mobilolite-leave-form-input" name="appointment_date" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Time <span style="color: #ef4444;">*</span></label>
                                <input type="time" class="mobilolite-leave-form-input" name="appointment_time" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <input type="hidden" name="company" value="N/A"> <!-- Hidden company field for compatibility -->
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 20px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Additional Message <span style="color: #64748b; font-weight: 400; font-size: 11px;">(Optional)</span></label>
                                <textarea class="mobilolite-leave-form-textarea" name="message" placeholder="Tell us about your project or any specific requirements..." rows="4" maxlength="500" oninput="window.mobiloliteWidgetNew.updateBookMeetingMessageCounter(this);" style="padding: 12px 14px; font-size: 14px; resize: vertical; min-height: 80px;"></textarea>
                                <div class="mobilolite-new-char-counter" id="book-meeting-message-counter" style="margin-top: 6px; text-align: right; font-size: 11px; color: #94a3b8;">
                                    0 / 500
                                </div>
                            </div>
                            <button type="submit" style="width: 100%; padding: 14px 18px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: white; border: none; border-radius: 12px; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.3s; box-shadow: 0 6px 18px rgba(37, 99, 235, 0.3);" data-i18n="submitApptButton">${this.t('submitApptButton')}</button>
                        </form>
                    </div>
                </div>
            `;

            // Re-render messages if any
            if (this.messages.length > 0) {
                this.renderMessages();
            }

            // Add click handler for minimized state
            if (this.isMinimized) {
                this.container.onclick = () => this.toggleMinimize();
            } else {
                this.container.onclick = null;
            }

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (this.isDropdownOpen && !e.target.closest('.mobilolite-new-icon') && !e.target.closest('.mobilolite-new-dropdown')) {
                    this.closeDropdown();
                }
            });

            // Start typewriter animation for teaser
            this.initPlaceholderAnimation();
        }

        toggleDropdown() {
            this.isDropdownOpen = !this.isDropdownOpen;
            const dropdown = this.container.querySelector('#mobilolite-dropdown');
            if (dropdown) {
                if (this.isDropdownOpen) {
                    dropdown.classList.add('show');
                } else {
                    dropdown.classList.remove('show');
                }
            }
        }

        // Service Menu Methods
        toggleServiceMenu() {
            const menu = this.container.querySelector('#mobilolite-service-menu');
            if (menu) {
                const isShown = menu.classList.contains('show');
                if (isShown) {
                    menu.classList.remove('show');
                } else {
                    menu.classList.add('show');
                    // Close dropdown if open
                    this.closeDropdown();
                }
            }
        }

        closeServiceMenu() {
            const menu = this.container.querySelector('#mobilolite-service-menu');
            if (menu) {
                menu.classList.remove('show');
            }
        }

        selectService(serviceName) {
            // Close the menu
            this.closeServiceMenu();

            // Send a message about the selected service
            const serviceMessages = {
                'Hair Cuts & Styling': 'I am interested in haircuts and styling.',
                'Hair Coloring': 'I am interested in hair coloring services.',
                'Spa & Massage': 'Tell me about your spa and massage services.',
                'Facials': 'I would like to know about facial treatments.',
                'Manicure & Pedicure': 'Tell me about manicure and pedicure services.',
                'Bridal Makeup': 'I am interested in bridal makeup packages.',
                'Consultation': 'I would like to book a consultation.',
                'Packages': 'Tell me about your service packages.'
            };

            const message = serviceMessages[serviceName] || `Tell me about ${serviceName} `;

            // Reset processing state to ensure input is enabled
            this.isProcessing = false;
            const sendBtn = this.container.querySelector('.mobilolite-new-send-btn');
            if (sendBtn) sendBtn.disabled = false;

            // Set input value and trigger send after a brief delay
            setTimeout(() => {
                const input = this.container.querySelector('.mobilolite-new-input');
                if (input) {
                    input.value = message;
                    input.disabled = false; // Ensure input is enabled
                    this.sendMessage();
                }
            }, 100);
        }

        quickAction(action) {
            this.closeServiceMenu();

            if (action === 'chat') {
                // Just close the menu and let user type
                setTimeout(() => {
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        input.focus();
                    }
                }, 100);
            } else if (action === 'contact') {
                setTimeout(() => {
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        input.value = 'I want to talk to a human agent';
                        this.sendMessage();
                    }
                }, 100);
            } else if (action === 'customer') {
                // Open login modal for customer portal
                this.openLoginModal();
            }
        }

        /**
         * Send a quick action message with translation support
         * @param {string} key - Translation key or direct message
         */
        sendQuickAction(key) {
            if (this.isCaptchaRequired) {
                this.showToast('Please solve the security challenge first', 'error', 3000);
                return;
            }
            this.closeServiceMenu();

            // Map translation keys to their translated values
            const keyMap = {
                'showJobOpenings': this.t('showJobOpenings'),
                'bookMeetingRequest': this.t('bookMeeting'),
                'talkToHuman': this.t('talkToHuman')
            };

            // Use translated text if key exists, otherwise use the key as-is
            const message = keyMap[key] || key;

            // Reset processing state
            this.isProcessing = false;
            const sendBtn = this.container.querySelector('.mobilolite-new-send-btn');
            if (sendBtn) sendBtn.disabled = false;

            setTimeout(() => {
                const input = this.container.querySelector('.mobilolite-new-input');
                if (input) {
                    input.value = message;
                    input.disabled = false;
                    this.sendMessage();
                }
            }, 100);
        }

        closeDropdown() {
            this.isDropdownOpen = false;
            const dropdown = this.container.querySelector('#mobilolite-dropdown');
            if (dropdown) {
                dropdown.classList.remove('show');
            }
        }

        createWelcomeBubble() {
            // Array of welcome messages to rotate through
            this.welcomeMessages = [
                "Hi, I am Sara, Glamour Luxury Salon's virtual agent.<br>How Can I help you today?",
                "Need assistance?<br>I'm here to help!",
                "Have questions about jobs?<br>Let's chat!",
                "Looking for information?<br>Ask me anything!"
            ];
            this.currentMessageIndex = 0;
            this.bubbleRotationInterval = null;

            // Create welcome bubble element
            const bubble = document.createElement('div');
            bubble.className = 'mobilolite-welcome-bubble';
            bubble.id = 'mobilolite-welcome-bubble';
            bubble.innerHTML = `
                < button class="mobilolite-welcome-bubble-close" onclick = "window.mobiloliteWidgetNew.hideWelcomeBubble()" >×</button >
                    <span id="mobilolite-bubble-message" style="transition: opacity 0.3s;">${this.welcomeMessages[0]}</span>
            `;

            // Add click handler to open chat
            bubble.onclick = (e) => {
                if (!e.target.classList.contains('mobilolite-welcome-bubble-close')) {
                    this.hideWelcomeBubble();
                    if (this.isMinimized) {
                        this.toggleMinimize();
                    }
                }
            };

            document.body.appendChild(bubble);
        }

        showWelcomeBubble() {
            const bubble = document.getElementById('mobilolite-welcome-bubble');
            if (bubble && this.isMinimized) {
                bubble.classList.add('show');

                // Start rotating messages every 5 seconds - infinite loop
                this.bubbleRotationInterval = setInterval(() => {
                    this.rotateWelcomeMessage();
                }, 5000);
            }
        }

        rotateWelcomeMessage() {
            const messageEl = document.getElementById('mobilolite-bubble-message');
            if (messageEl && this.isMinimized) {
                // Move to next message
                this.currentMessageIndex = (this.currentMessageIndex + 1) % this.welcomeMessages.length;

                // Fade out
                messageEl.style.opacity = '0';

                // Change message and fade in
                setTimeout(() => {
                    messageEl.innerHTML = this.welcomeMessages[this.currentMessageIndex];
                    messageEl.style.opacity = '1';
                }, 300);
            }
        }

        hideWelcomeBubble() {
            const bubble = document.getElementById('mobilolite-welcome-bubble');
            if (bubble) {
                bubble.classList.remove('show');
                // Clear rotation interval
                if (this.bubbleRotationInterval) {
                    clearInterval(this.bubbleRotationInterval);
                    this.bubbleRotationInterval = null;
                }
                // Reset to first message
                this.currentMessageIndex = 0;
            }
        }

        openLoginModal(userType = null) {
            console.log('openLoginModal called');
            this.closeDropdown();
            // Reset to Step 1
            this.toggleLoginStep && this.toggleLoginStep(1);

            const modal = this.container.querySelector('#mobilolite-login-modal');
            if (modal) {
                modal.classList.add('show');
                // Select user type if provided
                if (userType) {
                    const radio = modal.querySelector(`input[name="userType"][value="${userType}"]`);
                    if (radio) radio.checked = true;
                }
            }
        }

        closeLoginModal() {
            const modal = this.container.querySelector('#mobilolite-login-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        toggleLoginStep(step) {
            const step1 = this.container.querySelector('#login-step-1');
            const step2 = this.container.querySelector('#login-step-2');

            if (step === 1) {
                step1.style.display = 'block';
                step2.style.display = 'none';
            } else {
                step1.style.display = 'none';
                step2.style.display = 'block';
            }
        }

        async requestLoginOTP(event) {
            event.preventDefault();
            const form = event.target;
            const identifierInput = form.querySelector('#mobilolite-login-identifier');
            const btn = form.querySelector('#mobilolite-otp-btn');

            const identifier = identifierInput.value.trim();
            if (!identifier) return;

            const originalText = btn.textContent;
            btn.textContent = this.t('sending');
            btn.disabled = true;

            try {
                // Determine user type from Step 1 context if needed, though endpoint might just need identifier
                const response = await fetch(`${this.config.apiEndpoint.baseUrl}/api/v1/request-login-otp`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ identifier })
                });

                const data = await response.json();

                if (response.ok) {
                    this.container.querySelector('#otp-sent-to').textContent = identifier;
                    this.toggleLoginStep(2);
                } else {
                    alert(data.message || 'Failed to send OTP. Please try again.');
                }
            } catch (error) {
                console.error('OTP Request Error:', error);
                alert('Connection error. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        async verifyLoginOTP(event) {
            event.preventDefault();
            const form = event.target;
            const otpInput = form.querySelector('#mobilolite-login-otp');
            const identifierInput = this.container.querySelector('#mobilolite-login-identifier');

            // Get user type from Step 1
            const userTypeInput = this.container.querySelector('input[name="userType"]:checked');
            const userType = userTypeInput ? userTypeInput.value : 'employee';

            const otp = otpInput.value.trim();
            const identifier = identifierInput.value.trim();
            const btn = form.querySelector('button[type="submit"]');

            if (!otp || !identifier) return;

            const originalText = btn.textContent;
            btn.textContent = 'Verifying...';
            btn.disabled = true;

            try {
                let data = {};
                const response = await fetch(`${this.config.apiEndpoint.baseUrl}/api/v1/verify-login-otp`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        identifier,
                        otp,
                        device_type: 'Web'
                    })
                });
                data = await response.json();

                if (response.ok) {
                    // Success logic similar to original handleLogin

                    if (data.access_token) { // Note: Backend returns 'access_token', not 'token' usually, but likely 'token' in data.token was wrapper?
                        // Adjusted based on Python backend: access_token
                        const token = data.access_token || data.token;

                        localStorage.setItem('mobilolite_auth_token', token);
                        localStorage.setItem('mobilolite_user_type', userType);

                        let completeUserData = { ...data.user }; // Backend returns { user: ... }

                        // Fetch additional data if employee
                        if (userType === 'employee') {
                            try {
                                const employeeData = await this.fetchEmployeeData(identifier, token);
                                completeUserData = { ...completeUserData, ...employeeData };
                            } catch (e) { console.warn('Employee fetch failed', e); }
                        }

                        localStorage.setItem('mobilolite_user_details', JSON.stringify(completeUserData));
                        this.isAuthenticated = true;

                        // Update Config
                        this.setUser({
                            name: completeUserData.full_name || completeUserData.name,
                            email: completeUserData.email,
                            role: userType,
                            id: completeUserData.id || completeUserData._id
                        });

                        this.render();
                        this.container.classList.remove('not-started');

                        const employeeName = completeUserData.full_name || completeUserData.name || 'User';
                        this.closeLoginModal();
                        this.addBotMessage(`Login successful! Welcome back, ${employeeName}.`);
                    }
                } else {
                    alert(data.detail || data.message || 'Invalid OTP. Please try again.');
                }
            } catch (error) {
                console.error('OTP Verify Error:', error);
                alert('Verification failed. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        async fetchEmployeeData(email, token) {
            try {
                console.log('Fetching employee data for:', email);

                // Query employees API with email parameter
                const response = await fetch(`/api/v1/employees/?email=${encodeURIComponent(email)}&page=1&size=10`, {
                    method: 'GET',
                    headers: {
                        'accept': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const result = await response.json();
                    console.log('Employee API response:', result);

                    // Check if we got employee data
                    if (result.data && result.data.length > 0) {
                        const employeeInfo = result.data[0];
                        console.log('Employee data found:', employeeInfo);

                        return {
                            emp_id: employeeInfo.emp_id,
                            employeeCode: employeeInfo.emp_id,
                            employee_code: employeeInfo.emp_id,
                            full_name: employeeInfo.full_name,
                            name: employeeInfo.full_name,
                            email: employeeInfo.email,
                            phone: employeeInfo.phone,
                            department: employeeInfo.department,
                            designation: 'Employee', // Default designation
                            has_rbac_account: employeeInfo.has_rbac_account,
                            number_of_projects: employeeInfo.number_of_projects
                        };
                    } else {
                        console.warn('No employee data found for email:', email);
                        return null;
                    }
                } else {
                    console.error('Failed to fetch employee data:', response.status);
                    return null;
                }
            } catch (error) {
                console.error('Error fetching employee data:', error);
                return null;
            }
        }

        async handleLogout() {
            this.closeDropdown();
            try {
                const baseUrl = (this.config && this.config.apiEndpoint && this.config.apiEndpoint.baseUrl)
                    ? this.config.apiEndpoint.baseUrl
                    : '';
                const logoutUrl = `${baseUrl}/api/v1/logout`;
                console.log('Logging out via:', logoutUrl);

                const response = await fetch(logoutUrl, {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json'
                    },
                    body: ''
                });

                if (response.ok) {
                    localStorage.removeItem('mobilolite_auth_token');
                    localStorage.removeItem('mobilolite_user_details');
                    localStorage.removeItem('mobilolite_user_type');
                    // Clear employee data
                    localStorage.removeItem('employeeCode');
                    localStorage.removeItem('employee_code');
                    localStorage.removeItem('full_name');
                    localStorage.removeItem('name');
                    localStorage.removeItem('department');
                    localStorage.removeItem('phone');
                    localStorage.removeItem('email');
                    localStorage.removeItem('designation');
                    this.isAuthenticated = false;
                    this.addBotMessage('Logout successful.');
                    this.render();

                } else {
                    console.error('Logout failed');
                    this.addBotMessage('Logout failed. Please try again.');
                }
            } catch (error) {
                console.error('Logout error:', error);
                // Force logout on error
                localStorage.removeItem('mobilolite_auth_token');
                localStorage.removeItem('mobilolite_user_details');
                localStorage.removeItem('mobilolite_user_type');
                // Clear employee data
                localStorage.removeItem('employeeCode');
                localStorage.removeItem('employee_code');
                localStorage.removeItem('full_name');
                localStorage.removeItem('name');
                localStorage.removeItem('department');
                localStorage.removeItem('phone');
                localStorage.removeItem('email');
                localStorage.removeItem('designation');
                this.isAuthenticated = false;
                this.render();
                this.container.classList.remove('not-started');
            }
        }

        togglePasswordVisibility() {
            const passwordInput = this.container.querySelector('input[type="password"], input[type="text"].mobilolite-new-form-input');
            const eyeIcon = this.container.querySelector('.eye-icon');
            const eyeOffIcon = this.container.querySelector('.eye-off-icon');

            if (!passwordInput) return;

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                if (eyeIcon) eyeIcon.style.display = 'none';
                if (eyeOffIcon) eyeOffIcon.style.display = 'block';
            } else {
                passwordInput.type = 'password';
                if (eyeIcon) eyeIcon.style.display = 'block';
                if (eyeOffIcon) eyeOffIcon.style.display = 'none';
            }
        }

        validateLoginForm() {
            const emailInput = this.container.querySelector('#mobilolite-login-email');
            const passwordInput = this.container.querySelector('#mobilolite-login-password');
            const loginBtn = this.container.querySelector('#mobilolite-login-btn');

            if (!emailInput || !passwordInput || !loginBtn) return;

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            // Enable button only if both fields are filled
            const isValid = email.length > 0 && password.length > 0;
            loginBtn.disabled = !isValid;
        }

        toggleStartButton() {
            const checkbox = this.container.querySelector('#terms-checkbox');
            const button = this.container.querySelector('#get-started-btn');

            if (checkbox && button) {
                if (checkbox.checked) {
                    button.disabled = false;
                    button.style.opacity = '1';
                    button.style.cursor = 'pointer';
                } else {
                    button.disabled = true;
                    button.style.opacity = '0.5';
                    button.style.cursor = 'not-allowed';
                }
            }
        }

        async handleClockInOut() {
            if (this.isClockedIn) {
                await this.handleClockOut();
            } else {
                await this.handleClockIn();
            }
        }

        async handleClockIn() {
            try {
                // Get user email
                const email = this.getUserEmail();
                if (!email) {
                    this.addBotMessage('❌ Email not found. Please login again.');
                    return;
                }

                this.addBotMessage('Clocking in...');

                try {
                    // Call clock-in API - backend automatically detects location from IP
                    const response = await fetch(`/api/v1/attendance/clock-in?email=${encodeURIComponent(email)}`, {
                        method: 'POST',
                        headers: {
                            'accept': 'application/json',
                            'Content-Type': 'application/json'
                        }
                    });

                    let data;
                    try {
                        data = await response.json();
                    } catch (parseError) {
                        console.error('Failed to parse response:', parseError);
                        this.addBotMessage('❌ Clock in failed: Invalid response from server.');
                        return;
                    }

                    if (response.ok && data.success && data.data) {
                        this.isClockedIn = true;
                        localStorage.setItem('mobilolite_is_clocked_in', 'true');
                        this.updateClockButton();

                        const record = data.data;

                        // Format clock-in time
                        let clockInTime = 'N/A';
                        if (record.clockIn) {
                            try {
                                const clockInDate = new Date(record.clockIn);
                                clockInTime = clockInDate.toLocaleTimeString('en-US', {
                                    hour12: false,
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    second: '2-digit'
                                });
                            } catch (e) {
                                clockInTime = record.clockIn;
                            }
                        }

                        // Format late_by time
                        let lateByText = '';
                        if (record.lateByMinutes && record.lateByMinutes > 0) {
                            lateByText = `\nLate by: ${record.lateBy || this.formatMinutesToHoursMinutes(record.lateByMinutes)}`;
                        }

                        const message = `✅ Clock in successful!\n\n` +
                            `Time: ${clockInTime}\n` +
                            `Date: ${record.date || 'N/A'}\n` +
                            `Status: ${record.clockInStatus === 'on-time' ? 'On Time' : record.clockInStatus || 'Present'}` +
                            lateByText;
                        this.addBotMessage(message);

                        // Verify state with server after successful clock-in
                        setTimeout(() => {
                            this.checkAttendanceStatus();
                        }, 2000);
                    } else {
                        // Extract error message from various possible formats
                        let errorMsg = 'Unknown error';
                        if (data.detail) {
                            errorMsg = typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail);
                        } else if (data.message) {
                            errorMsg = data.message;
                        } else if (data.error) {
                            errorMsg = data.error;
                        }

                        // Check if attendance is already completed
                        if (errorMsg.includes('Attendance already completed') || errorMsg.includes('already completed')) {
                            this.isAttendanceCompleted = true;
                            localStorage.setItem('mobilolite_attendance_completed', 'true');
                            this.updateClockButton();
                            this.addBotMessage('ℹ️ You have already completed your attendance for today.');

                            // Sync state
                            setTimeout(() => this.checkAttendanceStatus(), 2000);
                        }
                        // Check if user is already clocked in
                        else if (errorMsg.includes('Already clocked-in') || errorMsg.includes('already clocked in')) {
                            this.isClockedIn = true;
                            localStorage.setItem('mobilolite_is_clocked_in', 'true');
                            this.updateClockButton();
                            this.addBotMessage('ℹ️ You are already clocked in.');

                            // Verify state with server to be sure
                            setTimeout(() => {
                                this.checkAttendanceStatus();
                            }, 2000);
                        } else {
                            this.addBotMessage(`❌ Clock in failed: ${errorMsg}`);
                        }
                    }
                } catch (error) {
                    console.error('Clock in error:', error);
                    this.addBotMessage('❌ Failed to clock in. Please try again.');
                }
            } catch (error) {
                console.error('Clock in error:', error);
                this.addBotMessage('❌ An error occurred. Please try again.');
            }
        }

        async handleClockOut() {
            try {
                // Get user email
                const email = this.getUserEmail();
                if (!email) {
                    this.addBotMessage('❌ Email not found. Please login again.');
                    return;
                }

                this.addBotMessage('Clocking out...');

                try {
                    // Call clock-out API - backend automatically detects location from IP
                    const response = await fetch(`/api/v1/attendance/clock-out?email=${encodeURIComponent(email)}`, {
                        method: 'PUT',
                        headers: {
                            'accept': 'application/json',
                            'Content-Type': 'application/json'
                        }
                    });

                    let data;
                    try {
                        data = await response.json();
                    } catch (parseError) {
                        console.error('Failed to parse response:', parseError);
                        this.addBotMessage('❌ Clock out failed: Invalid response from server.');
                        return;
                    }

                    if (response.ok && data.success && data.data) {
                        this.isClockedIn = false;
                        this.isAttendanceCompleted = true; // Clock out means done for the day usually? Or can they clock in again?
                        // Assuming single shift:
                        localStorage.setItem('mobilolite_is_clocked_in', 'false');
                        localStorage.setItem('mobilolite_attendance_completed', 'true');
                        this.updateClockButton();

                        const record = data.data;

                        // Format clock-out time
                        let clockOutTime = 'N/A';
                        if (record.clockOut) {
                            try {
                                const clockOutDate = new Date(record.clockOut);
                                clockOutTime = clockOutDate.toLocaleTimeString('en-US', {
                                    hour12: false,
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    second: '2-digit'
                                });
                            } catch (e) {
                                clockOutTime = record.clockOut;
                            }
                        }

                        // Calculate work hours from clockIn and clockOut
                        let workHoursText = 'N/A';
                        if (record.clockIn && record.clockOut) {
                            try {
                                const clockInDate = new Date(record.clockIn);
                                const clockOutDate = new Date(record.clockOut);
                                const diffMs = clockOutDate.getTime() - clockInDate.getTime();
                                const totalMinutes = Math.round(diffMs / (1000 * 60));
                                workHoursText = this.formatMinutesToHoursMinutes(totalMinutes);
                            } catch (e) {
                                console.error('Error calculating work hours:', e);
                            }
                        }

                        // Format early by or overtime
                        let statusText = '';
                        if (record.earlyByMinutes && record.earlyByMinutes > 0) {
                            statusText = `\nEarly by: ${record.earlyBy || this.formatMinutesToHoursMinutes(record.earlyByMinutes)}`;
                        } else if (record.overTimeMinutes && record.overTimeMinutes > 0) {
                            statusText = `\nOvertime: ${record.overTime || this.formatMinutesToHoursMinutes(record.overTimeMinutes)}`;
                        }

                        const message = `✅ Clock out successful!\n\n` +
                            `Time: ${clockOutTime}\n` +
                            `Date: ${record.date || 'N/A'}\n` +
                            `Work Hours: ${workHoursText}` +
                            statusText;
                        this.addBotMessage(message);

                        // Verify state with server after successful clock-out
                        setTimeout(() => {
                            this.checkAttendanceStatus();
                        }, 2000);
                    } else {
                        // Extract error message from various possible formats
                        let errorMsg = 'Unknown error';
                        if (data.detail) {
                            errorMsg = typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail);
                        } else if (data.message) {
                            errorMsg = data.message;
                        } else if (data.error) {
                            errorMsg = data.error;
                        }
                        console.error('Clock out failed:', errorMsg);
                        this.addBotMessage(`❌ Clock out failed: ${errorMsg}`);
                    }
                } catch (error) {
                    console.error('Clock out error:', error);
                    this.addBotMessage('❌ Failed to clock out. Please try again.');
                }
            } catch (error) {
                console.error('Clock out error:', error);
                this.addBotMessage('❌ An error occurred. Please try again.');
            }
        }

        updateClockButton() {
            const btnText = this.container.querySelector('#clock-btn-text');
            const btn = this.container.querySelector('button[onclick="window.mobiloliteWidgetNew.handleClockInOut()"]');

            if (btnText && btn) {
                if (this.isAttendanceCompleted || localStorage.getItem('mobilolite_attendance_completed') === 'true') {
                    btnText.textContent = 'Completed';
                    // Optional: Disable button or change style
                    btn.style.opacity = '0.7';
                    btn.style.cursor = 'default';
                    // We can remove onclick or just handle it in the function to do nothing
                } else {
                    btnText.textContent = this.isClockedIn ? 'Clock Out' : 'Clock In';
                    btn.style.opacity = '1';
                    btn.style.cursor = 'pointer';
                }
            }
        }

        formatMinutesToHoursMinutes(minutes) {
            if (!minutes || minutes === 0) return '0 minutes';

            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;

            let result = '';
            if (hours > 0) {
                result += `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
            }
            if (mins > 0) {
                if (result) result += ' ';
                result += `${mins} ${mins === 1 ? 'minute' : 'minutes'}`;
            }

            return result || '0 minutes';
        }

        async handleViewAttendance() {
            try {
                const email = this.getUserEmail();
                if (!email) {
                    this.addBotMessage('❌ Email not found. Please login again.');
                    return;
                }

                this.addBotMessage('Fetching your attendance records...');

                const response = await fetch(`/api/v1/attendance?email=${encodeURIComponent(email)}`, {
                    method: 'GET',
                    headers: {
                        'accept': 'application/json'
                    }
                });

                const data = await response.json();

                if (response.ok && data.success && data.data && data.data.length > 0) {
                    const records = data.data.slice(0, 10); // Show last 10 records
                    let message = `📊 Your Attendance Records (Last ${records.length}):\n\n`;

                    records.forEach((record, index) => {
                        message += this.formatAttendanceRecord(record, index + 1);
                        if (index < records.length - 1) message += '\n---\n\n';
                    });

                    this.addBotMessage(message);
                } else if (response.ok && data.success && (!data.data || data.data.length === 0)) {
                    this.addBotMessage('📊 No attendance records found.');
                } else {
                    this.addBotMessage('❌ Failed to fetch attendance records.');
                }
            } catch (error) {
                console.error('View attendance error:', error);
                this.addBotMessage('❌ An error occurred while fetching attendance records.');
            }
        }

        formatAttendanceRecord(record, index) {
            // Format date
            const date = record.date || 'N/A';

            // Format clock in time
            let clockInTime = 'N/A';
            if (record.clockIn) {
                try {
                    const clockInDate = new Date(record.clockIn);
                    clockInTime = clockInDate.toLocaleTimeString('en-US', {
                        hour12: false,
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                } catch (e) {
                    clockInTime = 'N/A';
                }
            }

            // Format clock out time
            let clockOutTime = record.clockOut ? 'N/A' : 'Not clocked out';
            if (record.clockOut) {
                try {
                    const clockOutDate = new Date(record.clockOut);
                    clockOutTime = clockOutDate.toLocaleTimeString('en-US', {
                        hour12: false,
                        hour: '2-digit',
                        minute: '2-digit'
                    });
                } catch (e) {
                    clockOutTime = 'N/A';
                }
            }

            // Build message
            let msg = `${index}. 📅 ${date}\n`;
            msg += `   ⏰ In: ${clockInTime}`;

            if (record.clockInStatus) {
                const statusEmoji = record.clockInStatus === 'on-time' ? '✅' : '⚠️';
                msg += ` ${statusEmoji} ${record.clockInStatus}`;
            }

            if (record.lateBy) {
                msg += ` (Late: ${record.lateBy})`;
            }

            msg += `\n   ⏰ Out: ${clockOutTime}`;

            if (record.clockOutStatus === 'early' && record.earlyBy) {
                msg += ` ⚠️ (Early: ${record.earlyBy})`;
            } else if (record.overTime) {
                msg += ` ⭐ (Overtime: ${record.overTime})`;
            }

            if (record.clockInLocation && record.clockInLocation.city) {
                msg += `\n   📍 ${record.clockInLocation.city}, ${record.clockInLocation.country}`;
            }

            return msg;
        }

        getEmployeeCode() {
            // Get employee code from stored user details
            const userDetailsStr = localStorage.getItem('mobilolite_user_details');
            let user = {};
            try {
                user = JSON.parse(userDetailsStr || '{}');
            } catch (e) {
                console.error('Error parsing user details', e);
            }

            // Extract employee code - try different possible locations
            const employeeCode = user.employee_code ||
                user.employeeCode ||
                (user.user && user.user.employee_code) ||
                (user.user && user.user.employeeCode) ||
                null; // Return null if not found instead of fallback

            if (!employeeCode) {
                console.warn('Employee code not found in user details');
            }

            return employeeCode;
        }

        getUserEmail() {
            // Get email from stored user details or token
            const userDetailsStr = localStorage.getItem('mobilolite_user_details');
            let user = {};
            try {
                user = JSON.parse(userDetailsStr || '{}');
            } catch (e) {
                console.error('Error parsing user details', e);
            }

            // Extract email - try different possible locations
            const email = user.email ||
                (user.user && user.user.email) ||
                null;

            // If not found in user details, try to decode from token
            if (!email) {
                try {
                    const token = localStorage.getItem('mobilolite_auth_token');
                    if (token) {
                        // Simple JWT decode (just for email extraction)
                        const payload = JSON.parse(atob(token.split('.')[1]));
                        const emailFromToken = payload.sub || payload.email || payload.user_id;
                        if (emailFromToken) {
                            return emailFromToken;
                        }
                    }
                } catch (e) {
                    console.error('Error extracting email from token', e);
                }
            }

            if (!email) {
                console.warn('Email not found in user details or token');
            }

            return email;
        }

        async checkAttendanceStatus() {
            try {
                // Get user email
                const email = this.getUserEmail();
                if (!email) {
                    this.isClockedIn = false;
                    this.updateClockButton();
                    return;
                }

                console.log('Checking attendance status for email:', email);

                // Check localStorage first for immediate UI state
                const storedStatus = localStorage.getItem('mobilolite_is_clocked_in');
                if (storedStatus === 'true') {
                    this.isClockedIn = true;
                    this.updateClockButton();
                }

                // Get today's date in YYYY-MM-DD format (Local time, not UTC)
                // 'en-CA' locale returns YYYY-MM-DD format
                const today = new Date().toLocaleDateString('en-CA');

                // Call attendance API to get all records for this email
                const response = await fetch(`/api/v1/attendance?email=${encodeURIComponent(email)}`, {
                    method: 'GET',
                    headers: {
                        'accept': 'application/json'
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log('Attendance status response:', data);

                    if (data.success && data.data && Array.isArray(data.data)) {
                        // Find active record for today (prioritize active session)
                        const todayRecords = data.data.filter(record => record.date === today);

                        // Check for any active session (has clockIn but clockOut is null, empty, or 'Missing')
                        const activeRecord = todayRecords.find(record =>
                            record.clockIn && record.clockIn !== '' &&
                            (!record.clockOut || record.clockOut === '' || record.clockOut === 'Missing')
                        );

                        if (activeRecord) {
                            // Found an active session
                            this.isClockedIn = true;
                            localStorage.setItem('mobilolite_is_clocked_in', 'true');
                            console.log('Clock-in status: TRUE (Active session found)');
                        } else if (todayRecords.length > 0) {
                            // Records exist for today but none are active => User is clocked out
                            this.isClockedIn = false;
                            localStorage.setItem('mobilolite_is_clocked_in', 'false');
                            console.log('Clock-in status: FALSE (All today\'s sessions are completed)');
                        } else {
                            // No record for today
                            // If localStorage says clocked in, trust it for now unless we want to force logout?
                            // But usually no record means not clocked in today.
                            // However, if we preserve state across days... 
                            // For now, let's respect the server response for 'today', but if local says true and server says nothing, 
                            // it might be a date mismatch or previous day clock in.
                            // To be safe and strictly follow "until I clock out", we can check if we were clocked in recently.
                            // But sticking to server truth for 'today' is safest for data consistency.
                            // However, to fix the specific "flicker" issue, we only set to false if we explicitly know we are out.

                            if (this.isClockedIn) {
                                // If we thought we were clocked in, but no record for today found...
                                // Maybe we are still clocked in from yesterday?
                                // Let's NOT reset it to false blindly if localStorage was true.
                                console.log('No record for today, but localStorage says clocked in. Keeping status.');
                            } else {
                                this.isClockedIn = false;
                                localStorage.setItem('mobilolite_is_clocked_in', 'false');
                            }
                            console.log('No attendance record found for today');
                        }
                    } else {
                        // No records found at all
                        this.isClockedIn = false;
                        localStorage.setItem('mobilolite_is_clocked_in', 'false');
                        console.log('No attendance records found');
                    }

                    // Update button state
                    this.updateClockButton();
                } else {
                    console.error('Failed to fetch attendance status:', response.status);
                    // Do NOT reset clock-in status on API error to prevent UI flickering
                    // this.isClockedIn = false; 
                    // this.updateClockButton();
                }
            } catch (error) {
                console.error('Error checking attendance status:', error);
                // Do NOT reset clock-in status on error
                // this.isClockedIn = false;
                // this.updateClockButton();
            }
        }

        async getAddressFromCoords(lat, lng) {
            try {
                // Using a free geocoding service
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
                const data = await response.json();
                return data.display_name || 'Unknown location';
            } catch (error) {
                console.error('Geocoding error:', error);
                return 'Unknown location';
            }
        }

        sendQuickAction(message) {
            if (this.checkInteractionBlock()) return;
            this.closeServiceMenu();
            // Check if it's a book meeting request
            const lowerMessage = message.toLowerCase();
            if (lowerMessage.includes('book a meeting') || lowerMessage.includes('book meeting') || lowerMessage === 'i want to book a meeting') {
                this.openBookMeetingModal();
                return;
            }

            // Check if it's a job application request
            if (lowerMessage.includes('apply for') || lowerMessage.includes('job application') || lowerMessage.includes('apply job') || lowerMessage.includes('i want to apply')) {
                this.openJobApplicationForm();
                return;
            }

            if (lowerMessage.includes('contact front desk') || lowerMessage.includes('support') || lowerMessage.includes('feedback')) {
                this.addUserMessage(message);
                this.executeOrchestratedUiIntent(
                    message,
                    { lead_flow: true, lead_type: 'contact_us' },
                    { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                );
                return;
            }

            // Check if it's a services request
            if (lowerMessage.includes('tell me about your services') || lowerMessage.includes('your services') || lowerMessage.includes('our services') || lowerMessage.includes('services')) {
                this.addUserMessage(message);
                setTimeout(() => {
                    this.showServiceOptionsInChat();
                }, 300);
                return;
            }

            const input = this.container.querySelector('.mobilolite-new-input');
            if (input) {
                input.value = message;
                this.sendMessage();
            }
        }

        async handleHelpdeskFlow() {
            // LOGIN REQUIREMENT REMOVED
            const token = localStorage.getItem('mobilolite_auth_token') || 'guest_access';

            this.addBotMessage('Fetching helpdesk categories...');


            try {
                const response = await fetch('/api/v1/helpdesk/employee/options', {
                    method: 'GET',
                    headers: {
                        'accept': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const options = await response.json();
                    console.log('Helpdesk options:', options);

                    // Filter for parent types and map to labels
                    const categories = options
                        .filter(opt => opt.type === 'parent')
                        .map(opt => opt.label);

                    if (categories.length > 0) {
                        this.addBotMessage('Please select a category for your ticket:', categories);

                        // Store options for next steps (sub-categories)
                        this.helpdeskOptions = options;
                    } else {
                        this.addBotMessage('No helpdesk categories found.');
                    }
                } else {
                    console.error('Failed to fetch helpdesk options:', response.status);
                    this.addBotMessage('Sorry, I couldn\'t fetch the helpdesk options. Please try again later.');
                }
            } catch (error) {
                console.error('Helpdesk API error:', error);
                this.addBotMessage('An error occurred while connecting to the helpdesk service.');
            }
        }

        resetHelpdeskState() {
            this.helpdeskOptions = null;
            this.selectedHelpdeskCategory = null;
            this.selectedHelpdeskSubCategory = null;
            this.waitingForHelpdeskMessage = false;
            this.helpdeskMessage = null;
        }

        handleContactUs() {
            // Close the dropdown menu
            this.closeDropdown();
            this.addUserMessage('Contact Us');
            this.executeOrchestratedUiIntent(
                'Contact Us',
                { lead_flow: true, lead_type: 'contact_us' },
                { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
            );
        }

        openAssetRequestModal() {
            // Check auth
            const token = localStorage.getItem('mobilolite_auth_token');
            if (!token) {
                this.addBotMessage('Please login first to request an asset.');
                return;
            }

            this.closeDropdown();
            const modal = this.container.querySelector('#mobilolite-asset-modal');
            if (modal) {
                modal.classList.add('show');
            }
        }

        closeAssetRequestModal() {
            const modal = this.container.querySelector('#mobilolite-asset-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        async handleAssetRequestSubmit(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const assetType = form.querySelector('select[name="assetType"]').value;
            const assetName = form.querySelector('input[name="assetName"]').value;
            const justification = form.querySelector('textarea[name="justification"]').value;

            // Get user details from localStorage (includes employee API data)
            const userDetailsStr = localStorage.getItem('mobilolite_user_details');
            let user = {};
            try {
                user = JSON.parse(userDetailsStr || '{}');
            } catch (e) {
                console.error('Error parsing user details', e);
            }

            // Extract employee details with fallbacks
            const employeeCode = user.emp_id || user.employeeCode || localStorage.getItem('employeeCode') || 'EMP000';
            const fullName = user.full_name || user.name || localStorage.getItem('full_name') || 'Employee';
            const department = user.department || localStorage.getItem('department') || 'General';
            const designation = user.designation || localStorage.getItem('designation') || 'Employee';
            const email = user.email || localStorage.getItem('email') || '';

            console.log('Employee Data:', { employeeCode, fullName, department, designation, email });

            if (!email) {
                this.closeAssetRequestModal();
                this.addBotMessage('❌ Error: Email is required. Please login again.');
                return;
            }

            if (!assetType || !assetName || !justification) {
                alert('Please fill in all fields');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Submitting...';
            btn.disabled = true;

            // Construct payload matching the API specification
            const payload = {
                employeeInfo: {
                    employeeCode: employeeCode,
                    fullName: fullName,
                    department: department,
                    designation: designation,
                    email: email
                },
                assetDetails: {
                    assetType: assetType, // Hardware, Software, or Other
                    assetName: assetName, // Specific item name
                    quantity: 1,
                    justification: justification,
                    priority: "Medium",
                    expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 7 days from now
                }
            };

            console.log('Asset Request Payload:', JSON.stringify(payload, null, 2));

            try {
                const token = localStorage.getItem('mobilolite_auth_token');
                const response = await fetch('/api/v1/ess-portal/assets', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });

                console.log('Asset Request Response Status:', response.status);

                if (response.ok) {
                    const data = await response.json();
                    this.closeAssetRequestModal();
                    this.addBotMessage(`✅ Asset request submitted successfully!\n\nAsset Type: ${assetType}\nAsset Name: ${assetName}\nQuantity: 1\nJustification: ${justification}\n\nYour request will be reviewed by the admin team.`);

                    // Reset form
                    form.reset();
                } else {
                    const errorData = await response.json();
                    console.error('Asset request failed:', errorData);

                    let errorMessage = 'Failed to submit asset request';
                    if (errorData.detail) {
                        errorMessage = errorData.detail;
                    } else if (errorData.message) {
                        errorMessage = errorData.message;
                    }

                    alert(errorMessage);
                }
            } catch (error) {
                console.error('Asset request error:', error);
                alert('An error occurred while submitting your asset request. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        openExpenseModal() {
            // Check auth
            const token = localStorage.getItem('mobilolite_auth_token');
            if (!token) {
                this.addBotMessage('Please login first to submit an expense.');
                return;
            }

            this.closeDropdown();
            const modal = this.container.querySelector('#mobilolite-expense-modal');
            if (modal) {
                modal.classList.add('show');
                // Set today's date as default
                const today = new Date().toISOString().split('T')[0];
                const dateInput = modal.querySelector('input[name="date"]');
                if (dateInput) dateInput.value = today;
            }
        }

        closeExpenseModal() {
            const modal = this.container.querySelector('#mobilolite-expense-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        async handleExpenseSubmit(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const title = form.querySelector('input[name="title"]').value;
            const category = form.querySelector('select[name="category"]').value;
            const amount = parseFloat(form.querySelector('input[name="amount"]').value);
            const currency = form.querySelector('select[name="currency"]').value;
            const date = form.querySelector('input[name="date"]').value;
            const description = form.querySelector('textarea[name="description"]').value;
            const receiptFile = form.querySelector('input[name="receipt"]').files[0];

            // Get user details from localStorage
            const userDetailsStr = localStorage.getItem('mobilolite_user_details');
            let user = {};
            try {
                user = JSON.parse(userDetailsStr || '{}');
            } catch (e) {
                console.error('Error parsing user details', e);
            }

            // Extract employee details with fallbacks
            const employeeCode = user.emp_id || user.employeeCode || localStorage.getItem('employeeCode') || 'EMP000';
            const fullName = user.full_name || user.name || localStorage.getItem('full_name') || 'Employee';
            const department = user.department || localStorage.getItem('department') || 'General';
            const designation = user.designation || localStorage.getItem('designation') || 'Employee';
            const email = user.email || localStorage.getItem('email') || '';

            if (!email) {
                this.closeExpenseModal();
                this.addBotMessage('❌ Error: Email is required. Please login again.');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Submitting...';
            btn.disabled = true;

            // Construct payload
            const payload = {
                employeeInfo: {
                    employeeCode: employeeCode,
                    fullName: fullName,
                    department: department,
                    designation: designation,
                    email: email
                },
                expenseDetails: {
                    title: title,
                    category: category,
                    amount: amount,
                    currency: currency,
                    date: date,
                    description: description,
                    receiptFileName: receiptFile ? receiptFile.name : ""
                }
            };

            console.log('Expense Payload:', JSON.stringify(payload, null, 2));

            try {
                const token = localStorage.getItem('mobilolite_auth_token');
                const response = await fetch('/api/v1/ess-portal/expenses', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });

                console.log('Expense Response Status:', response.status);

                if (response.ok) {
                    const data = await response.json();
                    this.closeExpenseModal();
                    this.addBotMessage(`✅ Expense submitted successfully!\n\nTitle: ${title}\nCategory: ${category}\nAmount: ${currency} ${amount}\nDate: ${date}\n\nYour expense will be reviewed by the admin team.`);

                    // Reset form
                    form.reset();
                } else {
                    const errorData = await response.json();
                    console.error('Expense submission failed:', errorData);

                    let errorMessage = 'Failed to submit expense';
                    if (errorData.detail) {
                        errorMessage = errorData.detail;
                    } else if (errorData.message) {
                        errorMessage = errorData.message;
                    }

                    alert(errorMessage);
                }
            } catch (error) {
                console.error('Expense submission error:', error);
                alert('An error occurred while submitting your expense. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        openPayslipModal() {
            // Check auth
            const token = localStorage.getItem('mobilolite_auth_token');
            if (!token) {
                this.addBotMessage('Please login first to request a payslip.');
                return;
            }

            this.closeDropdown();
            const modal = this.container.querySelector('#mobilolite-payslip-modal');
            if (modal) {
                modal.classList.add('show');

                // Populate year dropdown with current year and past 2 years
                const yearSelect = modal.querySelector('select[name="year"]');
                if (yearSelect && yearSelect.options.length === 1) { // Only has placeholder
                    const currentYear = new Date().getFullYear();
                    for (let i = 0; i < 3; i++) {
                        const year = currentYear - i;
                        const option = document.createElement('option');
                        option.value = year;
                        option.textContent = year;
                        if (i === 0) option.selected = true;
                        yearSelect.appendChild(option);
                    }
                }

                // Set current month as default
                const monthSelect = modal.querySelector('select[name="month"]');
                if (monthSelect) {
                    const currentMonth = String(new Date().getMonth() + 1).padStart(2, '0');
                    monthSelect.value = currentMonth;
                }
            }
        }

        closePayslipModal() {
            const modal = this.container.querySelector('#mobilolite-payslip-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        startInactivityTimer() {
            // Clear any existing timer
            if (this.inactivityTimer) {
                clearTimeout(this.inactivityTimer);
            }

            // Set timer for 90 seconds
            this.inactivityTimer = setTimeout(() => {
                this.showEngagementMessage();
            }, 90000); // 90 seconds
        }

        resetInactivityTimer() {
            // Reset last activity time
            this.lastActivityTime = Date.now();
            this.engagementMessageShown = false;

            // Restart the timer
            this.startInactivityTimer();
        }

        getCountrySelectorHtml(selectedCode = '+1', selectedFlag = '🇺🇸') {
            const countries = [
                { code: '+1', flag: '🇺🇸', name: 'USA' },
                { code: '+44', flag: '🇬🇧', name: 'UK' },
                { code: '+91', flag: '🇮🇳', name: 'India' },
                { code: '+1', flag: '🇨🇦', name: 'Canada' },
                { code: '+61', flag: '🇦🇺', name: 'Australia' },
                { code: '+49', flag: '🇩🇪', name: 'Germany' },
                { code: '+33', flag: '🇫🇷', name: 'France' },
                { code: '+81', flag: '🇯🇵', name: 'Japan' },
                { code: '+86', flag: '🇨🇳', name: 'China' },
                { code: '+55', flag: '🇧🇷', name: 'Brazil' },
                { code: '+971', flag: '🇦🇪', name: 'UAE' },
                { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
                { code: '+90', flag: '🇹🇷', name: 'Turkey' }
            ];

            const optionsHtml = countries.map(c => `
                <div class="country-option" onclick="window.mobiloliteWidgetNew.selectCountry(this, '${c.code}', '${c.flag}')" style="padding: 8px 12px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 13px; color: #1e293b; transition: background 0.2s;" onmouseover="this.style.background='#f1f5f9'" onmouseout="this.style.background='transparent'">
                    <span style="font-size: 16px;">${c.flag}</span>
                    <span style="font-weight: 500;">${c.code}</span>
                </div>
            `).join('');

            return `
                <div class="custom-country-selector" style="position: relative; width: 100px;">
                    <input type="hidden" name="country_code_val" value="${selectedCode}">
                    <div class="selected-country" onclick="const list = this.nextElementSibling; list.style.display = list.style.display === 'none' ? 'block' : 'none';" style="padding: 8px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; background: #ffffff; color: #1e293b; cursor: pointer; display: flex; align-items: center; justify-content: space-between; height: 100%; box-sizing: border-box;">
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <span class="selected-flag" style="font-size: 16px;">${selectedFlag}</span>
                            <span class="selected-code" style="font-weight: 500;">${selectedCode}</span>
                        </div>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity: 0.5;"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                    <div class="country-list" style="display: none; position: absolute; top: 100%; left: 0; width: 100%; max-height: 200px; overflow-y: auto; background: white; border: 1px solid #e2e8f0; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); z-index: 100; margin-top: 4px;">
                        ${optionsHtml}
                    </div>
                </div>
            `;
        }

        selectCountry(optionEl, code, flag) {
            const container = optionEl.closest('.custom-country-selector');
            const hiddenInput = container.querySelector('input[name="country_code_val"]');
            const selectedDisplay = container.querySelector('.selected-country');
            const list = container.querySelector('.country-list');
            const form = container.closest('form');

            // Update hidden value
            hiddenInput.value = code;

            // Update display
            selectedDisplay.querySelector('.selected-flag').textContent = flag;
            selectedDisplay.querySelector('.selected-code').textContent = code;

            // Close list
            list.style.display = 'none';

            // Trigger update on phone number input to update full phone field
            if (form) {
                const phoneInput = form.querySelector('input[name="phone_number"]');
                if (phoneInput) {
                    phoneInput.dispatchEvent(new Event('input'));
                }
            }
        }

        showEngagementMessage() {
            const t = TRANSLATIONS[this.currentLanguage] || TRANSLATIONS['en'];
            // Don't show if already shown or if widget is minimized
            if (this.engagementMessageShown || this.isMinimized) {
                // If minimized, restart timer for when it opens
                if (this.isMinimized) {
                    this.startInactivityTimer();
                }
                return;
            }

            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) {
                // Chat area not ready, restart timer
                this.startInactivityTimer();
                return;
            }

            // Check if there's been recent activity (user might have sent a message)
            const timeSinceLastActivity = Date.now() - this.lastActivityTime;
            if (timeSinceLastActivity < 88000) { // Give 2 second buffer
                // User was active, restart timer
                this.startInactivityTimer();
                return;
            }

            this.engagementMessageShown = true;

            // Create message element
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble">
                        <p id="mobilolite-inactivity-message" style="margin: 0 0 0 0; font-size: 14px; color: #1e293b; line-height: 1.5;">${t.inactivityMessage}</p>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);

            // Create chips container outside the bubble
            const chipsContainer = document.createElement('div');
            chipsContainer.className = 'mobilolite-suggestion-chips';

            // Contact Sales button
            const contactSalesBtn = document.createElement('button');
            contactSalesBtn.className = 'mobilolite-suggestion-chip';
            contactSalesBtn.onclick = () => this.handleContactSales();
            contactSalesBtn.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>${t.contactSales}</span>
            `;
            contactSalesBtn.id = 'mobilolite-contact-sales-btn';

            // Have more questions button
            const moreQuestionsBtn = document.createElement('button');
            moreQuestionsBtn.className = 'mobilolite-suggestion-chip';
            moreQuestionsBtn.onclick = () => this.handleMoreQuestions();
            moreQuestionsBtn.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    <line x1="9" y1="10" x2="15" y2="10"></line>
                    <line x1="9" y1="14" x2="15" y2="14"></line>
                </svg>
                <span>${t.haveMoreQuestions}</span>
            `;
            moreQuestionsBtn.id = 'mobilolite-more-questions-btn';

            chipsContainer.appendChild(contactSalesBtn);
            chipsContainer.appendChild(moreQuestionsBtn);

            // Append chips container after the message element
            chatArea.appendChild(chipsContainer);
            this.scrollToBottom();

            // Save to messages array
            this.messages.push({
                sender: 'bot',
                message: 'Engagement message',
                timestamp: timestamp
            });
        }

        handleContactSales() {
            // Reset timer
            this.resetInactivityTimer();

            // Remove suggestion chips
            const chips = this.container.querySelectorAll('.mobilolite-suggestion-chips');
            chips.forEach(chip => chip.remove());

            this.executeOrchestratedUiIntent(
                'Contact Front Desk',
                { lead_flow: true, lead_type: 'contact_us' },
                { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
            );
        }

        handleMoreQuestions() {
            // Reset timer
            this.resetInactivityTimer();

            // Remove suggestion chips
            const chips = this.container.querySelectorAll('.mobilolite-suggestion-chips');
            chips.forEach(chip => chip.remove());

            this.addBotMessage('Of course! I\'m here to help. What would you like to know? Feel free to ask me anything about our services, products, or how we can assist you.');
        }

        async openBookMeetingModal(addUserBubble = true) {
            if (this.checkInteractionBlock()) return;
            this.closeDropdown();

            // Reset inactivity timer
            this.resetInactivityTimer();

            // Step 1: Add user message to chat
            const message = 'I want to book a meeting';
            if (addUserBubble) {
                this.addUserMessage(message);
            }
            await this.executeOrchestratedUiIntent(
                message,
                { booking_flow: true, form_type: 'booking' },
                { fallbackUiAction: 'OPEN_BOOKING_FORM' }
            );
        }

        async showBookMeetingFormInChat(preselectedService = null) {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Show fetching indicator
            this.showTyping();

            let eventTypes = [];
            let calendlyError = null;
            let dynamicServices = [];

            try {
                const result = await this.calendly.getEventTypes(this.config.tenantId || 'default');
                if (result && result.event_types) {
                    eventTypes = result.event_types;
                } else {
                    calendlyError = 'Scheduling System Offline';
                }
            } catch (e) {
                console.error('Failed to fetch event types:', e);
                calendlyError = 'Connection Error';
            }

            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const response = await fetch(`${baseUrl}/api/v1/services/?status=active&limit=100`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && Array.isArray(data.data)) {
                        dynamicServices = data.data;
                    }
                }
            } catch (error) {
                console.warn('Failed to fetch categorized salon services, falling back to secondary service sources');
            }

            // Fetch dynamic stylist options from backend API
            let stylistOptionsHtml = `
                                        <option value="No Preference" data-i18n="noPreferenceOption">${this.t('noPreferenceOption')}</option>`;
            try {
                const stylistBaseUrl = this.config.apiEndpoint?.baseUrl || '';
                const formFieldsRes = await fetch(`${stylistBaseUrl}/api/v1/leads/form-fields`);
                if (formFieldsRes.ok) {
                    const formFieldsData = await formFieldsRes.json();
                    const stylistConfig = formFieldsData?.preferredStylist;
                    if (stylistConfig?.enabled && Array.isArray(stylistConfig.options) && stylistConfig.options.length > 0) {
                        stylistOptionsHtml = `
                                        <option value="No Preference" data-i18n="noPreferenceOption">${this.t('noPreferenceOption')}</option>`;
                        stylistConfig.options.forEach(opt => {
                            const escaped = opt.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                            stylistOptionsHtml += `
                                        <option value="${escaped}">${escaped}</option>`;
                        });
                        console.log('[Chatbot] Loaded ' + stylistConfig.options.length + ' stylists from API');
                    } else {
                        stylistOptionsHtml += `
                                        <option value="Sara (Master Stylist)">Sara (Master Stylist)</option>
                                        <option value="David (Senior Stylist)">David (Senior Stylist)</option>
                                        <option value="Elena (Skin Specialist)">Elena (Skin Specialist)</option>`;
                    }
                } else {
                    stylistOptionsHtml += `
                                        <option value="Sara (Master Stylist)">Sara (Master Stylist)</option>
                                        <option value="David (Senior Stylist)">David (Senior Stylist)</option>
                                        <option value="Elena (Skin Specialist)">Elena (Skin Specialist)</option>`;
                }
            } catch (stylistError) {
                console.warn('[Chatbot] Failed to fetch stylists from API, using defaults:', stylistError);
                stylistOptionsHtml += `
                                        <option value="Sara (Master Stylist)">Sara (Master Stylist)</option>
                                        <option value="David (Senior Stylist)">David (Senior Stylist)</option>
                                        <option value="Elena (Skin Specialist)">Elena (Skin Specialist)</option>`;
            }

            this.hideTyping();

            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';
            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const isFullscreen = this.isFullscreen || this.container.classList.contains('fullscreen');
            const formMaxWidth = isFullscreen ? '90%' : '85%';

            // Build options
            let serviceOptions = `<option value="" data-i18n="selectServiceOption">${this.t('selectServiceOption')}</option>`;
            if (dynamicServices.length > 0) {
                const groupedServices = {};
                dynamicServices.forEach(svc => {
                    const groupName = svc.category_name || 'Other Services';
                    if (!groupedServices[groupName]) groupedServices[groupName] = [];
                    groupedServices[groupName].push(svc);
                });

                Object.keys(groupedServices).forEach(groupName => {
                    serviceOptions += `<optgroup label="${groupName}">`;
                    groupedServices[groupName].forEach(svc => {
                        const bookingKey = svc.booking_key || `service:${svc.id}`;
                        const isSelected = preselectedService && (preselectedService === bookingKey || preselectedService === svc.name) ? 'selected' : '';
                        const durationDisplay = svc.duration || svc.duration_minutes || 0;
                        const priceDisplay = typeof svc.price === 'number' && svc.price > 0 ? ` - ₹${svc.price}` : '';
                        const durationLabel = durationDisplay ? ` (${durationDisplay}m)` : '';
                        const mappedAppointmentServiceId = svc.appointment_service_id || '';
                        serviceOptions += `<option value="${bookingKey}" data-service-name="${svc.name}" data-appointment-service-id="${mappedAppointmentServiceId}" ${isSelected}>${svc.name}${durationLabel}${priceDisplay}</option>`;
                    });
                    serviceOptions += `</optgroup>`;
                });
            } else if (eventTypes.length > 0) {
                serviceOptions += eventTypes.map(et => {
                    const isSelected = preselectedService && (preselectedService === et.uri || preselectedService === et.name) ? 'selected' : '';
                    return `<option value="${et.uri}" ${isSelected}>${et.name} (${et.duration}m)</option>`;
                }).join('');
            } else {
                // Fallback options if API fails or database is empty
                if (calendlyError) {
                    serviceOptions += `<option value="" disabled>⚠️ ${calendlyError}</option>`;
                }
                const fallbackServices = [
                    'Hair Cuts & Styling',
                    'Hair Coloring',
                    'Spa & Body Care',
                    'Facials & Skin',
                    'Manicure & Pedicure',
                    'Bridal & Makeup',
                    'Consultation',
                    'Special Packages'
                ];
                serviceOptions += fallbackServices.map(srv => {
                    const isSelected = preselectedService && preselectedService === srv ? 'selected' : '';
                    return `<option value="${srv}" ${isSelected}>${srv}</option>`;
                }).join('');
            }

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                   <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width: 100% !important; overflow: visible !important; display: flex !important; justify-content: center !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width: ${formMaxWidth} !important; width: 100% !important; padding: 0 !important; min-width: 320px !important; display: block !important; margin-left: 0 !important; margin-right: 0 !important;">
                        <div style="background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%); border-radius: 18px; padding: 20px 18px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); width: 100%; box-sizing: border-box; max-width: 100%; overflow: visible;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 2px solid #e2e8f0;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3); flex-shrink: 0;">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                </div>
                                <div style="flex: 1; min-width: 0;">
                                    <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; line-height: 1.3;" data-i18n="loc_bookMeetingTitle">${this.t('loc_bookMeetingTitle')}</h3>
                                </div>
                            </div>
                            <form id="book-meeting-chat-form" onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleBookMeetingSubmitFromChat(event)" style="margin: 0; width: 100%; box-sizing: border-box;">
                                <div id="booking-form-error" style="display:none; background:#fef2f2; border:1px solid #fecaca; color:#dc2626; padding:10px 12px; border-radius:8px; margin-bottom:12px; font-size:12px;"></div>
                                <div style="margin-bottom: 16px;">
                                    <p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;" data-i18n="step1Label">${this.t('step1Label')}</p>
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="serviceTypeLabel">${this.t('serviceTypeLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <select name="service_type" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b;" onchange="window.mobiloliteWidgetNew.resetTimeSlot(this.form); window.mobiloliteWidgetNew.saveDraft(this.form)">
                                        ${serviceOptions}
                                    </select>
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;"><span data-i18n="step2Label">${this.t('step2Label')}</span> <span style="font-size: 11px; color: #64748b;" data-i18n="optionalTextStr">${this.t('optionalTextStr')}</span></p>
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;" data-i18n="preferredStylistLabel">${this.t('preferredStylistLabel')}</label>
                                    <select name="preferred_stylist" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b;" onchange="window.mobiloliteWidgetNew.saveDraft(this.form)">
                                        ${stylistOptionsHtml}
                                    </select>
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;" data-i18n="step3Label">${this.t('step3Label')}</p>
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="preferredDateLabel">${this.t('preferredDateLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="date" name="appointment_date" required min="${new Date().toISOString().split('T')[0]}" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b;" onchange="window.mobiloliteWidgetNew.fetchSlots(this.value, this.form); window.mobiloliteWidgetNew.saveDraft(this.form)">
                                    <div style="margin-top: 12px;">
                                        <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="preferredTimeLabel">${this.t('preferredTimeLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                        <select name="appointment_time" required disabled style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #f1f5f9; color: #64748b;" onchange="window.mobiloliteWidgetNew.saveDraft(this.form)">
                                            <option value="" data-i18n="selectDateFirstOption">${this.t('selectDateFirstOption')}</option>
                                        </select>
                                        <div style="font-size: 10px; color: #64748b; margin-top: 5px;" data-i18n="futureDateNote">${this.t('futureDateNote')}</div>
                                    </div>
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;" data-i18n="step4Label">${this.t('step4Label')}</p>
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="loc_formNameLabel">${this.t('loc_formNameLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="name" placeholder="${this.t('loc_formNamePlaceholder')}" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b;" oninput="window.mobiloliteWidgetNew.saveDraft(this.form)">
                                </div>
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="mobileLabel">${this.t('mobileLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span> <span style="color: #64748b; font-weight: 400; font-size: 11px;">required for appointment contact</span></label>
                                    <div style="display: flex; gap: 8px;">
                                        ${this.getCountrySelectorHtml()}
                                        <input type="tel" name="phone_number" placeholder="${this.t('Phone Number')}" required style="flex: 1; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b;" oninput="const form = this.form; const code = form.querySelector('input[name=country_code_val]').value; form.querySelector('input[name=phone]').value = code + ' ' + this.value; window.mobiloliteWidgetNew.saveDraft(form);">
                                    </div>
                                    <input type="hidden" name="phone" value="">
                                    <div style="font-size: 11px; color: #64748b; margin-top: 6px;">We use this number only for appointment contact details.</div>
                                </div>
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="loc_formEmailLabel">${this.t('loc_formEmailLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span> <span style="font-size: 11px; color: #64748b;">OTP and confirmation go here</span></label>
                                    <input type="email" name="email" placeholder="${this.t('loc_formEmailPlaceholder')}" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b;" oninput="window.mobiloliteWidgetNew.saveDraft(this.form)">
                                    <div style="font-size: 11px; color: #64748b; margin-top: 6px;">Enter a real email address to receive the 6-digit booking code.</div>
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="notesLabel">${this.t('notesLabel')}</span> <span style="font-size: 11px; color: #64748b;" data-i18n="optionalTextStr">${this.t('optionalTextStr')}</span></label>
                                    <textarea name="notes" placeholder="${this.t('notesPlaceholder')}" data-i18n-placeholder="notesPlaceholder" rows="2" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; resize: vertical; min-height: 64px;" oninput="window.mobiloliteWidgetNew.saveDraft(this.form)"></textarea>
                                </div>
                                <button type="submit" style="width: 100%; padding: 14px 18px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: white; border: none; border-radius: 12px; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.3s; box-shadow: 0 6px 18px rgba(37, 99, 235, 0.3);" data-i18n="submitApptButton">${this.t('submitApptButton')}</button>
                            </form>
                        </div>
                    </div>
                </div>
            `;
            chatArea.appendChild(messageEl);
            this.scrollToBottom();
            this.messages.push({ sender: 'bot', message: 'Book a Meeting Form', timestamp: timestamp, isForm: true });

            // Restore draft if exists (and apply any pending voice prefill)
            setTimeout(async () => {
                const draft = this.loadDraft();
                if (draft) {
                    const form = messageEl.querySelector('#book-meeting-chat-form');
                    if (form) {
                        if (draft.name) form.querySelector('[name="name"]').value = draft.name;
                        if (draft.email) form.querySelector('[name="email"]').value = draft.email;
                        if (draft.phone_number) form.querySelector('[name="phone_number"]').value = draft.phone_number;
                        if (draft.phone) form.querySelector('[name="phone"]').value = draft.phone;
                        if (draft.country_code_val) form.querySelector('[name="country_code_val"]').value = draft.country_code_val;
                        if (draft.service_type) form.querySelector('[name="service_type"]').value = draft.service_type;
                        if (draft.appointment_date) {
                            form.querySelector('[name="appointment_date"]').value = draft.appointment_date;
                            if (draft.service_type) {
                                await this.fetchSlots(draft.appointment_date, form);
                                if (draft.appointment_time) {
                                    const tSel = form.querySelector('[name="appointment_time"]');
                                    if (tSel && Array.from(tSel.options).some(opt => opt.value === draft.appointment_time)) {
                                        tSel.value = draft.appointment_time;
                                    }
                                }
                            }
                        }
                        if (draft.preferred_stylist) form.querySelector('[name="preferred_stylist"]').value = draft.preferred_stylist;
                        if (draft.notes) form.querySelector('[name="notes"]').value = draft.notes;
                        console.log('📋 Draft restored:', draft);
                    }
                }

                // If a voice flow requested booking, prefill from captured voice args.
                if (this.pendingVoiceBookingPrefill) {
                    const form = messageEl.querySelector('#book-meeting-chat-form');
                    if (form) {
                        const prefill = this.pendingVoiceBookingPrefill;

                        if (prefill.name) form.querySelector('[name="name"]').value = prefill.name;
                        if (prefill.email) form.querySelector('[name="email"]').value = prefill.email;
                        if (prefill.notes) form.querySelector('[name="notes"]').value = prefill.notes;

                        // Phone split: +CC + local number
                        const rawPhone = String(prefill.phone || '').trim();
                        let countryCode = '+1';
                        let localNumber = rawPhone;
                        const codeMatch = rawPhone.match(/^(\+\d{1,4})\s*(.*)$/);
                        if (codeMatch) {
                            countryCode = codeMatch[1];
                            localNumber = codeMatch[2] || '';
                        }
                        const ccInput = form.querySelector('[name="country_code_val"]');
                        const phoneInput = form.querySelector('[name="phone_number"]');
                        const hiddenPhone = form.querySelector('[name="phone"]');
                        if (ccInput) ccInput.value = countryCode;
                        if (phoneInput) phoneInput.value = localNumber || rawPhone;
                        if (hiddenPhone) hiddenPhone.value = `${countryCode} ${localNumber || rawPhone}`.trim();

                        // Service mapping from voice text to available dropdown option
                        const serviceSelect = form.querySelector('[name="service_type"]');
                        if (serviceSelect && prefill.service) {
                            const serviceQuery = String(prefill.service).toLowerCase();
                            const serviceOptions = Array.from(serviceSelect.options || []);
                            const matched = serviceOptions.find(opt =>
                                opt.value &&
                                (
                                    String(opt.value).toLowerCase().includes(serviceQuery) ||
                                    String(opt.textContent || '').toLowerCase().includes(serviceQuery)
                                )
                            );
                            if (matched) serviceSelect.value = matched.value;
                        }

                        // Time mapping to nearest available slot
                        const preferredDt = prefill.preferred_time ? new Date(prefill.preferred_time) : null;
                        if (preferredDt && !Number.isNaN(preferredDt.getTime())) {
                            const dateField = form.querySelector('[name="appointment_date"]');
                            const yyyy = preferredDt.getFullYear();
                            const mm = String(preferredDt.getMonth() + 1).padStart(2, '0');
                            const dd = String(preferredDt.getDate()).padStart(2, '0');
                            const ymd = `${yyyy}-${mm}-${dd}`;
                            if (dateField) dateField.value = ymd;

                            if (serviceSelect && serviceSelect.value) {
                                await this.fetchSlots(ymd);
                                const timeSelect = form.querySelector('[name="appointment_time"]');
                                if (timeSelect && timeSelect.options && timeSelect.options.length > 0) {
                                    let bestValue = '';
                                    let bestDiff = Infinity;
                                    Array.from(timeSelect.options).forEach(opt => {
                                        if (!opt.value) return;
                                        const slotDt = new Date(opt.value);
                                        if (Number.isNaN(slotDt.getTime())) return;
                                        const diff = Math.abs(slotDt.getTime() - preferredDt.getTime());
                                        if (diff < bestDiff) {
                                            bestDiff = diff;
                                            bestValue = opt.value;
                                        }
                                    });
                                    if (bestValue) timeSelect.value = bestValue;
                                }
                            }
                        }

                        this.saveDraft(form);
                    }

                    this.pendingVoiceBookingPrefill = null;
                }
            }, 100);
        }

        resetTimeSlot(formElement = null) {
            const form = formElement || document.querySelector('#book-meeting-chat-form');
            if (!form) return;
            const timeSelect = form.querySelector('select[name="appointment_time"]');
            if (timeSelect) {
                timeSelect.innerHTML = `<option value="" data-i18n="selectDateFirstOption">${this.t('selectDateFirstOption')}</option>`;
                timeSelect.disabled = true;
                timeSelect.style.background = '#f1f5f9';
            }
        }

        async fetchSlots(dateStr, formElement = null) {
            const form = formElement || document.querySelector('#book-meeting-chat-form');
            if (!form) return;

            const serviceSelect = form.querySelector('select[name="service_type"]');
            const eventTypeUri = serviceSelect.value;
            const isDashboardService = eventTypeUri.startsWith('service:');
            const timeSelect = form.querySelector('select[name="appointment_time"]');
            if (!timeSelect) return;
            const timeInputContainer = timeSelect.parentElement;

            if (!eventTypeUri || !dateStr) {
                timeSelect.disabled = true;
                timeSelect.innerHTML = `<option value="" data-i18n="selectDateFirstOption">${this.t('selectDateFirstOption')}</option>`;
                return;
            }

            // Show loading
            timeSelect.innerHTML = '<option>Loading slots...</option>';
            timeSelect.disabled = true;

            try {
                let slots = [];
                const result = await this.calendly.getAvailability(eventTypeUri, dateStr);
                console.log("Availability result:", result);
                slots = (result.availability && result.availability[dateStr]) || [];

                if (slots.length === 0) {
                    timeSelect.innerHTML = '<option value="">No slots available</option>';

                    const existingManualLink = form.querySelector('.manual-time-link');
                    if (existingManualLink) existingManualLink.remove();

                    if (isDashboardService) {
                        return;
                    }

                    // Add a tiny link to "Enter time manually"
                    let manualLink = form.querySelector('.manual-time-link');
                    if (!manualLink) {
                        manualLink = document.createElement('div');
                        manualLink.className = 'manual-time-link';
                        manualLink.style.cssText = 'font-size: 11px; color: #3b82f6; cursor: pointer; margin-top: 6px; text-decoration: underline;';
                        manualLink.textContent = 'Enter time manually';
                        manualLink.onclick = () => {
                            const timeInput = document.createElement('input');
                            timeInput.type = 'time';
                            timeInput.name = 'appointment_time';
                            timeInput.required = true;
                            timeInput.style.cssText = 'width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b;';
                            timeInput.onchange = () => this.saveDraft(form);

                            timeSelect.replaceWith(timeInput);
                            manualLink.remove();
                        };
                        timeInputContainer.appendChild(manualLink);
                    }
                } else {
                    timeSelect.innerHTML = '<option value="">Select a time...</option>';
                    slots.forEach(slot => {
                        if (slot.status === 'available') {
                            const startTime = new Date(slot.start_time);
                            const timeString = startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                            const option = document.createElement('option');
                            option.value = slot.start_time;
                            option.textContent = timeString;
                            timeSelect.appendChild(option);
                        }
                    });
                    timeSelect.disabled = false;
                    timeSelect.style.background = '#ffffff';
                    timeSelect.style.color = '#1e293b';

                    // Remove manual link if it exists
                    const manualLink = form.querySelector('.manual-time-link');
                    if (manualLink) manualLink.remove();
                }
            } catch (error) {
                console.error('Error fetching slots:', error);
                timeSelect.innerHTML = '<option value="">Error loading slots</option>';
                const manualLink = form.querySelector('.manual-time-link');
                if (manualLink) manualLink.remove();
            }
        }

        showJobApplicationFormInChat(jobId = null, jobTitle = null) {
            console.log('showJobApplicationFormInChat called with:', { jobId, jobTitle });
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Create message element
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const isFullscreen = this.isFullscreen || this.container.classList.contains('fullscreen');
            const formMaxWidth = isFullscreen ? '90%' : '75%';

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width: 100% !important; overflow: visible !important; display: flex !important; justify-content: center !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width: ${formMaxWidth} !important; width: 100% !important; padding: 0 !important; min-width: 320px !important; display: block !important; margin-left: 0 !important; margin-right: 0 !important;">
                        <div style="background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%); border-radius: 18px; padding: 20px 18px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); width: 100%; box-sizing: border-box; max-width: 100%; overflow: visible;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 2px solid #e2e8f0;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3); flex-shrink: 0;">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                </div>
                                <div style="flex: 1; min-width: 0;">
                                    <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; line-height: 1.3;" data-i18n="jobApplicationTitle">${this.t('jobApplicationTitle')}</h3>
                                </div>
                            </div>
                            <form id="job-application-chat-form" onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleJobApplicationSubmitFromChat(event)" style="margin: 0; width: 100%; box-sizing: border-box;">
                                ${jobId ? `<input type="hidden" name="job_id" value="${jobId}">` : ''}
                                ${jobTitle ? `<input type="hidden" name="job_title" value="${jobTitle}">` : ''}
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px; letter-spacing: 0.2px;"><span data-i18n="loc_formNameLabel">${this.t('loc_formNameLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="name" placeholder="${this.t('loc_formNamePlaceholder')}" data-i18n-placeholder="loc_formNamePlaceholder" required style="width: 100%; padding: 8px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px; letter-spacing: 0.2px;"><span data-i18n="formEmailLabel">${this.t('formEmailLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="email" name="email" placeholder="${this.t('loc_formEmailPlaceholder')}" data-i18n-placeholder="loc_formEmailPlaceholder" required style="width: 100%; padding: 8px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px; letter-spacing: 0.2px;"><span data-i18n="formPhoneLabel">${this.t('formPhoneLabel')}</span> <span style="color: #64748b; font-weight: 400; font-size: 11px;" data-i18n="optionalText">${this.t('optionalText')}</span></label>
                                    <div style="display: flex; gap: 8px;">
                                        ${this.getCountrySelectorHtml()}
                                        <input type="tel" name="phone_number" placeholder="${this.t('Phone Number')}" data-i18n-placeholder="Phone Number" style="flex: 1; padding: 8px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; min-width: 0;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="const form = this.form; const code = form.querySelector('input[name=country_code_val]').value; form.querySelector('input[name=phone]').value = code + ' ' + this.value; window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                    </div>
                                    <input type="hidden" name="phone" value="">
                                </div>
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;"><span data-i18n="formJobPositionLabel">${this.t('formJobPositionLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="job_position" placeholder="${jobTitle || this.t('formJobPositionPlaceholder')}" ${!jobTitle ? 'data-i18n-placeholder="formJobPositionPlaceholder"' : ''} value="${jobTitle || ''}" required style="width: 100%; padding: 8px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;"><span data-i18n="formResumeLabel">${this.t('formResumeLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <div style="position: relative; border: 2px solid #e2e8f0; border-radius: 8px; background: #ffffff; transition: all 0.2s; min-height: 42px; display: flex; align-items: center;" id="resume-upload-container" onmouseover="const input = this.querySelector('input[type=file]'); if(!input.files || !input.files[0]) { this.style.borderColor='#10b981'; }" onmouseout="const input = this.querySelector('input[type=file]'); if(!input.files || !input.files[0]) { this.style.borderColor='#e2e8f0'; }">
                                        <input type="file" name="resume" id="job-resume-input" accept=".pdf,.doc,.docx" required style="position: absolute; width: 100%; height: 100%; top: 0; left: 0; opacity: 0; cursor: pointer; z-index: 2;" onchange="const container = this.parentElement; const display = container.querySelector('.file-display'); if(this.files && this.files[0]) { const fileName = this.files[0].name.length > 40 ? this.files[0].name.substring(0, 37) + '...' : this.files[0].name; display.innerHTML = '<span style=\\'color: #10b981; font-weight: 500; display: flex; align-items: center; gap: 8px;\\'><svg width=\\'16\\' height=\\'16\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\'><path d=\\'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\'></path><polyline points=\\'17 8 12 3 7 8\\'></polyline><line x=\\'12\\' y1=\\'3\\' x2=\\'12\\' y2=\\'15\\'></line></svg>' + fileName + '</span>'; container.style.borderColor='#10b981'; } else { display.innerHTML = '<span style=\\'color: #64748b;\\' data-i18n=\\'formResumePlaceholder\\'>' + window.mobiloliteWidgetNew.t('formResumePlaceholder') + '</span>'; container.style.borderColor='#e2e8f0'; } window.mobiloliteWidgetNew.checkFormValidity(this.form);" onfocus="this.parentElement.style.borderColor='#10b981'; this.parentElement.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="const container = this.parentElement; const input = container.querySelector('input[type=file]'); if(!input.files || !input.files[0]) { container.style.borderColor='#e2e8f0'; } container.style.boxShadow='none';">
                                        <div class="file-display" style="padding: 10px 12px; color: #64748b; font-size: 13px; width: 100%; box-sizing: border-box;">
                                            <span data-i18n="formResumePlaceholder">${this.t('formResumePlaceholder')}</span>
                                        </div>
                                    </div>
                                </div>
                                <div style="margin-bottom: 12px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;"><span data-i18n="formCoverLetterLabel">${this.t('formCoverLetterLabel')}</span> <span style="color: #64748b; font-weight: 400; font-size: 11px; margin-left: 4px;" data-i18n="optionalText">${this.t('optionalText')}</span></label>
                                    <textarea name="cover_letter" placeholder="${this.t('formCoverLetterPlaceholder')}" data-i18n-placeholder="formCoverLetterPlaceholder" rows="2" maxlength="1000" style="width: 100%; padding: 8px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; resize: vertical; min-height: 60px; font-family: inherit; transition: all 0.2s; line-height: 1.5; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';" oninput="const counter = this.parentElement.querySelector('.char-counter'); if(counter) counter.textContent = this.value.length + ' / 1000';"></textarea>
                                    <div class="char-counter" style="margin-top: 6px; text-align: right; font-size: 11px; color: #94a3b8; font-weight: 500;">0 / 1000</div>
                                </div>
                                <button type="submit" disabled style="width: 100%; padding: 12px 18px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: not-allowed; transition: all 0.3s; box-shadow: 0 4px 14px rgba(16, 185, 129, 0.25); letter-spacing: 0.3px; text-transform: none; margin-top: 4px; box-sizing: border-box; opacity: 0.5;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(16, 185, 129, 0.35)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 14px rgba(16, 185, 129, 0.25)';" onmousedown="this.style.transform='translateY(0)';" onmouseup="this.style.transform='translateY(-2px)';"><span data-i18n="formSubmitApplicationButton">${this.t('formSubmitApplicationButton')}</span></button>
                            </form>
                        </div>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();

            // Explicitly set the job position value if provided
            if (jobTitle) {
                console.log('Setting job title in form input:', jobTitle);
                const form = messageEl.querySelector('#job-application-chat-form');
                if (form) {
                    const positionInput = form.querySelector('input[name="job_position"]');
                    if (positionInput) {
                        positionInput.value = jobTitle;
                    }
                }
            }

            // Save to messages array
            this.messages.push({
                sender: 'bot',
                message: 'Job Application Form',
                timestamp: timestamp,
                isForm: true,
                formType: 'job_application'
            });
        }

        async showContactUsFormInChat() {
            return this.showLeadFormInChat('contact_us');
        }

        async openBridalEnquiryModal() {
            if (this.checkInteractionBlock()) return;
            this.closeDropdown();
            this.resetInactivityTimer();
            this.addBotMessage('Here is our Bridal Services form. Please fill in your details and our team will get back to you shortly:');
            this.showBridalEnquiryFormInChat();
        }

        async showBridalEnquiryFormInChat() {
            return this.showLeadFormInChat('bridal_enquiry');
        }

        async handleBridalEnquirySubmitFromChat(event) {
            return this.handleLeadFormSubmitFromChat(event);
        }

        async openOffersEnquiryModal() {
            if (this.checkInteractionBlock()) return;
            this.closeDropdown();
            this.resetInactivityTimer();
            this.addBotMessage('Here are our current offers and exclusive packages:');
            this.showOffersPackagesCatalogInChat();
        }

        showOffersPackagesCatalogInChat() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';
            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const offers = [
                {
                    title: this.t('offerBridalTitle'),
                    price: '₹41,500',
                    badge: 'Save 25%',
                    summary: this.t('offerBridalDesc')
                },
                {
                    title: this.t('offerHairTitle'),
                    price: '₹12,500',
                    badge: 'Save 20%',
                    summary: this.t('offerHairDesc')
                },
                {
                    title: this.t('offerGoldTitle'),
                    price: '₹16,500/month',
                    badge: 'Most Popular',
                    summary: this.t('offerGoldDesc')
                },
                {
                    title: this.t('offerFamilyTitle'),
                    price: '₹29,000',
                    badge: 'Bundle Deal',
                    summary: this.t('offerFamilyDesc')
                }
            ];

            const offersHtml = offers.map(offer => `
                <div style="border:1px solid #fde68a;border-radius:12px;padding:12px;background:#ffffff">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                        <h4 style="margin:0;font-size:14px;color:#92400e;line-height:1.35">${offer.title}</h4>
                        <span style="font-size:10px;background:#fef3c7;color:#92400e;padding:4px 8px;border-radius:999px;font-weight:700;white-space:nowrap">${offer.badge}</span>
                    </div>
                    <p style="margin:8px 0 6px 0;font-size:12px;color:#b45309;line-height:1.45">${offer.summary}</p>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                        <strong style="font-size:14px;color:#78350f">${offer.price}</strong>
                        <button type="button" onclick="window.mobiloliteWidgetNew.showOffersEnquiryFormInChat('${offer.title}')" style="border:none;background:linear-gradient(135deg,#d97706 0%,#b45309 100%);color:#fff;padding:8px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer">${this.t('imInterested')}</button>
                    </div>
                </div>
            `).join('');

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width:100%;height:100%;object-fit:contain;padding:0;background:white;border-radius:50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width:100% !important;display:flex !important;justify-content:center !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width:88% !important;width:100%;padding:0 !important;min-width:300px !important;">
                        <div style="background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%);border-radius:18px;padding:18px;border:1px solid #fde68a;box-shadow:0 4px 12px rgba(0,0,0,0.08)">
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">
                                <div>
                                    <h3 style="margin:0;font-size:16px;color:#92400e">Offers & Packages</h3>
                                    <p style="margin:4px 0 0 0;font-size:12px;color:#b45309">Browse current plans before submitting your details.</p>
                                </div>
                                <button type="button" onclick="window.mobiloliteWidgetNew.showOffersEnquiryFormInChat()" style="border:none;background:#fff;color:#92400e;padding:8px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;border:1px solid #fcd34d">General Enquiry</button>
                            </div>
                            <div style="display:grid;gap:10px">${offersHtml}</div>
                        </div>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();
            this.messages.push({ sender: 'bot', message: 'Offers and packages catalog', isForm: false, timestamp: timestamp });
        }

        async showOffersEnquiryFormInChat(selectedPackage = '') {
            return this.showLeadFormInChat('offer_enquiry', { selectedPackage });
        }

        async handleOffersEnquirySubmitFromChat(event) {
            return this.handleLeadFormSubmitFromChat(event);
        }

        async openMembershipsEnquiryModal() {
            if (this.checkInteractionBlock()) return;
            this.closeDropdown();
            this.resetInactivityTimer();
            this.addBotMessage('Here is our Memberships form. Please fill in your details to get started:');
            this.showMembershipsEnquiryFormInChat();
        }

        async showMembershipsEnquiryFormInChat(selectedPackage = '') {
            return this.showLeadFormInChat('membership_enquiry', { selectedPackage });
        }

        async handleMembershipsSubmit(event) {
            return this.handleLeadFormSubmitFromChat(event);
        }

        async showServiceOptionsInChat() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            this.showTyping();

            let services = [
                { name: 'Hair Cuts & Styling', icon: '✂️', desc: 'Men & Women', price: 'From ₹300' },
                { name: 'Hair Coloring', icon: '🎨', desc: 'Global & Highlights', price: 'From ₹2,000' },
                { name: 'Spa & Body Care', icon: '🕯️', desc: 'Relax & Refresh', price: 'From ₹800' },
                { name: 'Facials & Skin', icon: '💆‍♀️', desc: 'Expert glow', price: 'From ₹1,200' },
                { name: 'Manicure & Pedicure', icon: '💅', desc: 'Nail perfection', price: 'From ₹400' },
                { name: 'Bridal & Makeup', icon: '💄', desc: 'Special looks', price: 'From ₹2,500' },
                { name: 'Consultation', icon: '💬', desc: 'Expert advice', price: 'FREE' },
                { name: 'Special Packages', icon: '🎁', desc: 'Exclusive bundles', price: 'From ₹40,000' }
            ];

            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const response = await fetch(`${baseUrl}/api/v1/services/?status=active&is_featured=true&limit=8`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && data.data && data.data.length > 0) {
                        services = data.data.map(srv => {
                            let defaultIcon = '✨';
                            const lowerCat = (srv.category_name || '').toLowerCase();
                            const lowerName = srv.name.toLowerCase();
                            if (lowerCat.includes('hair') || lowerName.includes('hair') || lowerName.includes('cut') || lowerName.includes('blow')) {
                                defaultIcon = lowerName.includes('color') ? '🎨' : '✂️';
                            } else if (lowerCat.includes('spa') || lowerName.includes('spa') || lowerName.includes('massage')) {
                                defaultIcon = '🕯️';
                            } else if (lowerCat.includes('facial') || lowerCat.includes('skin') || lowerName.includes('facial')) {
                                defaultIcon = '💆‍♀️';
                            } else if (lowerCat.includes('nail') || lowerCat.includes('manicure') || lowerCat.includes('pedicure') || lowerName.includes('nail')) {
                                defaultIcon = '💅';
                            } else if (lowerCat.includes('bridal') || lowerCat.includes('makeup')) {
                                defaultIcon = '💄';
                            } else if (lowerName.includes('consult') || lowerCat.includes('consult')) {
                                defaultIcon = '💬';
                            }
                            return {
                                name: srv.name,
                                icon: defaultIcon,
                                desc: srv.description || srv.category_name || 'Premium Service',
                                price: srv.price > 0 ? `From ₹${srv.price}` : 'Price on request'
                            };
                        });
                    }
                }
            } catch (error) {
                console.warn('Failed to fetch dynamic services, falling back to defaults');
            }

            this.hideTyping();

            // Create message element
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const servicesHtml = services.map(service => {
                // Escape single quotes and special characters for onclick attribute
                const escapedName = service.name.replace(/'/g, "\\'").replace(/&/g, '&amp;');
                return `
                <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.showBookMeetingFormInChat('${escapedName}')" style="cursor: pointer; padding: 8px; border: 1px solid #e2e8f0; border-radius: 8px; background: white; transition: all 0.2s; text-align: center;" onmouseover="this.style.borderColor='#3b82f6'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(59, 130, 246, 0.15)';" onmouseout="this.style.borderColor='#e2e8f0'; this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                    <div style="font-size: 20px; margin-bottom: 4px;">${service.icon}</div>
                    <p style="margin: 0; font-size: 11px; font-weight: 600; color: #1e293b; margin-bottom: 2px;">${service.name}</p>
                    <p style="margin: 0; font-size: 9px; color: #64748b;">${service.desc}</p>
                    <p style="margin: 3px 0 0 0; font-size: 10px; color: #b45309; font-weight: 700;">${service.price}</p>
                </div>
            `;
            }).join('');

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble">
                        <p style="margin: 0 0 16px 0; font-size: 14px; color: #1e293b; line-height: 1.5;">Glamour Luxury Salon provides premium beauty and wellness services tailored to your needs. Our comprehensive service offerings include:</p>
                        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 12px;">
                            ${servicesHtml}
                        </div>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();

            // Save to messages array
            this.messages.push({
                sender: 'bot',
                message: 'Service options displayed',
                timestamp: timestamp,
                options: services.map(s => ({ text: s.name, value: s.name }))
            });
        }


        showPostFormActionButtons() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Create message element for action buttons
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble" style="background: linear-gradient(135deg, #fdf8ec 0%, #fcf2e0 100%) !important; border: 1px solid #f9e6c5 !important; box-shadow: 0 2px 8px rgba(0, 82, 204, 0.1) !important;">
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                            <button class="post-form-action-btn" data-action="continue_chat" style="flex: 1; min-width: 140px; padding: 12px 20px; background: linear-gradient(135deg, #b78f2e 0%, #e2a543 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(0, 82, 204, 0.25); display: flex; align-items: center; justify-content: center; gap: 8px;">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                                Continue Chatting
                            </button>
                            <button class="post-form-action-btn" data-action="talk_to_human" style="flex: 1; min-width: 140px; padding: 12px 20px; background: linear-gradient(135deg, #b78f2e 0%, #e2a543 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(0, 82, 204, 0.25); display: flex; align-items: center; justify-content: center; gap: 8px;">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                                Talk to Human
                            </button>
                        </div>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();

            // Add event listeners to action buttons
            const actionButtons = messageEl.querySelectorAll('.post-form-action-btn');
            actionButtons.forEach(btn => {
                // Add hover effects
                btn.addEventListener('mouseover', () => {
                    btn.style.transform = 'translateY(-2px)';
                    btn.style.boxShadow = '0 6px 20px rgba(0, 82, 204, 0.35)';
                });
                btn.addEventListener('mouseout', () => {
                    btn.style.transform = 'translateY(0)';
                    btn.style.boxShadow = '0 4px 12px rgba(0, 82, 204, 0.25)';
                });

                // Add click handler
                btn.addEventListener('click', () => {
                    const action = btn.getAttribute('data-action');
                    this.handlePostFormAction(action);
                });
            });

            // Save to messages array
            this.messages.push({
                sender: 'bot',
                message: 'Post-form action buttons',
                timestamp: timestamp,
                isActionButtons: true
            });
        }

        handlePostFormAction(action) {
            if (action === 'continue_chat') {
                // Reset conversation and allow new questions
                this.addUserMessage('I want to continue chatting');
                this.addBotMessage('Sure! How can I help you today?');
            } else if (action === 'talk_to_human') {
                // Trigger handoff to human agent
                this.addUserMessage('I want to talk to a human');
                this.sendToConversation('I want to talk to a human agent');
            }
        }

        renderBackendOptions(options) {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea || !options || options.length === 0) return;

            // Create message element for action buttons from backend
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            // Generate buttons HTML from backend options
            const buttonsHtml = options.map((option, index) => {
                // Use header blue color for all buttons
                const headerBlue = {
                    bg: 'linear-gradient(135deg, #b78f2e 0%, #e2a543 100%)',
                    shadow: 'rgba(0, 82, 204, 0.25)'
                };
                const color = headerBlue;

                // Try to translate label based on action or use original label
                let displayLabel = option.label;
                const lang = this.currentLanguage || 'en';

                // Icon logic
                const getIcon = (txt, act) => {
                    const lower = (txt || '').toLowerCase();
                    const actStr = (act || '');

                    if (lower.includes('book') || lower.includes('meeting') || actStr === 'START_LEAD_FORM') {
                        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>';
                    }
                    if (lower.includes('service') || actStr === 'SHOW_SERVICES') {
                        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>';
                    }
                    if (lower.includes('job') || lower.includes('career') || actStr.startsWith('APPLY_FOR_JOB')) {
                        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>';
                    }
                    if (lower.includes('human') || lower.includes('contact') || actStr === 'HANDOFF_TO_HUMAN') {
                        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>';
                    }
                    if (lower.includes('chat') || actStr === 'KEEP_CHATTING' || actStr === 'continue_chat') {
                        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>';
                    }
                    return '';
                };

                if (TRANSLATIONS[lang]) {
                    const actionMap = {
                        'START_LEAD_FORM': 'bookMeeting',
                        'SHOW_SERVICES': 'ourServices'
                    };

                    // Check if action maps to a key
                    if (actionMap[option.action] && TRANSLATIONS[lang][actionMap[option.action]]) {
                        displayLabel = TRANSLATIONS[lang][actionMap[option.action]];
                    }
                    // Fallback: check if label itself is a key (unlikely but possible)
                    else if (TRANSLATIONS[lang][option.label]) {
                        displayLabel = TRANSLATIONS[lang][option.label];
                    }
                }

                // Determine icon
                const iconHtml = getIcon(option.label, option.action);

                // Strip emoji
                displayLabel = displayLabel.replace(/^[\p{Emoji}\uFE0F\s]+/u, '');

                return `
                    <button class="backend-option-btn" data-action="${option.action}" data-label="${option.label}" style="width: calc(50% - 4px); padding: 12px 20px; background: ${color.bg}; color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px ${color.shadow}; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        ${iconHtml}<span>${displayLabel}</span>
                    </button>
                `;
            }).join('');

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width: 100% !important; width: 100% !important;">
                    <div class="mobilolite-new-message-bubble" style="background: white !important; border: 1px solid #f9e6c5 !important; box-shadow: 0 2px 8px rgba(0, 82, 204, 0.1) !important; width: 100% !important; max-width: 100% !important;">
                        <div style="display: flex; gap: 8px; flex-wrap: wrap; padding: 0px; list-style: none; min-width: 100% !important;">
                            ${buttonsHtml}
                        </div>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();

            // Add event listeners to backend option buttons
            const optionButtons = messageEl.querySelectorAll('.backend-option-btn');
            optionButtons.forEach(btn => {
                // Add hover effects
                btn.addEventListener('mouseover', () => {
                    btn.style.transform = 'translateY(-2px)';
                    btn.style.filter = 'brightness(1.1)';
                });
                btn.addEventListener('mouseout', () => {
                    btn.style.transform = 'translateY(0)';
                    btn.style.filter = 'brightness(1)';
                });

                // Add click handler
                btn.addEventListener('click', () => {
                    const action = btn.getAttribute('data-action');
                    const label = btn.getAttribute('data-label');
                    this.handleBackendOptionClick(action, label);
                });
            });

            // Save to messages array
            this.messages.push({
                sender: 'bot',
                message: 'Backend action buttons',
                timestamp: timestamp,
                isBackendOptions: true,
                options: options
            });
        }

        handleBackendOptionClick(action, label) {
            // Handle different actions
            if (action === 'KEEP_CHATTING' || action === 'continue_chat') {
                this.addUserMessage(label);
                this.addBotMessage('Sure! How can I help you today?');
            } else if (action === 'HANDOFF_TO_HUMAN' || action === 'talk_to_human') {
                this.addUserMessage(label);
                this.sendToConversation('I want to talk to a human agent');
            } else if (action === 'SHOW_SERVICES') {
                this.addUserMessage(label);
                this.showServiceOptionsInChat();
            } else if (action === 'START_LEAD_FORM') {
                this.showBookMeetingFormInChat();
            } else {
                // For any other action, send it to the conversation endpoint
                this.addUserMessage(label);
                this.sendToConversation(label);
            }
        }

        async openJobApplicationForm(jobId = null, jobTitle = null) {
            if (this.checkInteractionBlock()) return;
            this.closeDropdown();

            // Reset inactivity timer
            this.resetInactivityTimer();

            // Step 1: Add user message to chat
            console.log('openJobApplicationForm called with:', { jobId, jobTitle });

            let message = 'I want to apply for a job';
            if (jobId && jobTitle) {
                message = `I want to apply for ${jobTitle} (Job ID: ${jobId})`;
            } else if (jobTitle) {
                message = `I want to apply for ${jobTitle}`;
            } else if (jobId) {
                message = `I want to apply for this position (Job ID: ${jobId})`;
            }

            console.log('Constructed message:', message);
            this.addUserMessage(message);
            await this.executeOrchestratedUiIntent(
                message,
                { job_flow: true, form_type: 'job_application', job_id: jobId, job_title: jobTitle },
                { fallbackUiAction: 'OPEN_JOB_FORM', fallbackJobId: jobId, fallbackJobTitle: jobTitle }
            );
        }

        closeBookMeetingModal() {
            const modal = this.container.querySelector('#mobilolite-book-meeting-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        updateBookMeetingMessageCounter(textarea) {
            const counter = document.getElementById('book-meeting-message-counter');
            if (counter) {
                const length = textarea.value.length;
                counter.textContent = `${length} / 500`;
            }
        }

        validateBookMeetingForm() {
            const modal = this.container.querySelector('#mobilolite-book-meeting-modal');
            if (!modal) return false;

            const form = modal.querySelector('form');
            const name = form.querySelector('input[name="name"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim();
            const phone = form.querySelector('input[name="phone"]').value.trim();
            const company = form.querySelector('input[name="company"]').value.trim();
            const submitBtn = form.querySelector('#book-meeting-submit-btn');

            // Basic email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const isValid = name && email && emailRegex.test(email) && company;

            if (submitBtn) {
                submitBtn.disabled = !isValid;
            }

            return isValid;
        }

        validateInput(input) {
            const name = input.name;
            const value = input.value.trim();
            const parent = input.closest('div'); // Using closest div as container

            // Remove existing error message
            const existingError = parent.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }

            // Reset styles
            input.style.borderColor = '#e2e8f0';

            let errorMessage = '';

            if (input.hasAttribute('required') && !value) {
                errorMessage = this.t('fieldRequired');
            } else if (value) {
                if (name === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        errorMessage = this.t('invalidEmail');
                    }
                } else if (name === 'phone' && value) {
                    const phoneDigits = value.replace(/\D/g, '');
                    const phoneRegex = /^[\+]?[\d\s\-\(\)\.]+$/;
                    const isRepeating = /^(\d)\1+$/.test(phoneDigits);
                    if (!phoneRegex.test(value) || phoneDigits.length < 8 || isRepeating) {
                        errorMessage = this.t('invalidPhone');
                    }
                }
            }

            if (errorMessage) {
                input.style.borderColor = '#ef4444';
                const errorDiv = document.createElement('div');
                errorDiv.className = 'error-message';
                errorDiv.style.color = '#ef4444';
                errorDiv.style.fontSize = '11px';
                errorDiv.style.marginTop = '4px';
                errorDiv.textContent = errorMessage;
                parent.appendChild(errorDiv);
                this.checkFormValidity(input.form);
                return false;
            }

            this.checkFormValidity(input.form);
            return true;
        }

        // Validate date is in the future (Calendly requirement)
        validateFutureDate(input) {
            const selectedDate = new Date(input.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                input.value = ''; // Clear invalid past date
                input.style.borderColor = '#ef4444';
                alert('❌ ' + this.t('pastDateAlert'));
                return false;
            }

            input.style.borderColor = '#22c55e';
            return true;
        }

        // Send OTP for verification
        async sendOTP(identifier, purpose = 'booking', identifierType = 'phone') {
            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const normalizedIdentifier = identifierType === 'email'
                    ? String(identifier || '').trim().toLowerCase()
                    : String(identifier || '').trim().replace(/[^\d+]/g, '');
                const response = await fetch(`${baseUrl}/api/v1/calendly/otp/send`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        identifier: normalizedIdentifier,
                        identifier_type: identifierType,
                        purpose: purpose,
                        session_id: this.conversationId || null
                    })
                });

                const data = await response.json();
                if (data.success) {
                    return { success: true, message: data.message };
                } else {
                    return { success: false, message: data.detail || 'Failed to send OTP' };
                }
            } catch (error) {
                console.error('OTP send error:', error);
                return { success: false, message: 'Network error. Please try again.' };
            }
        }

        // Verify OTP
        async verifyOTP(identifier, otp, purpose = 'booking', identifierType = 'phone') {
            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const normalizedIdentifier = identifierType === 'email'
                    ? String(identifier || '').trim().toLowerCase()
                    : String(identifier || '').trim().replace(/[^\d+]/g, '');
                const response = await fetch(`${baseUrl}/api/v1/calendly/otp/verify`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        identifier: normalizedIdentifier,
                        identifier_type: identifierType,
                        otp: otp,
                        purpose: purpose,
                        session_id: this.conversationId || null
                    })
                });

                const data = await response.json();
                if (response.ok && data.success) {
                    return { success: true, token: data.token };
                } else {
                    return { success: false, message: data.detail || 'Invalid OTP' };
                }
            } catch (error) {
                console.error('OTP verify error:', error);
                return { success: false, message: 'Network error. Please try again.' };
            }
        }

        async sendLeadEmailOtp(email) {
            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const response = await fetch(`${baseUrl}/appointment/lead/otp/send`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: String(email || '').trim().toLowerCase() })
                });

                const data = await response.json();
                if (response.ok && data.status === 'ok') {
                    return { success: true, message: data.message };
                }
                return { success: false, message: data.detail || data.message || 'Failed to send verification code' };
            } catch (error) {
                console.error('Lead OTP send error:', error);
                return { success: false, message: 'Network error. Please try again.' };
            }
        }

        async verifyLeadEmailOtp(email, otp) {
            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';
                const response = await fetch(`${baseUrl}/appointment/lead/otp/verify`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: String(email || '').trim().toLowerCase(),
                        otp: String(otp || '').trim()
                    })
                });

                const data = await response.json();
                if (response.ok && data.status === 'ok') {
                    return { success: true };
                }
                return { success: false, message: data.detail || data.message || 'Invalid OTP' };
            } catch (error) {
                console.error('Lead OTP verify error:', error);
                return { success: false, message: 'Network error. Please try again.' };
            }
        }

        // Show OTP input modal
        showOTPVerificationStep(identifier, onSuccess, options = {}) {
            const identifierType = options.identifierType || 'phone';
            const purpose = options.purpose || 'booking';
            const title = options.title || this.t('verifyPhoneTitle');
            const description = options.description || this.t('verifyPhoneDesc').replace('{identifier}', `<strong>${identifier}</strong>`);
            const helperText = options.helperText || 'We’ll only use your number to confirm your booking.';
            const overlayHost = this.container || document.body;
            const renderInsideWidget = overlayHost !== document.body;
            const otpModal = document.createElement('div');
            otpModal.className = 'otp-verification-modal';
            otpModal.style.cssText = renderInsideWidget
                ? 'position: absolute; inset: 0; background: rgba(15,23,42,0.45); display: flex; align-items: center; justify-content: center; z-index: 10000; padding: 16px; border-radius: inherit;'
                : 'position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 10000;';

            otpModal.innerHTML = `
                <div style="background: white; border-radius: 16px; padding: 24px; max-width: 320px; width: 90%; box-shadow: 0 20px 40px rgba(0,0,0,0.2);">
                    <h3 style="margin: 0 0 8px; font-size: 18px; color: #1e293b;">${title}</h3>
                    <p style="margin: 0 0 12px; font-size: 14px; color: #64748b;">${description}</p>
                    <p style="margin: 0 0 14px; font-size: 11px; color: #475569;">${helperText}</p>
                    <div style="display: flex; justify-content: center; gap: 8px; margin-bottom: 20px;">
                        ${[1, 2, 3, 4, 5, 6].map((_, i) => `
                            <input type="text" maxlength="1" 
                                   style="width: 40px; height: 48px; text-align: center; font-size: 20px; font-weight: 700; border: 2px solid #e2e8f0; border-radius: 8px;"
                                   oninput="this.value = this.value.replace(/[^0-9]/g, ''); if(this.value && this.nextElementSibling) this.nextElementSibling.focus();"
                                   onkeydown="if(event.key === 'Backspace' && !this.value && this.previousElementSibling) this.previousElementSibling.focus();">
                        `).join('')}
                    </div>
                    <button onclick="window.mobiloliteWidgetNew.handleOTPSubmit(this.closest('.otp-verification-modal'))" 
                            style="width: 100%; padding: 12px; background: #2563eb; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
                        Verify OTP
                    </button>
                    <button onclick="this.closest('.otp-verification-modal').remove()" 
                            style="width: 100%; padding: 12px; background: transparent; color: #64748b; border: none; margin-top: 8px; cursor: pointer;">
                        Cancel
                    </button>
                    <div class="otp-error" style="color: #ef4444; text-align: center; margin-top: 12px; font-size: 13px; display: none;"></div>
                </div>
            `;

            otpModal.dataset.identifier = identifier;
            otpModal.dataset.identifierType = identifierType;
            otpModal.dataset.purpose = purpose;
            otpModal.dataset.callback = 'bookingOtpCallback';
            this.pendingOtpCallback = onSuccess;

            overlayHost.appendChild(otpModal);
            otpModal.querySelector('input').focus();
        }

        async handleOTPSubmit(modal) {
            const inputs = modal.querySelectorAll('input');
            const enteredOtp = Array.from(inputs).map(i => i.value).join('');
            const otp = enteredOtp;
            const identifier = modal.dataset.identifier;
            const identifierType = modal.dataset.identifierType || 'phone';
            const purpose = modal.dataset.purpose || 'booking';
            const errorDiv = modal.querySelector('.otp-error');

            if (otp.length !== 6) {
                errorDiv.textContent = 'Please enter all 6 digits';
                errorDiv.style.display = 'block';
                return;
            }

            const result = purpose === 'lead_lookup'
                ? await this.verifyLeadEmailOtp(identifier, otp)
                : await this.verifyOTP(identifier, otp, purpose, identifierType);

            if (result.success) {
                modal.remove();
                if (this.pendingOtpCallback) {
                    this.pendingOtpCallback(result.token);
                }
            } else {
                errorDiv.textContent = result.message;
                errorDiv.style.display = 'block';
                inputs.forEach(i => i.value = '');
                inputs[0].focus();
            }
        }

        checkFormValidity(form) {
            if (!form) return;
            const btn = form.querySelector('button[type="submit"]');
            if (!btn) return;

            const requiredInputs = form.querySelectorAll('input[required], textarea[required]');
            let allFilled = true;
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    allFilled = false;
                }
            });

            const hasErrors = form.querySelector('.error-message') !== null;

            if (allFilled && !hasErrors) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.style.cursor = 'pointer';
            } else {
                btn.disabled = true;
                btn.style.opacity = '0.5';
                btn.style.cursor = 'not-allowed';
            }
        }

        async handleBookMeetingSubmitFromChat(event) {
            event.preventDefault();
            const form = event.target;
            const submitBtn = form.querySelector('button[type="submit"]');

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            const countryCode = form.querySelector('input[name="country_code_val"]')?.value || '+1';
            const phoneVal = form.querySelector('input[name="phone_number"]')?.value;
            const fullPhone = form.querySelector('input[name="phone"]')?.value || (countryCode + phoneVal);
            const email = String(data.email || '').trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Validate required fields
            if (!data.service_type || !data.appointment_time || !data.appointment_date) {
                this.showFormError('#booking-form-error', 'Please select service, date and time.');
                return;
            }
            if (!email || !emailRegex.test(email)) {
                this.showFormError('#booking-form-error', 'Please enter a valid email to receive the OTP and booking confirmation.');
                return;
            }

            let startTime = data.appointment_time;
            // Handle manual time input (HH:mm) by combining with date
            if (startTime && startTime.length === 5 && startTime.includes(':')) {
                // Combine date and time to create a pseudo-ISO string
                startTime = `${data.appointment_date}T${startTime}:00`;
            }

            // Get the selected service display name
            const serviceSelect = form.querySelector('select[name="service_type"]');
            const selectedOption = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex] : null;
            const serviceName = selectedOption?.dataset?.serviceName || (selectedOption ? selectedOption.text : data.service_type);

            this.bookingDraft = {
                customer_name: data.name,
                customer_email: email,
                customer_phone: fullPhone.replace(/\s+/g, ''),
                event_type_uri: data.service_type,
                service_name: serviceName,
                preferred_stylist: data.preferred_stylist || 'No Preference',
                start_time: startTime,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                otp_identifier: email.toLowerCase(),
                otp_identifier_type: 'email'
            };

            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending Verification...';

            try {
                const res = await this.calendly.sendOtp(
                    this.bookingDraft.otp_identifier,
                    'booking',
                    this.bookingDraft.otp_identifier_type
                );
                if (res.success) {
                    this.pendingOtpContext = {
                        kind: 'booking',
                        identifier: this.bookingDraft.otp_identifier,
                        identifierType: this.bookingDraft.otp_identifier_type,
                        purpose: 'booking',
                        submitLabel: 'Confirm Appointment',
                        progressLabel: 'Finalizing...',
                        title: 'Verify Your Identity',
                        description: 'This helps us prevent fake bookings. Enter the code sent to your email address.',
                        privacyMessage: 'We only use your email to verify this appointment and send your confirmation.'
                    };
                    this.showOtpFormInChat(
                        this.bookingDraft.otp_identifier,
                        this.bookingDraft.otp_identifier_type,
                        {
                            title: 'Verify Your Identity',
                            description: 'This helps us prevent fake bookings. Enter the code sent to your email address.',
                            submitLabel: 'Confirm Appointment',
                            privacyMessage: 'We only use your email to verify this appointment and send your confirmation.'
                        }
                    );
                    const container = form.closest('.mobilolite-new-message-bubble');
                    container.innerHTML = `<div style="padding:20px;text-align:center;color:#3b82f6;background:#eff6ff;border-radius:12px">
                        <div style="font-size:24px;margin-bottom:8px">📩</div>
                        <b>Code Sent!</b><br>
                        Please enter the 6-digit code sent to your email:<br>
                        <b>${this.bookingDraft.customer_email}</b>
                    </div>`;
                    // Scroll to bottom to show OTP form
                    this.scrollToBottom();
                } else {
                    this.showFormError('#booking-form-error', 'Failed to send OTP: ' + (res.message || 'Please check your phone number.'));
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Try Again';
                }
            } catch (e) {
                console.error(e);
                this.showFormError('#booking-form-error', 'Network error. Please check your connection and try again.');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Try Again';
            }
        }

        showOtpFormInChat(identifier, identifierType = 'phone', options = {}) {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;
            const deliveryLabel = identifierType === 'email' ? 'email address' : 'phone';
            const title = options.title || 'Verify Your Identity';
            const description = options.description || `This helps us prevent fake requests. Enter the code sent to your ${deliveryLabel}.`;
            const submitLabel = options.submitLabel || 'Confirm';
            const privacyMessage = options.privacyMessage || 'We only use your contact details to verify this request.';

            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';
            // Bot avatar
            const avatarHtml = `
                <div class="mobilolite-new-message-avatar">
                   <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>`;

            messageEl.innerHTML = avatarHtml + `
                <div class="mobilolite-new-message-content" style="justify-content:flex-start">
                    <div class="mobilolite-new-message-bubble" style="width:100%;max-width:320px;background:transparent;box-shadow:none;padding:0">
                        <div style="background:#ffffff;padding:24px;border-radius:18px;box-shadow:0 4px 12px rgba(0,0,0,0.1);border:1px solid #e2e8f0">
                            <h3 style="margin:0 0 8px 0;text-align:center;color:#1e293b;font-size:16px">${title}</h3>
                            <p style="text-align:center;margin:0 0 20px 0;font-size:13px;color:#64748b;line-height:1.4">
                                ${description}
                            </p>
                            <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleOtpSubmit(event)">
                                <div id="otp-form-error" style="display:none; background:#fef2f2; border:1px solid #fecaca; color:#dc2626; padding:10px 12px; border-radius:8px; margin-bottom:12px; font-size:12px; text-align:center;"></div>
                                <div style="display:flex;justify-content:center;margin-bottom:20px">
                                    <input type="text" name="otp" placeholder="000000" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" style="width:160px;padding:12px;border:2px solid #cbd5e1;border-radius:12px;font-size:24px;text-align:center;letter-spacing:6px;font-weight:700;color:#334155;outline:none;transition:all 0.2s" onfocus="this.style.borderColor='#3b82f6';this.style.boxShadow='0 0 0 4px rgba(59,130,246,0.1)'" onblur="this.style.borderColor='#cbd5e1';this.style.boxShadow='none'">
                                </div>
                                <button type="submit" style="width:100%;padding:14px;background:linear-gradient(135deg, #d4af37 0%, #b8860b 100%);color:white;border:none;border-radius:12px;font-weight:600;font-size:14px;cursor:pointer;box-shadow:0 4px 6px -1px rgba(59,130,246,0.5)">${submitLabel}</button>
                                <div style="text-align:center;margin-top:12px">
                                    <button type="button" onclick="window.mobiloliteWidgetNew.resendOtp()" style="background:none;border:none;color:#64748b;font-size:12px;cursor:pointer;text-decoration:underline">Resend Code</button>
                                </div>
                                <div style="margin-top: 12px; padding: 10px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                                    <p style="margin: 0 0 4px 0; font-size: 11px; color: #334155; font-weight: 600; text-align: center;">🔒 Your Privacy Matters</p>
                                    <p style="margin: 0; font-size: 10px; color: #64748b; line-height: 1.4; text-align: center;">
                                        ${privacyMessage}
                                        <br>Your data is never shared or sold.
                                        <a href="/privacy" target="_blank" style="color: #3b82f6; text-decoration: underline;">Privacy Policy</a>
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>`;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();
        }

        async resendOtp() {
            const otpContext = this.pendingOtpContext || {};
            if (!otpContext.identifier) return;
            try {
                await this.calendly.sendOtp(
                    otpContext.identifier,
                    otpContext.purpose || 'booking',
                    otpContext.identifierType || 'phone'
                );
                // Show success as a temporary toast-like message
                const errorEl = document.querySelector('#otp-form-error');
                if (errorEl) {
                    errorEl.style.background = '#ecfdf5';
                    errorEl.style.borderColor = '#86efac';
                    errorEl.style.color = '#065f46';
                    errorEl.textContent = '✓ Code resent successfully!';
                    errorEl.style.display = 'block';
                    setTimeout(() => {
                        errorEl.style.display = 'none';
                        errorEl.style.background = '#fef2f2';
                        errorEl.style.borderColor = '#fecaca';
                        errorEl.style.color = '#dc2626';
                    }, 3000);
                }
            } catch (e) {
                console.error(e);
                this.showFormError('#otp-form-error', 'Failed to resend code. Please try again.');
            }
        }

        async handleOtpSubmit(event) {
            event.preventDefault();
            const form = event.target;
            const otpInput = form.querySelector('input[name="otp"]');
            const enteredOtp = (otpInput.value || '').replace(/[^0-9]/g, '');
            const otp = enteredOtp;
            const btn = form.querySelector('button[type="submit"]');

            if (otp.length !== 6) {
                this.showFormError('#otp-form-error', 'Enter a valid 6-digit OTP.');
                otpInput.focus();
                return;
            }

            btn.disabled = true;
            btn.textContent = 'Verifying...';

            try {
                const otpContext = this.pendingOtpContext || {
                    kind: 'booking',
                    identifier: this.bookingDraft.otp_identifier,
                    identifierType: this.bookingDraft.otp_identifier_type || 'phone',
                    purpose: 'booking',
                    submitLabel: 'Confirm Appointment',
                    progressLabel: 'Finalizing...'
                };
                if (!otpContext.identifier) {
                    throw new Error('Verification session expired. Please start again.');
                }

                // Verify OTP
                const verifyRes = await this.calendly.verifyOtp(
                    otpContext.identifier,
                    otp,
                    otpContext.purpose || 'booking',
                    otpContext.identifierType || 'phone'
                );

                if (verifyRes.success) {
                    btn.textContent = otpContext.progressLabel || 'Finalizing...';
                    const token = verifyRes.token;
                    if (otpContext.kind === 'lead') {
                        await this.finalizeLeadSubmission(token, form);
                    } else {
                        await this.finalizeBookingSubmission(token, form, btn);
                    }
                } else {
                    this.showFormError('#otp-form-error', 'Incorrect code. Please check and try again.');
                    btn.disabled = false;
                    btn.textContent = otpContext.submitLabel || 'Confirm';
                    otpInput.value = '';
                    otpInput.focus();
                }
            } catch (e) {
                console.error(e);
                this.showFormError('#otp-form-error', e.message || 'An error occurred. Please check your connection and try again.');
                btn.disabled = false;
                btn.textContent = (this.pendingOtpContext && this.pendingOtpContext.submitLabel) || 'Confirm';
            }
        }

        async finalizeBookingSubmission(token, form, btn) {
            const bookRes = await this.calendly.createBooking(this.bookingDraft, token);

            if (!bookRes.success) {
                throw new Error(bookRes.message || 'Please try again.');
            }

            const container = form.closest('.mobilolite-new-message-bubble');
            container.innerHTML = `
                <div style="background:#ffffff;padding:30px 20px;border-radius:18px;text-align:center;box-shadow:0 10px 25px -5px rgba(0,0,0,0.1)">
                    <div style="width:60px;height:60px;background:#ecfdf5;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 15px auto">
                        <span style="font-size:30px">🎉</span>
                    </div>
                    <h3 style="margin:0 0 8px 0;color:#065f46">Booking Confirmed!</h3>
                    <p style="margin:0 0 20px 0;color:#64748b;font-size:14px">Your appointment is set for<br><b>${new Date(this.bookingDraft.start_time).toLocaleString()}</b></p>
                    <div style="background:#f1f5f9;padding:10px;border-radius:8px;font-family:monospace;margin-bottom:20px;font-size:12px;color:#334155">
                        Ref: ${bookRes.booking_id}
                    </div>
                    <p style="font-size:12px;color:#94a3b8;margin:0">A confirmation has been sent to your email.</p>
                </div>
             `;

            this.messages.push({ sender: 'bot', message: `Booking confirmed: ${bookRes.booking_id}` });
            this.sendToConversation(`**Booking Confirmed**\nService: ${this.bookingDraft.service_name}\nTime: ${new Date(this.bookingDraft.start_time).toLocaleString()}\nReference: ${bookRes.booking_id}`, {}, true);

            this.bookingDraft = {};
            this.pendingOtpContext = null;
            this.clearDraft();

            setTimeout(() => {
                this.addBotMessage("Is there anything else I can help you with?");
            }, 2000);
        }

        async handleJobApplicationSubmitFromChat(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const name = form.querySelector('input[name="name"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim();
            const phone = form.querySelector('input[name="phone"]').value.trim();
            const jobPosition = form.querySelector('input[name="job_position"]').value.trim();
            const resumeFile = form.querySelector('input[name="resume"]').files[0];
            const coverLetter = form.querySelector('textarea[name="cover_letter"]') ? form.querySelector('textarea[name="cover_letter"]').value.trim() : '';
            const jobId = form.querySelector('input[name="job_id"]') ? form.querySelector('input[name="job_id"]').value : null;

            // Validate form
            if (!name || !email || !jobPosition || !resumeFile) {
                alert('Please fill in all required fields including resume');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Validate phone number
            // Validate phone number (Optional)
            // Check if visible input exists and looks empty
            const phoneInput = form.querySelector('input[name="phone_number"]');
            const isVisibleInputEmpty = phoneInput && !phoneInput.value.trim();

            if (!isVisibleInputEmpty && phone) {
                const phoneDigits = phone.replace(/\D/g, '');
                // Allow empty if visible input was empty, but if not, check digits
                if (phoneDigits.length > 0) {
                    const phoneRegex = /^[\+]?[\d\s\-\(\)\.]+$/;
                    const isRepeating = /^(\d)\1+$/.test(phone.replace(/[\s\-\+\(\)]/g, ''));
                    if (!phoneRegex.test(phone) || phoneDigits.length < 8 || isRepeating) {
                        alert('Please enter a valid phone number');
                        return;
                    }
                }
            }

            // Validate file type
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(resumeFile.type)) {
                alert('Please upload a valid resume file (PDF, DOC, or DOCX)');
                return;
            }

            // Validate file size (max 5MB)
            const maxSize = 5 * 1024 * 1024; // 5MB in bytes
            if (resumeFile.size > maxSize) {
                alert('File size exceeds 5MB limit. Please upload a smaller file.');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = this.t('formSubmittingApplication');
            btn.setAttribute('data-i18n', 'formSubmittingApplication');
            btn.disabled = true;

            // Ensure session ID exists
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
            }

            try {
                // Step 1: Upload resume via session-upload endpoint
                // Include form fields for widget mode (bypasses session lookup requirement)
                const formData = new FormData();
                formData.append('file', resumeFile);
                formData.append('session_id', this.conversationId);
                formData.append('name', name);
                formData.append('email', email);
                formData.append('phone', phone);
                formData.append('job_position', jobPosition);

                const uploadUrl = `${this.config.apiEndpoint.baseUrl}/jobs/session-upload`;
                console.log('Uploading resume to:', uploadUrl);

                const uploadResponse = await fetch(uploadUrl, {
                    method: 'POST',
                    body: formData
                });

                let resumeLink = null;
                let applicantId = null;

                if (uploadResponse.ok) {
                    const uploadData = await uploadResponse.json();
                    resumeLink = uploadData.resume_link || uploadData.file_url;
                    applicantId = uploadData.applicant_id;
                    console.log('Resume uploaded, applicant_id:', applicantId, 'resume_link:', resumeLink);
                } else {
                    const errorData = await uploadResponse.json().catch(() => ({}));
                    console.error('Resume upload failed:', errorData);
                    throw new Error(errorData.detail || errorData.error || 'Failed to upload resume');
                }

                // Step 2: Send structured application data to /conversation for context persistence
                const structuredMessage = `[JOB_APPLICATION_SUBMISSION]
name: ${name}
email: ${email}
phone: ${phone}
job_position: ${jobPosition}
job_id: ${jobId || 'None'}
resume_link: ${resumeLink || 'uploaded'}
cover_letter: ${coverLetter || 'None'}
applicant_id: ${applicantId || 'pending'}`;

                console.log('Sending job application to /conversation:', structuredMessage);
                const response = await this.sendToConversation(structuredMessage);

                // Disable the form
                form.style.opacity = '0.6';
                form.style.pointerEvents = 'none';
                btn.textContent = this.t('formApplicationSubmitted');
                btn.setAttribute('data-i18n', 'formApplicationSubmitted');
                btn.style.background = '#10b981';

                // Show success message from backend or fallback
                if (response?.response) {
                    this.addBotMessage(response.response);
                } else {
                    this.addBotMessage(`✅ Thank you ${name}! Your job application for ${jobPosition} has been submitted successfully. ${applicantId ? `Your Application ID is ${applicantId}. ` : ''}We'll review your application and contact you at ${email}.`);
                }
            } catch (error) {
                console.error('Error submitting job application:', error);
                alert(`Failed to submit application: ${error.message || 'Please try again later'}`);
                btn.textContent = this.t('formSubmitApplicationButton');
                btn.setAttribute('data-i18n', 'formSubmitApplicationButton');
                btn.disabled = false;
            }
        }

        async handleBookMeetingSubmit(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const name = form.querySelector('input[name="name"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim();
            const phone = form.querySelector('input[name="phone"]').value.trim();
            const date = form.querySelector('input[name="appointment_date"]').value;
            const time = form.querySelector('input[name="appointment_time"]').value;
            const message = form.querySelector('textarea[name="message"]') ? form.querySelector('textarea[name="message"]').value.trim() : '';

            // Validate form
            if (!name || !email || !date || !time) {
                alert('Please fill in all required fields (Name, Email, Date, Time)');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Scheduling...';
            btn.disabled = true;

            // Ensure session ID exists
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
            }

            try {
                this.pendingVoiceBookingPrefill = {
                    name,
                    email,
                    phone,
                    service: 'General Consultation',
                    preferred_time: `${date}T${time}:00`,
                    notes: message
                };
                localStorage.setItem('glamour_booking_draft', JSON.stringify({
                    name,
                    email,
                    phone_number: phone,
                    notes: message,
                    service_type: 'General Consultation',
                    appointment_date: date,
                    appointment_time: `${date}T${time}:00`,
                    _conversationId: this.conversationId,
                    _timestamp: Date.now()
                }));

                this.closeBookMeetingModal();
                form.reset();
                this.validateBookMeetingForm();
                await this.sendToConversation(
                    `Booking request submitted by ${name}. Move this session into the verified booking flow.`,
                    { booking_flow: true, service: 'General Consultation', slot: `${date}T${time}:00` },
                    true
                );
                this.addBotMessage(`✅ Thanks ${name}. I’ve moved this into our verified booking flow. Please confirm the OTP to finalize your appointment.`);
                await this.showBookMeetingFormInChat('General Consultation');
            } catch (error) {
                console.error('Error submitting meeting request:', error);
                alert(`Failed to submit meeting request: ${error.message || 'Please try again later'}`);
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        async handlePayslipRequest(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const month = form.querySelector('select[name="month"]').value;
            const year = form.querySelector('select[name="year"]').value;

            // Get month name for display
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];
            const monthName = monthNames[parseInt(month) - 1];

            // Get user details
            const userDetailsStr = localStorage.getItem('mobilolite_user_details');
            let user = {};
            try {
                user = JSON.parse(userDetailsStr || '{}');
            } catch (e) {
                console.error('Error parsing user details', e);
            }

            const name = user.full_name || user.name || localStorage.getItem('full_name') || 'Employee';
            const email = user.email || localStorage.getItem('email') || '';
            const empId = user.emp_id || user.employeeCode || localStorage.getItem('employeeCode') || '';

            if (!email) {
                this.closePayslipModal();
                this.addBotMessage('❌ Error: Email is required. Please login again.');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Submitting...';
            btn.disabled = true;

            // Create a helpdesk ticket for payslip request
            const payload = {
                name: name,
                email: email,
                issue_type: 'Payslip Request',
                issue: `Payslip Request for ${monthName} ${year}`,
                severity: 'Low',
                message: `Employee ${name} (${empId}) has requested their payslip for ${monthName} ${year}.\n\nPlease generate and send the payslip to the employee.`
            };

            console.log('Payslip Request Payload:', JSON.stringify(payload, null, 2));

            try {
                const token = localStorage.getItem('mobilolite_auth_token');
                const response = await fetch('/api/v1/helpdesk/employee/tickets', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const data = await response.json();
                    this.closePayslipModal();
                    this.addBotMessage(`✅ Payslip request submitted successfully!\n\nPeriod: ${monthName} ${year}\nTicket ID: ${data.ticket_id}\n\nYour payslip will be generated and sent to you shortly. You can track the status in the helpdesk portal.`);

                    // Reset form
                    form.reset();
                } else {
                    const errorData = await response.json();
                    console.error('Payslip request failed:', errorData);

                    let errorMessage = 'Failed to submit payslip request';
                    if (errorData.detail) {
                        errorMessage = errorData.detail;
                    } else if (errorData.message) {
                        errorMessage = errorData.message;
                    }

                    alert(errorMessage);
                }
            } catch (error) {
                console.error('Payslip request error:', error);
                alert('An error occurred while submitting your payslip request. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        toggleMinimize() {
            this.isMinimized = !this.isMinimized;
            this.container.classList.toggle('minimized');

            // Set or remove click handler based on minimized state
            if (this.isMinimized) {
                this.container.onclick = () => this.toggleMinimize();
            } else {
                this.container.onclick = null;

                // Reset inactivity timer when widget is opened
                this.resetInactivityTimer();

                // Auto-focus input
                setTimeout(() => {
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        input.focus();
                    }
                    this.scrollToBottom();
                }, 300);

                // Hide the welcome bubble when opening chatbot
                this.hideWelcomeBubble();

                // Add welcome message when opening for the first time
                if (this.messages.length === 0) {
                    this.addBotMessage(this.t('welcomeMessage'), [], null, false, null, 'welcomeMessage').then(() => {
                        this.addSuggestionChips([
                            { labelKey: 'bookAppointment', label: 'Book Appointment', text: 'Book Appointment', icon: '📅' },
                            { labelKey: 'myBookings', label: 'My Bookings', text: 'My Bookings', icon: '🗓️' },
                            { labelKey: 'servicesPricing', label: 'Services & Pricing', text: 'Services & Pricing', icon: '💎' },
                            { labelKey: 'findStylist', label: 'Our Stylists', text: 'Our Stylists', icon: '✂️' },
                            { labelKey: 'offersPackages', label: 'Offers & Packages', text: 'Offers & Packages', icon: '🎁' },
                            { labelKey: 'memberships', label: 'Memberships', text: 'Memberships', icon: '🏆' },
                            { labelKey: 'bridalSpecial', label: 'Bridal Services', text: 'Bridal Services', icon: '👰' }
                        ]);
                    });
                }
            }

            // Reset fullscreen when minimizing
            if (this.isMinimized && this.isFullscreen) {
                this.toggleFullscreen();
            }
        }

        toggleFullscreen() {
            this.isFullscreen = !this.isFullscreen;
            this.container.classList.toggle('fullscreen');
        }

        startChat() {
            this.hasStarted = true;
            this.container.classList.remove('not-started');

            // Ensure session ID is initialized
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
            }

            if (this.messages.length === 0) {
                this.addBotMessage(this.t('welcomeMessage'), [], null, false, null, 'welcomeMessage');
            }
        }

        handleHeaderClick(event) {
            if (!this.isMinimized) {
                event.stopPropagation();
            }
        }

        handleClose() {
            this.toggleMinimize();
            this.resetSession();
        }

        handleStartNewChat() {
            if (this.checkInteractionBlock()) return;
            // 1. Clear messages
            this.messages = [];

            // 2. Generate Consolidated Session ID
            this.conversationId = this.generateSessionId();
            // Also store it in session storage to ensure consistency
            sessionStorage.setItem('_session_id', this.conversationId);

            console.log('Starting new chat with unified ID:', this.conversationId);

            // 3. Save state (empty messages, new ID)
            this.saveState();

            // 4. Update UI
            this.renderMessages(); // Will clear the area
            this.toggleDropdown(); // Close menu

            // 5. Add welcome message and chips
                this.addBotMessage(this.t('welcomeMessage'), [], null, false, null, 'welcomeMessage').then(() => {
                    this.addSuggestionChips([
                        { labelKey: 'bookAppointment', label: 'Book Appointment', icon: '📅' },
                        { labelKey: 'myBookings', label: 'My Bookings', icon: '🗓️' },
                        { labelKey: 'servicesPricing', label: 'Our Services', icon: '💎' },
                        { labelKey: 'findStylist', label: 'Our Stylists', icon: '✂️' },
                        { labelKey: 'offersPackages', label: 'Offers & Packages', icon: '🎁' }
                ]);
            });
        }

        resetSession() {
            this.conversationId = this.generateSessionId();
            this.messages = [];
            this.renderMessages(); // Clear messages from DOM

            // Re-render to show Get Started screen again if needed, 
            // though toggleMinimize will hide it. 
            // When opening again, it should show Get Started.
            this.render();
        }

        generateSessionId() {
            return 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }

        /**
         * Get tenant ID based on authentication status and user type.
         * @returns {string} The tenant ID for API calls
         */
        getTenantId() {
            // Priority: config.tenantId -> config.tenant_id -> 'hair_salon' (default for this deployment)
            return this.config?.tenantId || this.config?.tenant_id || 'hair_salon';
        }

        /**
         * Send a message to the /conversation endpoint.
         * This is a reusable helper for form integrations.
         * @param {string} message - The message to send
         * @param {Object} extraMetadata - Optional extra metadata to include
         * @returns {Promise<Object>} The API response
         */
        async sendToConversation(message, extraMetadata = {}, logOnly = false) {
            // Ensure session ID exists
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
                console.log('Generated new session ID:', this.conversationId);
            }

            const payload = {
                message: message,
                session_id: this.conversationId,
                log_only: logOnly,
                metadata: {
                    channel: "web",
                    user_id: "guest",
                    tenant_id: this.getTenantId(),
                    locale: this.currentLanguage || "en",
                    extra: extraMetadata
                }
            };

            console.log('sendToConversation payload:', payload);

            const response = await this.postChatMessage(payload);

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }

            const data = await response.json();
            console.log('sendToConversation response:', data);

            // Update session ID if provided
            if (data.session_id) {
                this.conversationId = data.session_id;
            }

            return data;
        }

        async executeOrchestratedUiIntent(message, extraMetadata = {}, options = {}) {
            const {
                showTyping = true,
                addBotResponse = true,
                fallbackUiAction = null,
                fallbackLeadType = 'contact_us',
                fallbackJobId = null,
                fallbackJobTitle = null,
                fallbackService = null,
                onResolved = null,
            } = options;

            if (showTyping) {
                this.showTyping();
            }

            try {
                const response = await this.sendToConversation(message, extraMetadata, false);
                if (showTyping) {
                    this.hideTyping();
                }

                const botText = response?.response || response?.answer || '';
                if (addBotResponse && botText) {
                    await this.addBotMessage(botText);
                }

                if (typeof onResolved === 'function') {
                    const handled = await onResolved(response);
                    if (handled) {
                        return response;
                    }
                }

                const uiAction = response?.ui_action || fallbackUiAction;
                if (uiAction === 'OPEN_BOOKING_FORM') {
                    setTimeout(() => this.showBookMeetingFormInChat(response?.session_state?.service || extraMetadata.service || fallbackService || null), 250);
                } else if (uiAction === 'OPEN_LEAD_FORM' || uiAction === 'OPEN_CONTACT_FORM') {
                    setTimeout(() => this.showLeadFormInChat(response?.lead_type || response?.session_state?.lead_type || extraMetadata.lead_type || fallbackLeadType), 250);
                } else if (uiAction === 'OPEN_JOB_FORM') {
                    setTimeout(() => this.showJobApplicationFormInChat(response?.job_id || response?.session_state?.job_id || extraMetadata.job_id || fallbackJobId, response?.job_title || extraMetadata.job_title || fallbackJobTitle), 250);
                }

                return response;
            } catch (error) {
                if (showTyping) {
                    this.hideTyping();
                }
                console.error('executeOrchestratedUiIntent failed:', error);

                if (fallbackUiAction === 'OPEN_BOOKING_FORM') {
                    setTimeout(() => this.showBookMeetingFormInChat(extraMetadata.service || fallbackService || null), 250);
                } else if (fallbackUiAction === 'OPEN_LEAD_FORM' || fallbackUiAction === 'OPEN_CONTACT_FORM') {
                    setTimeout(() => this.showLeadFormInChat(extraMetadata.lead_type || fallbackLeadType), 250);
                } else if (fallbackUiAction === 'OPEN_JOB_FORM') {
                    setTimeout(() => this.showJobApplicationFormInChat(extraMetadata.job_id || fallbackJobId, extraMetadata.job_title || fallbackJobTitle), 250);
                }

                return null;
            }
        }

        parseMarkdown(text) {
            if (!text) return '';

            // Escape HTML first to prevent XSS
            let html = text
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");

            // Split into lines for processing
            const lines = html.split('\n');
            const processedLines = [];
            let inCodeBlock = false;
            let codeBlockContent = [];
            let inList = false;
            let listItems = [];
            let listType = null; // 'ul' or 'ol'

            for (let i = 0; i < lines.length; i++) {
                let line = lines[i];

                // Code blocks: ```
                if (line.trim().startsWith('```')) {
                    if (inCodeBlock) {
                        // End code block
                        processedLines.push(`<pre><code>${codeBlockContent.join('\n')}</code></pre>`);
                        codeBlockContent = [];
                        inCodeBlock = false;
                    } else {
                        // Start code block
                        inCodeBlock = true;
                    }
                    continue;
                }

                if (inCodeBlock) {
                    codeBlockContent.push(line);
                    continue;
                }

                // Close list if we're in one and encounter a non-list line
                if (inList && !line.trim().match(/^[-*+]\s/) && !line.trim().match(/^\d+\.\s/)) {
                    processedLines.push(`<${listType}>${listItems.join('')}</${listType}>`);
                    listItems = [];
                    inList = false;
                    listType = null;
                }

                // Headers: ## Header or ### Header
                if (line.trim().match(/^#{1,6}\s/)) {
                    const level = line.match(/^(#{1,6})/)[1].length;
                    const headerText = line.replace(/^#{1,6}\s+/, '');
                    processedLines.push(`<h${Math.min(level + 2, 6)} style="margin: 8px 0 4px 0; font-weight: 600; color: #1e293b;">${headerText}</h${Math.min(level + 2, 6)}>`);
                    continue;
                }

                // Unordered lists: - item or * item or + item
                if (line.trim().match(/^[-*+]\s/)) {
                    let itemText = line.replace(/^[-*+]\s+/, '');
                    // Clean up potential double bullets or nested markdown bullets
                    if (itemText.trim().startsWith('* ')) {
                        itemText = itemText.replace(/^\*\s+/, '');
                    }
                    if (!inList || listType !== 'ul') {
                        if (inList) {
                            processedLines.push(`<${listType}>${listItems.join('')}</${listType}>`);
                            listItems = [];
                        }
                        inList = true;
                        listType = 'ul';
                    }
                    listItems.push(`<li style="margin: 2px 0;">${itemText}</li>`);
                    continue;
                }

                // Ordered lists: 1. item
                if (line.trim().match(/^\d+\.\s/)) {
                    const itemText = line.replace(/^\d+\.\s+/, '');
                    if (!inList || listType !== 'ol') {
                        if (inList) {
                            processedLines.push(`<${listType}>${listItems.join('')}</${listType}>`);
                            listItems = [];
                        }
                        inList = true;
                        listType = 'ol';
                    }
                    listItems.push(`<li style="margin: 2px 0;">${itemText}</li>`);
                    continue;
                }

                // Blockquotes: > text
                if (line.trim().startsWith('&gt;')) {
                    const quoteText = line.replace(/^&gt;\s*/, '');
                    processedLines.push(`<blockquote style="border-left: 3px solid #cbd5e1; padding-left: 12px; margin: 8px 0; color: #64748b; font-style: italic;">${quoteText}</blockquote>`);
                    continue;
                }

                // Horizontal rule: --- or ***
                if (line.trim().match(/^(-{3,}|\*{3,})$/)) {
                    processedLines.push('<hr style="border: none; border-top: 1px solid #e2e8f0; margin: 12px 0;">');
                    continue;
                }

                // Regular line
                processedLines.push(line);
            }

            // Close any open list at the end
            if (inList) {
                processedLines.push(`<${listType}>${listItems.join('')}</${listType}>`);
            }

            // Join lines back, avoiding extra <br> for block elements
            const blockTags = ['<ul', '<ol', '<h1', '<h2', '<h3', '<h4', '<h5', '<h6', '<blockquote', '<hr', '<pre', '<div', '<p'];
            const isBlock = (line) => line && blockTags.some(tag => line.trim().startsWith(tag));

            html = '';
            for (let i = 0; i < processedLines.length; i++) {
                const line = processedLines[i];
                html += line;

                if (i < processedLines.length - 1) {
                    const nextLine = processedLines[i + 1];
                    // Only add <br> if neither current line nor next line is a block element
                    if (!isBlock(line) && !isBlock(nextLine)) {
                        html += '<br>';
                    }
                }
            }

            // Inline code: `code`
            html = html.replace(/`([^`]+)`/g, '<code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 0.9em;">$1</code>');

            // Bold: **text**
            html = html.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');

            // Italics: *text* or _text_ (but not in middle of words)
            html = html.replace(/\*([^\s*][^*]*?)\*/g, '<i>$1</i>');
            html = html.replace(/_([^\s_][^_]*?)_/g, '<i>$1</i>');

            // Links: [text](url)
            html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">$1</a>');

            return html;
        }

        close() {
            this.container.style.display = 'none';
        }

        renderMessages() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            chatArea.innerHTML = '';
            this.messages.forEach(msg => {
                this.appendMessageToDOM(msg, false);
            });
        }

        appendMessageToDOM(msg, animate = false) {
            return new Promise((resolve, reject) => {
                const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
                if (!chatArea) {
                    reject(new Error('Chat area not found'));
                    return;
                }

                // Handle form messages
                if (msg.isForm && msg.sender === 'bot') {
                    this.showBookMeetingFormInChat();
                    resolve();
                    return;
                }

                const messageEl = document.createElement('div');
                messageEl.className = `mobilolite-new-message ${msg.sender === 'user' ? 'user' : ''}`;

                // Create the structure first - remove time from here
                messageEl.innerHTML = `
                    <div class="mobilolite-new-message-avatar">
                        ${msg.sender === 'user' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px; color: white;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>' : '<img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">'}
                    </div>
                    <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble" ${msg.translationKey ? `data-i18n-message="${msg.translationKey}"` : ''}></div>
                </div>
                `;

                const bubble = messageEl.querySelector('.mobilolite-new-message-bubble');
                const messageContent = messageEl.querySelector('.mobilolite-new-message-content');

                // Hide the message bubble if hideMessage flag is set (for job cards)
                if (msg.hideMessage) {
                    bubble.style.display = 'none';
                }

                chatArea.appendChild(messageEl);

                // Meta HTML (Time only)
                const metaHtml = `
                    <span class="mobilolite-new-message-meta">
                        <span class="mobilolite-new-message-time">
                            ${new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </span>
                `;

                const appendMeta = () => {
                    bubble.insertAdjacentHTML('beforeend', metaHtml);
                };

                // Function to add feedback buttons
                const addFeedbackButtons = () => {
                    if (msg.sender === 'bot' && !msg.hideMessage && !messageContent.querySelector('.mobilolite-feedback-actions')) {
                        const feedbackActions = document.createElement('div');
                        feedbackActions.className = 'mobilolite-feedback-actions';

                        // Thumbs Up
                        const likeBtn = document.createElement('button');
                        likeBtn.className = 'mobilolite-feedback-btn like';
                        likeBtn.title = 'Helpful';
                        likeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>';
                        likeBtn.onclick = () => this.handleFeedback('like', msg.timestamp, likeBtn);

                        // Thumbs Down
                        const dislikeBtn = document.createElement('button');
                        dislikeBtn.className = 'mobilolite-feedback-btn dislike';
                        dislikeBtn.title = 'Not Helpful';
                        dislikeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path></svg>';
                        dislikeBtn.onclick = () => this.handleFeedback('dislike', msg.timestamp, dislikeBtn);

                        // Copy
                        const copyBtn = document.createElement('button');
                        copyBtn.className = 'mobilolite-feedback-btn copy';
                        copyBtn.title = 'Copy';
                        copyBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
                        copyBtn.onclick = () => this.handleCopy(msg.message, copyBtn);

                        // Speaker (TTS)
                        const speakerBtn = document.createElement('button');
                        speakerBtn.className = 'mobilolite-feedback-btn speaker';
                        speakerBtn.title = 'Read Aloud';
                        speakerBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
                        speakerBtn.onclick = () => this.handleTTS(msg.message, speakerBtn);

                        feedbackActions.appendChild(likeBtn);
                        feedbackActions.appendChild(dislikeBtn);
                        feedbackActions.appendChild(copyBtn);
                        feedbackActions.appendChild(speakerBtn);

                        messageContent.appendChild(feedbackActions);
                        chatArea.scrollTop = chatArea.scrollHeight;
                    }
                };

                // Function to add options after message is rendered
                const addOptions = () => {
                    // First check if we have carouselHtml from job cards
                    if (msg.carouselHtml) {
                        const carouselContainer = document.createElement('div');
                        carouselContainer.className = 'job-carousel-container';
                        carouselContainer.innerHTML = msg.carouselHtml;
                        // Append carousel after the message bubble
                        messageContent.appendChild(carouselContainer);
                        chatArea.scrollTop = chatArea.scrollHeight;
                        addFeedbackButtons();
                        return; // Don't add regular options if we have carousel
                    }

                    // Check if options are job listings (have job_id AND are actual job cards, not CTA buttons)
                    // Job listings have: job_id, title, location, description, etc.
                    // CTA buttons with job_id have: type: "cta", job_id (for reference), action like "APPLY_FOR_JOB:..."
                    const isJobListing = msg.options &&
                        msg.options.length > 0 &&
                        msg.options[0] &&
                        msg.options[0].job_id &&
                        msg.options[0].title &&
                        msg.options[0].type !== 'cta';

                    if (isJobListing) {
                        const carouselHtml = window.mobiloliteWidgetNew.renderJobCarousel(msg.options);
                        const carouselContainer = document.createElement('div');
                        carouselContainer.className = 'job-carousel-container';
                        carouselContainer.innerHTML = carouselHtml;
                        // Append carousel after the message bubble
                        messageContent.appendChild(carouselContainer);
                        chatArea.scrollTop = chatArea.scrollHeight;
                        addFeedbackButtons();
                        return; // Don't add regular options if we have job cards
                    }

                    // Regular options (simple buttons)
                    if (msg.options && msg.options.length > 0) {
                        const optionsContainer = document.createElement('div');
                        optionsContainer.className = 'mobilolite-new-options';

                        msg.options.forEach(option => {
                            const optionBtn = document.createElement('button');
                            optionBtn.className = 'mobilolite-new-option-btn';

                            // Translation Logic
                            let displayLabel = typeof option === 'string' ? option : (option.label || option.title || 'Option');
                            const lang = this.currentLanguage || 'en';

                            // Icon logic
                            const getIcon = (txt, act) => {
                                const lower = (txt || '').toLowerCase();
                                const actStr = (act || '');

                                if (lower.includes('book') || lower.includes('meeting') || actStr === 'START_LEAD_FORM') {
                                    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>';
                                }
                                if (lower.includes('service') || actStr === 'SHOW_SERVICES') {
                                    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>';
                                }
                                if (lower.includes('job') || lower.includes('career') || actStr.startsWith('APPLY_FOR_JOB')) {
                                    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>';
                                }
                                if (lower.includes('human') || lower.includes('contact') || actStr === 'HANDOFF_TO_HUMAN') {
                                    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 18px; height: 18px;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>';
                                }
                                return '';
                            };

                            let iconHtml = '';

                            // STRICT UI POLICY: Force labels to be consistent and translated (Aggressive Normalization)
                            const normalizeOptionKey = (opt) => {
                                const lText = (typeof opt === 'string' ? opt : (opt.label || opt.title || '')).toLowerCase();
                                const act = (typeof opt === 'string' ? '' : (opt.action || '')).toUpperCase();

                                if (act === 'START_LEAD_FORM') return 'bookMeeting';
                                if (act === 'HANDOFF_TO_HUMAN') return 'talkToHuman';
                                if (act === 'SHOW_SERVICES') return 'ourServices';
                                if (act.startsWith('APPLY_FOR_JOB')) return 'careerOpportunities';

                                // Pattern matching for LLM generated text
                                if (lText.match(/\b(book|appointment|schedule|meet)\b/) && !lText.match(/support|help|talk|contact/)) return 'bookMeeting';
                                if (lText.match(/\b(human|agent)\b/) && !lText.match(/support|desk/)) return 'talkToHuman';
                                if (lText.match(/\b(service|price|cost|menu)\b/)) return 'ourServices';
                                if (lText.match(/\b(job|career|work|join|apply)\b/)) return 'careerOpportunities';
                                if (lText.match(/\b(contact|sale)\b/) && !lText.match(/desk|support/)) return 'contactSales';

                                return null;
                            };

                            const tKey = normalizeOptionKey(option);
                            if (tKey && TRANSLATIONS[lang] && TRANSLATIONS[lang][tKey]) {
                                displayLabel = TRANSLATIONS[lang][tKey];
                            } else if (typeof option !== 'string' && option.label && TRANSLATIONS[lang] && TRANSLATIONS[lang][option.label]) {
                                displayLabel = TRANSLATIONS[lang][option.label];
                            }

                            // Determine icon based on original or translated text/action
                            iconHtml = getIcon(typeof option === 'string' ? option : (option.label || option.title), typeof option === 'string' ? '' : option.action);

                            // --- 13. SPECIAL CTA CLICK HANDLERS ---
                            const handleSpecialCta = (opt) => {
                                const lText = (typeof opt === 'string' ? opt : (opt.label || opt.title || '')).toLowerCase();
                                const val = typeof opt === 'object' ? opt.value : '';

                                if (val === 'lead_form' || lText.includes('share details') || lText.includes('enquire now')) {
                                    this.executeOrchestratedUiIntent(
                                        'I want to share my details',
                                        { lead_flow: true, lead_type: 'contact_us' },
                                        { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                                    );
                                    return true;
                                }
                                if (val === 'book_appointment' || (lText.includes('book') && lText.includes('appointment'))) {
                                    this.openBookMeetingModal(false);
                                    return true;
                                }
                                if (val === 'ticket_form' || lText.includes('raise ticket')) {
                                    this.handleHelpdeskFlow();
                                    return true;
                                }
                                return false;
                            };

                            // Strip any emoji from the display label
                            displayLabel = displayLabel.replace(/^[\p{Emoji}\uFE0F\s]+/u, '');

                            optionBtn.innerHTML = (iconHtml ? iconHtml : '') + '<span>' + displayLabel + '</span>';
                            // Store original option value for backend communication
                            const originalValue = typeof option === 'string' ? option : (option.value || option.label || option.title);
                            const optionAction = typeof option === 'string' ? '' : (option.action || '');
                            optionBtn.setAttribute('data-key', originalValue);
                            if (optionAction) optionBtn.setAttribute('data-action', optionAction);

                            optionBtn.onclick = () => {
                                // Remove all option containers from the chat
                                const allOptions = this.container.querySelectorAll('.mobilolite-new-options');
                                allOptions.forEach(opt => opt.remove());

                                // 1. Check for APPLY_FOR_JOB action
                                if (option.action && option.action.startsWith('APPLY_FOR_JOB:')) {
                                    const jobId = option.job_id || option.action.split(':')[1];
                                    const jobTitle = option.job_title || option.action.split(':').slice(2).join(':');
                                    this.openJobApplicationForm(jobId, jobTitle);
                                    return;
                                }

                                // 2. Check for Special CTAs to handle immediately
                                if (handleSpecialCta(option)) return;

                                // 3. Fallback to standard message flow — send original value, NOT translated display
                                const input = this.container.querySelector('.mobilolite-new-input');
                                if (input) {
                                    input.value = originalValue;
                                    this.sendMessage();
                                }
                            };
                            optionsContainer.appendChild(optionBtn);
                        });

                        // Append options to message content (below the bubble)
                        messageContent.appendChild(optionsContainer);

                        // Style the bubble to have a light blue background when it has options
                        const bubble = messageContent.querySelector('.mobilolite-new-message-bubble');
                        if (bubble) {
                            bubble.style.background = 'linear-gradient(135deg, #fdf8ec 0%, #fcf2e0 100%)';
                            bubble.style.border = '1px solid #f9e6c5';
                            bubble.style.boxShadow = '0 2px 8px rgba(0, 82, 204, 0.1)';
                        }

                        chatArea.scrollTop = chatArea.scrollHeight;
                    }

                    addFeedbackButtons();
                };




                // Helper to inject cards into Technology Services grid
                // Helper to inject cards into Technology Services grid
                const injectAdditionalCards = (html) => {
                    // Check for Technology Services (case insensitive)
                    // if (!html || !html.toLowerCase().includes('technology services')) return html;

                    // console.log('Found Technology Services grid, prepending Connect section...');

                    // Card injection disabled by user request
                    return html;
                };

                if (animate && msg.sender === 'bot') {
                    // First, render the markdown to get the final HTML
                    let renderedHtml = this.parseMarkdown(msg.message) + (msg.rawHtmlSuffix || '');
                    renderedHtml = injectAdditionalCards(renderedHtml);

                    // Create a temporary container to extract text content
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = renderedHtml;

                    // Set the full HTML immediately (hidden)
                    bubble.innerHTML = renderedHtml;
                    bubble.style.opacity = '0';

                    // Hide all list items initially to prevent bullets from showing
                    const allListItems = bubble.querySelectorAll('li');
                    allListItems.forEach(li => {
                        li.style.listStyleType = 'none';
                        li.setAttribute('data-animating', 'true');
                    });

                    // Get all text nodes for animation
                    const textNodes = [];
                    const getTextNodes = (node) => {
                        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                            textNodes.push(node);
                        } else {
                            node.childNodes.forEach(child => getTextNodes(child));
                        }
                    };
                    getTextNodes(bubble);

                    // Store original text content
                    const originalTexts = textNodes.map(node => node.textContent);

                    // Clear all text nodes
                    textNodes.forEach(node => node.textContent = '');

                    // Show the bubble
                    bubble.style.opacity = '1';

                    // Animate text character by character
                    let nodeIndex = 0;
                    let charIndex = 0;
                    const speed = 5; // ms per character (faster animation)

                    const typeWriter = () => {
                        if (nodeIndex < textNodes.length) {
                            const currentNode = textNodes[nodeIndex];
                            const originalText = originalTexts[nodeIndex];

                            if (charIndex < originalText.length) {
                                currentNode.textContent += originalText.charAt(charIndex);

                                // Show list marker when first character is added to a list item
                                if (charIndex === 0) {
                                    let parentLi = currentNode.parentElement;
                                    while (parentLi && parentLi.tagName !== 'LI') {
                                        parentLi = parentLi.parentElement;
                                    }
                                    if (parentLi && parentLi.getAttribute('data-animating') === 'true') {
                                        parentLi.style.listStyleType = '';
                                        parentLi.removeAttribute('data-animating');
                                    }
                                }

                                charIndex++;
                                chatArea.scrollTop = chatArea.scrollHeight;
                                setTimeout(typeWriter, speed);
                            } else {
                                // Move to next text node
                                nodeIndex++;
                                charIndex = 0;
                                setTimeout(typeWriter, speed);
                            }
                        } else {
                            // Animation complete - ensure all list items are visible
                            allListItems.forEach(li => {
                                li.style.listStyleType = '';
                                li.removeAttribute('data-animating');
                            });
                            appendMeta(); // Append time and checks
                            addOptions();
                            resolve();
                        }
                    };

                    typeWriter();
                } else {

                    let finalHtml = msg.isHtml ? msg.message : this.parseMarkdown(msg.message);
                    if (msg.rawHtmlSuffix) {
                        finalHtml += msg.rawHtmlSuffix;
                    }
                    finalHtml = injectAdditionalCards(finalHtml);
                    bubble.innerHTML = finalHtml;
                    appendMeta(); // Append time and checks
                    chatArea.scrollTop = chatArea.scrollHeight;
                    // Add options immediately for non-animated messages
                    addOptions();
                    resolve();
                }
            });
        }

        addBotMessage(message, options = null, questionType = null, isHtml = false, rawHtmlSuffix = null, translationKey = null) {
            // --- CTA Enforcement (Ported from Chatbot.tsx) ---
            // If no options provided, try to determine relevant CTAs/Chips
            let botOptions = options;
            if (!botOptions && message && !questionType) {
                botOptions = this.determineCTAs(message);
            }

            const msg = {
                sender: 'bot',
                message: message,
                timestamp: new Date().toISOString(),
                options: botOptions, // Use enforced options
                questionType: questionType,
                isHtml: isHtml,
                rawHtmlSuffix: rawHtmlSuffix,
                translationKey: translationKey
            };
            this.messages.push(msg);
            this.saveState(); // Save state after adding bot message

            // Check if question_type is 'file' to show upload prompt
            if (questionType === 'file') {
                console.log('📎 File upload requested (question_type: file) - showing upload prompt');
                this.setUploadButtonEnabled(true);
                // Show the interactive upload prompt after a short delay
                setTimeout(() => {
                    this.showUploadPrompt();
                }, 500);
            }

            // Check if options contain job_cards for carousel rendering
            const isJobListing = botOptions &&
                Array.isArray(botOptions) &&
                botOptions.length > 0 &&
                botOptions[0].job_id &&
                botOptions[0].title &&
                botOptions[0].type !== 'cta';

            if (isJobListing) {
                const carouselHtml = this.renderJobCarousel(botOptions);
                msg.carouselHtml = carouselHtml;
            }

            const shouldSpeak = this.ttsEnabled || this.pendingResponseIsVoice;

            if (shouldSpeak && message) {
                setTimeout(() => {
                    this.handleTTS(message, null, true);
                }, 500);
            }
            // Disable animation if TTS is enabled (prevent "typing" while speaking)
            const shouldAnimate = !isHtml && !shouldSpeak;

            // Reset voice flag if it was used for this message
            if (this.pendingResponseIsVoice && message) {
                this.pendingResponseIsVoice = false;
            }

            const resolvePromise = this.appendMessageToDOM(msg, shouldAnimate);

            // --- Fast-Path Category Injection ---
            // If the bot response mentions services/pricing/offers, auto-inject relevant chips
            if (message && !options && !isHtml && !questionType) {
                const lowerMessage = message.toLowerCase();
                const fastPathChips = [];

                // Check for service-related content
                if (lowerMessage.includes('services') || lowerMessage.includes('pricing') || lowerMessage.includes('menu')) {
                    fastPathChips.push({ label: '💇 Hair', text: 'Show me hair services' });
                    fastPathChips.push({ label: '✨ Skin', text: 'Show me skin services' });
                    fastPathChips.push({ label: '💅 Nails', text: 'Show me nail services' });
                }
                // Check for offer-related content
                else if (lowerMessage.includes('offer') || lowerMessage.includes('discount') || lowerMessage.includes('deal')) {
                    fastPathChips.push({ label: '🏷️ Current Offers', text: 'Show me current offers' });
                    fastPathChips.push({ label: '🎟️ Memberships', text: 'Tell me about memberships' });
                }
                // Check for stylist-related content
                else if (lowerMessage.includes('stylist') || lowerMessage.includes('expert') || lowerMessage.includes('specialist')) {
                    fastPathChips.push({ label: '👤 Our Stylists', text: 'Meet our stylists' });
                    fastPathChips.push({ label: '📅 Book Now', text: 'Book Appointment' });
                }
                // Check for booking-related content
                else if (lowerMessage.includes('book') || lowerMessage.includes('appointment') || lowerMessage.includes('schedule')) {
                    fastPathChips.push({ label: '📅 Book Now', text: 'Book Appointment' });
                }

                // Inject fast-path chips if any were identified
                if (fastPathChips.length > 0) {
                    setTimeout(() => {
                        this.injectFastPathChips(fastPathChips);
                    }, 800); // Delay for natural flow
                }
            }

            return resolvePromise;
        }

        // --- Fast-Path Chips Injection Helper ---
        injectFastPathChips(chips) {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Remove any existing fast-path chips
            const existing = chatArea.querySelector('.fast-path-chips');
            if (existing) existing.remove();

            const chipsContainer = document.createElement('div');
            chipsContainer.className = 'fast-path-chips';
            chipsContainer.style.cssText = `
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                padding: 10px 15px;
                animation: mobilolite-fade-in 0.3s ease-out;
            `;

            chips.forEach(chip => {
                const chipEl = document.createElement('button');
                chipEl.className = 'fast-path-chip';
                chipEl.textContent = chip.label;
                chipEl.style.cssText = `
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 20px;
                    padding: 8px 14px;
                    font-size: 12px;
                    color: #334155;
                    cursor: pointer;
                    transition: all 0.2s;
                    white-space: nowrap;
                `;
                chipEl.onmouseover = () => {
                    chipEl.style.background = '#e0f2fe';
                    chipEl.style.borderColor = '#7dd3fc';
                };
                chipEl.onmouseout = () => {
                    chipEl.style.background = '#f8fafc';
                    chipEl.style.borderColor = '#e2e8f0';
                };
                chipEl.onclick = () => {
                    chipsContainer.remove();
                    // Set input value and trigger sendMessage (the correct pattern)
                    const input = document.querySelector('.mobilolite-new-input');
                    if (input) {
                        input.value = chip.text;
                        window.mobiloliteWidgetNew.sendMessage();
                    }
                };
                chipsContainer.appendChild(chipEl);
            });

            chatArea.appendChild(chipsContainer);
            this.scrollToBottom();
        }

        addUserMessage(message) {
            // Reset inactivity timer when user sends a message
            this.resetInactivityTimer();
            const msg = {
                sender: 'user',
                message: message,
                timestamp: new Date().toISOString()
            };
            this.messages.push(msg);
            this.saveState(); // Save state after adding user message

            this.appendMessageToDOM(msg, false);
        }

        addSuggestionChips(chips) {
            // SUPPRESSING CHIPS: Skip if heavy flow (Helpdesk/Voice), Block or CAPTCHA is active
            if (this.myBookingsFlowActive || this.isTemporarilyBlocked || this.isCaptchaRequired || this.helpdeskOptions || (this.voiceState && this.voiceState.isConnected)) {
                console.log('Suppressing suggestion chips during active block/flow');
                return;
            }

            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) {
                console.log('❌ Chat area not found');
                return;
            }

            // 1. FIX DUPLICATION: Remove existing welcome chips if present
            const existingChips = chatArea.querySelector('#mobilolite-welcome-chips');
            if (existingChips) {
                existingChips.remove();
            }

            // Create main container for the Grid Layout
            const mainContainer = document.createElement('div');
            mainContainer.id = 'mobilolite-welcome-chips';
            mainContainer.style.cssText = `
                display: flex;
                flex-direction: column;
                gap: 16px;
                padding: 10px 5px;
                margin-top: 10px;
                animation: mobilolite-fade-in 0.3s ease-out;
            `;

            // === ULTRA-MINIMAL GRID: Primary 4 CTA buttons (2×2) ===
            const gridContainer = document.createElement('div');
            gridContainer.style.cssText = `
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 12px;
            `;

            const chipsData = chips || [];
            const stylistsLabel = this.hasStylists ? 'Meet Our Stylists' : 'Our Stylists';
            const primaryChips = [
                {
                    labelKey: 'bookAppointment',
                    label: this.t('bookAppointment'),
                    icon: '📅', text: 'Book Appointment',
                    color: '#d4af37'
                },
                {
                    labelKey: 'servicesPricing',
                    label: this.t('servicesPricing'),
                    icon: '💎', text: 'Services & Pricing',
                    color: '#d4af37'
                },
                {
                    labelKey: 'findStylist',
                    label: stylistsLabel,
                    icon: '✂️', text: stylistsLabel,
                    color: '#d4af37'
                },
                {
                    labelKey: 'myBookings',
                    label: 'My Bookings',
                    icon: '🗓️', text: 'My Bookings',
                    color: '#d4af37'
                },
            ];

            primaryChips.forEach(chip => {
                const btn = document.createElement('button');
                btn.className = 'mobilolite-minimal-btn';
                btn.style.borderColor = chip.color;
                btn.innerHTML = `
                    <div style="font-size: 18px; margin-right: 10px;">${chip.icon}</div>
                    <div style="font-size: 12px; font-weight: 600; color: #1f2937;">${chip.label || chip.text}</div>
                `;
                btn.onclick = () => this.handleChipClick(chip);
                gridContainer.appendChild(btn);
            });
            mainContainer.appendChild(gridContainer);

            // === Secondary CTA Menu ===
            const secondaryChips = [
                {
                    ...(chipsData.find(c => c.labelKey === 'offersPackages') || { labelKey: 'offersPackages', label: 'Offers & Packages' }),
                    icon: '🏷️', label: 'Offers & Packages'
                },
                {
                    ...(chipsData.find(c => c.labelKey === 'memberships') || { labelKey: 'memberships', label: 'Memberships' }),
                    icon: '🎟️', label: 'Memberships'
                },
                {
                    ...(chipsData.find(c => c.labelKey === 'bridalSpecial') || { labelKey: 'bridalSpecial', label: 'Bridal / Special Services' }),
                    icon: '💍', label: 'Bridal / Special Services'
                },
                {
                    icon: '💬', label: 'Customer Support'
                },
                {
                    icon: '📝', label: 'Feedback'
                },
                {
                    icon: '☎️', label: 'Talk to Front Desk'
                }
            ];

            const secondaryToggle = document.createElement('button');
            secondaryToggle.className = 'mobilolite-secondary-toggle';
            secondaryToggle.type = 'button';
            secondaryToggle.textContent = 'More options';
            secondaryToggle.setAttribute('aria-expanded', 'false');

            const secondaryMenu = document.createElement('div');
            secondaryMenu.className = 'mobilolite-secondary-menu';
            secondaryMenu.style.display = 'none';

            secondaryToggle.onclick = () => {
                const isOpen = secondaryMenu.classList.toggle('open');
                secondaryMenu.style.display = isOpen ? 'grid' : 'none';
                secondaryToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            };

            secondaryChips.forEach(chip => {
                const chipBtn = document.createElement('button');
                chipBtn.type = 'button';
                chipBtn.className = 'mobilolite-secondary-chip';
                chipBtn.innerHTML = `
                    <span style="font-size: 16px; margin-right: 8px;">${chip.icon}</span>
                    <span style="font-size: 13px; font-weight: 600;">${chip.label}</span>
                `;
                chipBtn.onclick = () => this.handleChipClick(chip);
                secondaryMenu.appendChild(chipBtn);
            });

            mainContainer.appendChild(secondaryToggle);
            mainContainer.appendChild(secondaryMenu);

            // === Append styling if not exists ===
            if (!document.getElementById('mobilolite-grid-styles')) {
                const style = document.createElement('style');
                style.id = 'mobilolite-grid-styles';
                style.textContent = `
                    .mobilolite-grid-card {
                        background: white;
                        border: 1px solid #f3f4f6;
                        border-radius: 12px;
                        padding: 16px;
                        text-align: center;
                        cursor: pointer;
                        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
                        width: 100%;
                    }
                    .mobilolite-grid-card:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 4px 12px rgba(219, 39, 119, 0.1);
                        border-color: #fbcfe8;
                    }
                    .mobilolite-grid-card-small {
                        background: white;
                        border: 1px solid #f3f4f6;
                        border-radius: 12px;
                        padding: 12px;
                        text-align: center;
                        cursor: pointer;
                        transition: all 0.2s;
                        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
                        width: 100%;
                    }
                    .mobilolite-grid-card-small:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 4px 6px rgba(0,0,0,0.05);
                        border-color: #fbcfe8;
                    }
                    /* NEW: Ultra Minimal Pill Styling */
                    .mobilolite-minimal-btn {
                        background: white;
                        border: 1px solid #e5e7eb;
                        border-radius: 8px;
                        padding: 12px 16px;
                        display: flex;
                        align-items: center;
                        justify-content: flex-start;
                        cursor: pointer;
                        transition: all 0.2s ease;
                        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
                        width: 100%;
                    }
                    .mobilolite-minimal-btn:hover {
                        transform: translateY(-1px);
                        box-shadow: 0 4px 8px rgba(0,0,0,0.08);
                        border-color: #fca5a5;
                        background: #fff1f2;
                    }
                    .mobilolite-row-btn {
                        flex: 1;
                        background: white;
                        border: 1px solid #e5e7eb;
                        border-radius: 8px;
                        padding: 10px;
                        font-size: 12px;
                        font-weight: 600;
                        color: #4a04;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s;
                    }
                    .mobilolite-row-btn:hover {
                        background: #fdf2f8;
                        border-color: #fbcfe8;
                        color: #be185d;
                    }
                    /* FIX: Constrain SVG/IMG icon sizes */
                    .mobilolite-grid-card svg, .mobilolite-grid-card img {
                        width: 24px;
                        height: 24px;
                        object-fit: contain;
                        margin: 0 auto;
                        display: block;
                    }
                    .mobilolite-grid-card-small svg, .mobilolite-grid-card-small img {
                        width: 20px;
                        height: 20px;
                        object-fit: contain;
                        margin: 0 auto;
                        display: block;
                    }
                    .mobilolite-row-btn svg, .mobilolite-row-btn img {
                        width: 14px;
                        height: 14px;
                        margin-right: 6px;
                    }
                    .mobilolite-secondary-toggle {
                        border: 1px solid #e5e7eb;
                        background: white;
                        border-radius: 10px;
                        padding: 10px 14px;
                        font-size: 13px;
                        font-weight: 600;
                        cursor: pointer;
                        width: 100%;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 6px;
                        transition: all 0.2s ease;
                    }
                    .mobilolite-secondary-toggle:hover {
                        border-color: #d97706;
                        box-shadow: 0 4px 12px rgba(217, 119, 6, 0.2);
                    }
                    .mobilolite-secondary-menu {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                        gap: 8px;
                        padding: 8px;
                        border-radius: 12px;
                        background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(251,146,60,0.08));
                        border: 1px solid #fde68a;
                        box-shadow: 0 10px 30px rgba(14, 186, 182, 0.12);
                    }
                    .mobilolite-secondary-chip {
                        border: 1px solid #e5e7eb;
                        background: white;
                        border-radius: 12px;
                        padding: 10px;
                        font-size: 13px;
                        font-weight: 600;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 6px;
                        cursor: pointer;
                        transition: all 0.2s ease;
                    }
                    .mobilolite-secondary-chip:hover {
                        border-color: #be185d;
                        transform: translateY(-2px);
                        box-shadow: 0 4px 12px rgba(190, 24, 93, 0.2);
                    }
                `;
                document.head.appendChild(style);
            }

            chatArea.appendChild(mainContainer);
            this.scrollToBottom();

            console.log('✅ Premium Grid Layout Chips added');
        }

        async notifyServiceSwitchIntent(targetLabel) {
            try {
                if (!this.conversationId) {
                    this.conversationId = this.generateSessionId();
                }

                const payload = {
                    query: `change service to ${targetLabel || 'services'}`,
                    session_id: this.conversationId,
                    num_results: 1,
                    similarity_threshold: 0.0,
                    user_type: this.config.userRole || localStorage.getItem('mobilolite_user_type') || 'guest'
                };

                const headers = {
                    'accept': 'application/json',
                    'Content-Type': 'application/json'
                };
                const authToken = localStorage.getItem('mobilolite_auth_token');
                if (authToken) {
                    headers['Authorization'] = `Bearer ${authToken}`;
                }

                await this.postChatMessage(payload, { headers });
            } catch (error) {
                console.warn('Service switch intent emit failed:', error);
            }
        }

        handleChipClick(data) {
            if (this.checkInteractionBlock()) return;
            // Handle both legacy (string) and new (object) inputs
            const text = (typeof data === 'string') ? data : (data.text || data.label);
            const actionType = (typeof data === 'object') ? data.action_type : null;

            // Remove all suggestion chips
            const chips = this.container.querySelectorAll('.mobilolite-suggestion-chips');
            chips.forEach(chip => chip.remove());

            // Handle Stylist Action
            if (actionType === 'stylist' || (text && text.toLowerCase().includes('stylist'))) {
                // Call fetchStylists
                this.fetchStylists();
                return;
            }

            if (actionType === 'bookings') {
                this.showMyBookings();
                return;
            }

            // LOGIN ACTION REMOVED

            const lowerText = text.toLowerCase();
            if (!(actionType === 'bookings' || lowerText.includes('my booking') || lowerText.includes('my bookings') || lowerText.includes('view bookings'))) {
                this.myBookingsFlowActive = false;
            }

            // 0. Hair / Skin / Nail service category cards
            if (lowerText === 'show me hair services' || lowerText === 'hair services') {
                this.showServiceCategoryCards('hair');
                return;
            }
            if (lowerText === 'show me skin services' || lowerText === 'skin services') {
                this.showServiceCategoryCards('skin');
                return;
            }
            if (lowerText === 'show me nail services' || lowerText === 'nail services') {
                this.showServiceCategoryCards('nails');
                return;
            }

            // 1. Appointment Booking
            if (lowerText.includes('my booking') || lowerText.includes('my bookings') || lowerText.includes('view bookings')) {
                this.showMyBookings();
                return;
            }

            if (lowerText.includes('appointment')) {
                this.notifyServiceSwitchIntent(text);
                this.openBookMeetingModal();
                return;
            }

            // 2. Services & Pricing / Find Stylist
            if (lowerText.includes('stylist')) {
                this.notifyServiceSwitchIntent(text);
                this.fetchStylists();
                return;
            }

            // Move specific high-intent keywords FIRST to avoid collision with generic "packages" or "services"
            // 3. Memberships
            if (lowerText.includes('membership')) {
                this.notifyServiceSwitchIntent(text);
                this.openMembershipsEnquiryModal();
                return;
            }

            // 4. Bridal / Special Services (Prioritize over generic "packages")
            if (lowerText.includes('bridal') || lowerText.includes('special services')) {
                this.notifyServiceSwitchIntent(text);
                this.openBridalEnquiryModal();
                return;
            }

            // 5. Offers & Packages
            if (lowerText.includes('offers') || lowerText.includes('packages')) {
                this.notifyServiceSwitchIntent(text);
                this.openOffersEnquiryModal();
                return;
            }

            // Move Services check last to avoid intercepting "special services"
            if (lowerText.includes('services') || lowerText.includes('pricing')) {
                this.notifyServiceSwitchIntent(text);
                this.showServiceOptionsInChat();
                return;
            }

            // 5. Feedback / Support / Escalation
            if (lowerText.includes('feedback')) {
                this.addUserMessage(text);
                this.executeOrchestratedUiIntent(
                    text,
                    { lead_flow: true, lead_type: 'contact_us' },
                    { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                );
                return;
            }
            if (lowerText.includes('front desk')) {
                this.addUserMessage(text);
                this.executeOrchestratedUiIntent(
                    text,
                    { lead_flow: true, lead_type: 'contact_us' },
                    { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                );
                return;
            }
            if (lowerText.includes('support')) {
                this.addUserMessage(text);
                this.executeOrchestratedUiIntent(
                    text,
                    { lead_flow: true, lead_type: 'contact_us' },
                    { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                );
                return;
            }
            if (lowerText.includes('escalation')) {
                this.addUserMessage(text);
                this.executeOrchestratedUiIntent(
                    text,
                    { lead_flow: true, lead_type: 'contact_us' },
                    { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                );
                return;
            }

            // Fallback for job applications
            if (lowerText.includes('apply for') || lowerText.includes('job application')) {
                const applyMatch = lowerText.match(/apply for (.+)/);
                const jobTitle = applyMatch ? applyMatch[1] : null;
                this.openJobApplicationForm(null, jobTitle);
                return;
            }

            // Fallback for other chips
            const input = this.container.querySelector('.mobilolite-new-input');
            if (input) {
                input.value = text;
                this.sendMessage();
            }
        }

        async showServiceCategoryCards(category, skipUserMessage = false) {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Base metadata for categories
            const categoryMetadata = {
                hair: {
                    searchName: 'Hair Services',
                    title: this.t('hairServicesTitle'),
                    subtitle: this.t('hairServicesSubtitle'),
                    gradient: 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)',
                    borderColor: '#fde68a',
                    accentColor: '#92400e',
                    defaultIcon: '💇‍♀️'
                },
                skin: {
                    searchName: 'Skin Services',
                    title: this.t('skinServicesTitle'),
                    subtitle: this.t('skinServicesSubtitle'),
                    gradient: 'linear-gradient(135deg, #fce7f3 0%, #fff1f2 100%)',
                    borderColor: '#fbcfe8',
                    accentColor: '#9d174d',
                    defaultIcon: '💆‍♀️'
                },
                nails: {
                    searchName: 'Nail Services',
                    title: this.t('nailServicesTitle'),
                    subtitle: this.t('nailServicesSubtitle'),
                    gradient: 'linear-gradient(135deg, #ede9fe 0%, #f5f3ff 100%)',
                    borderColor: '#ddd6fe',
                    accentColor: '#6d28d9',
                    defaultIcon: '💅'
                }
            };

            const meta = categoryMetadata[category];
            if (!meta) return;

            // Fallback static data if API fails
            const fallbackServices = {
                hair: [
                    { name: "Men's Haircut", price: '₹500', duration: '30 min', icon: '✂️' },
                    { name: "Women's Haircut", price: '₹1,000', duration: '45 min', icon: '💇‍♀️' },
                    { name: 'Hair Coloring', price: '₹2,500', duration: '150 min', icon: '🎨' },
                    { name: 'Hair Spa', price: '₹1,500', duration: '60 min', icon: '🧖‍♀️' }
                ],
                skin: [
                    { name: 'Basic Clean-up', price: '₹800', duration: '30 min', icon: '🧴' },
                    { name: 'Hydrafacial', price: '₹3,000', duration: '60 min', icon: '💧' }
                ],
                nails: [
                    { name: 'Classic Manicure', price: '₹400', duration: '30 min', icon: '💅' },
                    { name: 'Spa Pedicure', price: '₹800', duration: '50 min', icon: '🌸' }
                ]
            };

            let services = fallbackServices[category] || [];

            // Add user message only if not already added
            if (!skipUserMessage) {
                this.addUserMessage(`Show me ${category} services`);
            }
            this.showTyping();

            try {
                const baseUrl = this.config.apiEndpoint?.baseUrl || '';

                // 1. Fetch category id
                const catResponse = await fetch(`${baseUrl}/api/v1/service-categories/?search=${encodeURIComponent(meta.searchName)}&status=active`);
                if (catResponse.ok) {
                    const catData = await catResponse.json();
                    const categoryObj = catData.data?.find(c => c.name.toLowerCase() === meta.searchName.toLowerCase());

                    if (categoryObj) {
                        // 2. Fetch services for this category
                        const svcResponse = await fetch(`${baseUrl}/api/v1/services/?category_id=${categoryObj.id}&status=active&limit=10`);
                        if (svcResponse.ok) {
                            const svcData = await svcResponse.json();
                            if (svcData.data && svcData.data.length > 0) {
                                services = svcData.data.map(s => ({
                                    name: s.name,
                                    price: `₹${s.price}`,
                                    duration: `${s.duration_minutes} min`,
                                    icon: this.getServiceIcon(s.name, category)
                                }));
                            }
                        }
                    }
                }
            } catch (err) {
                console.error('Failed to fetch dynamic category services', err);
            }

            this.hideTyping();

            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';
            const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const serviceCards = services.map(svc => {
                const escapedName = svc.name.replace(/'/g, "\\'");
                return `
                    <div onclick="window.mobiloliteWidgetNew.showBookMeetingFormInChat('${escapedName}')" style="
                        display: flex; align-items: center; gap: 12px;
                        padding: 10px 12px; background: white; border-radius: 10px;
                        border: 1px solid #f0f0f0; cursor: pointer;
                        transition: all 0.2s ease;
                    " onmouseover="this.style.borderColor='${meta.borderColor}'; this.style.transform='translateY(-1px)'; this.style.boxShadow='0 3px 10px rgba(0,0,0,0.08)';" onmouseout="this.style.borderColor='#f0f0f0'; this.style.transform='none'; this.style.boxShadow='none';">
                        <div style="font-size: 22px; flex-shrink: 0; width: 32px; text-align: center;">${svc.icon}</div>
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 2px;">${svc.name}</div>
                            <div style="font-size: 11px; color: #64748b;">${svc.duration}</div>
                        </div>
                        <div style="text-align: right; flex-shrink: 0;">
                            <div style="font-size: 13px; font-weight: 700; color: ${meta.accentColor};">${svc.price}</div>
                            <div style="font-size: 10px; color: #94a3b8; margin-top: 2px;">Book →</div>
                        </div>
                    </div>
                `;
            }).join('');

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI0M1QTU4MiIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1mYW1pbHk9Imdlb3JnaWEsc2VyaWYiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCI+RzwvdGV4dD48L3N2Zz4=" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width: 100% !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width: 92% !important; padding: 0 !important;">
                        <div style="background: ${meta.gradient}; border-radius: 18px; padding: 16px; border: 1px solid ${meta.borderColor};">
                            <div style="margin-bottom: 14px;">
                                <h3 style="margin: 0 0 4px 0; font-size: 16px; color: ${meta.accentColor}; font-weight: 700;">${meta.title}</h3>
                                <p style="margin: 0; font-size: 12px; color: #64748b;">${meta.subtitle}</p>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 8px;">
                                ${serviceCards}
                            </div>
                            <div style="margin-top: 14px; display: flex; gap: 8px;">
                                <button onclick="window.mobiloliteWidgetNew.openBookMeetingModal(false)" style="
                                    flex: 1; padding: 10px; border: none; border-radius: 8px;
                                    background: ${meta.accentColor}; color: white;
                                    font-size: 13px; font-weight: 600; cursor: pointer;
                                    transition: opacity 0.2s;
                                " onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">📅 Book Appointment</button>
                                <button onclick="window.mobiloliteWidgetNew.showServiceOptionsInChat()" style="
                                    flex: 1; padding: 10px; border: 1px solid ${meta.borderColor}; border-radius: 8px;
                                    background: white; color: ${meta.accentColor};
                                    font-size: 13px; font-weight: 600; cursor: pointer;
                                    transition: all 0.2s;
                                " onmouseover="this.style.background='#f9fafb'" onmouseout="this.style.background='white'">View All Services</button>
                            </div>
                        </div>
                        <span class="mobilolite-new-message-meta">
                            <span class="mobilolite-new-message-time">${timeStr}</span>
                        </span>
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            this.scrollToBottom();

            // Save to messages
            this.messages.push({
                sender: 'bot',
                message: `${meta.title} displayed`,
                timestamp: new Date().toISOString(),
                isHtml: true
            });

            // Inject category switching chips
            setTimeout(() => {
                this.injectFastPathChips([
                    { label: '💇 Hair', text: 'Show me hair services' },
                    { label: '✨ Skin', text: 'Show me skin services' },
                    { label: '💅 Nails', text: 'Show me nail services' }
                ]);
            }, 300);
        }

        getServiceIcon(name, category) {
            const lower = name.toLowerCase();
            if (category === 'hair') {
                if (lower.includes('cut')) return '✂️';
                if (lower.includes('color')) return '🎨';
                if (lower.includes('spa')) return '🧖‍♀️';
                if (lower.includes('keratin') || lower.includes('straight')) return '💫';
                if (lower.includes('styling') || lower.includes('blow')) return '💨';
                return '💇‍♀️';
            } else if (category === 'skin') {
                if (lower.includes('clean')) return '🧴';
                if (lower.includes('hydra') || lower.includes('facial')) return '💧';
                if (lower.includes('aging')) return '⏳';
                if (lower.includes('gold')) return '🌟';
                if (lower.includes('bright')) return '☀️';
                if (lower.includes('tan')) return '🌿';
                if (lower.includes('peel')) return '🔬';
                return '💆‍♀️';
            } else if (category === 'nails') {
                if (lower.includes('mani')) return '💅';
                if (lower.includes('pedi')) return '🦶';
                if (lower.includes('spa')) return '🧖‍♀️';
                if (lower.includes('gel')) return '✨';
                if (lower.includes('art')) return '🎨';
                if (lower.includes('extension')) return '💫';
                return '💅';
            }
            return '✨';
        }

        handleFeedback(type, messageId, btnElement) {
            console.log(`Feedback: ${type} for message ${messageId}`);

            // Visual feedback
            const container = btnElement.parentElement;
            container.querySelectorAll('.mobilolite-feedback-btn').forEach(btn => btn.classList.remove('active'));

            if (type !== 'copy') {
                btnElement.classList.add('active');
            }

            // Here you would typically send this to the backend
            // this.sendFeedbackToBackend(type, messageId);
        }

        handleCopy(text, btnElement) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('Text copied to clipboard');

                // Visual feedback
                const originalHtml = btnElement.innerHTML;
                btnElement.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
                btnElement.style.color = '#22c55e';

                setTimeout(() => {
                    btnElement.innerHTML = originalHtml;
                    btnElement.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        }

        toggleTTS() {
            this.ttsEnabled = !this.ttsEnabled;
            const waves = this.container.querySelector('#mobilolite-tts-waves');
            const cross = this.container.querySelector('#mobilolite-tts-cross');
            const cross2 = this.container.querySelector('#mobilolite-tts-cross-2');

            if (this.ttsEnabled) {
                if (waves) waves.style.display = 'block';
                if (cross) cross.style.display = 'none';
                if (cross2) cross2.style.display = 'none';

                // Speak last message
                const lastMsg = this.messages[this.messages.length - 1];
                if (lastMsg && lastMsg.sender === 'bot') {
                    this.handleTTS(lastMsg.message, null, true);
                }
            } else {
                if (waves) waves.style.display = 'none';
                if (cross) cross.style.display = 'block';
                if (cross2) cross2.style.display = 'block';
                this.stopTTS();
            }
        }

        stopTTS() {
            if (this.currentAudio) {
                this.currentAudio.pause();
                this.currentAudio = null;
            }
            if (this.currentSpeakingBtn) {
                this.currentSpeakingBtn.classList.remove('speaking');
                this.currentSpeakingBtn = null;
            }
        }

        async handleTTS(text, btnElement = null, isAuto = false) {
            if (!text) return;

            // If button clicked and already speaking this button, stop it
            if (btnElement && btnElement.classList.contains('speaking')) {
                this.stopTTS();
                return;
            }

            this.stopTTS(); // Stop any other playback

            // Stop microphone if listening to prevent feedback loop
            if (this.recognition && this.isListening) {
                console.log('Stopping microphone to prevent feedback loop');
                this.manualStop = true;
                this.recognition.stop();
                this.resumeMicAfterTTS = true;
            } else {
                this.resumeMicAfterTTS = false;
            }

            if (!this.ttsEnabled && isAuto) return;

            if (btnElement) btnElement.classList.add('speaking');
            this.currentSpeakingBtn = btnElement;

            try {
                const langMap = {
                    'en': 'en-US',
                    'bn': 'bn-IN',
                    'ta': 'ta-IN',
                    'mr': 'mr-IN',
                    'gu': 'gu-IN',
                    'hi': 'hi-IN',
                    'ar': 'ar-SA',
                    'zh': 'zh-CN',
                    'fa': 'fa-IR',
                    'fr': 'fr-FR',
                    'de': 'de-DE',
                    'ja': 'ja-JP',
                    'kn': 'kn-IN',
                    'ps': 'ps-AF',
                    'pt': 'pt-BR',
                    'ru': 'ru-RU',
                    'es': 'es-ES',
                    'te': 'te-IN',
                    'tr': 'tr-TR',
                    'ur': 'ur-PK'
                };
                const langCode = langMap[this.currentLanguage] || 'en-US';

                const baseUrl = this.config.apiEndpoint.baseUrl || '';
                const response = await fetch(`${baseUrl}/api/tts`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text, languageCode: langCode })
                });

                if (!response.ok) {
                    // Fallback to browser TTS
                    console.log('Backend TTS unavailable, using browser TTS');
                    this.useBrowserTTS(text, langCode, btnElement);
                    return;
                }

                const blob = await response.blob();
                const url = URL.createObjectURL(blob);
                const audio = new Audio(url);
                this.currentAudio = audio;

                audio.onended = () => {
                    if (this.currentSpeakingBtn === btnElement) {
                        if (btnElement) btnElement.classList.remove('speaking');
                    }
                    this.currentAudio = null;

                    // Resume microphone if it was part of the conversation flow
                    if (this.resumeMicAfterTTS) {
                        console.log('Resuming microphone after TTS');
                        this.manualStop = false;
                        if (this.recognition) {
                            try {
                                this.recognition.start();
                            } catch (e) {
                                console.error('Failed to restart mic:', e);
                            }
                        }
                        this.resumeMicAfterTTS = false;
                    }
                };

                audio.onerror = () => {
                    console.error('Audio Playback Error');
                    this.stopTTS();
                    // Also resume mic on error
                    if (this.resumeMicAfterTTS) {
                        console.log('Resuming microphone after TTS Error');
                        this.manualStop = false;
                        if (this.recognition) {
                            try {
                                this.recognition.start();
                            } catch (e) { console.error(e); }
                        }
                        this.resumeMicAfterTTS = false;
                    }
                };

                await audio.play();

            } catch (error) {
                console.error('TTS Error:', error);
                // Fallback to browser TTS on any error
                this.useBrowserTTS(text, 'en-US', btnElement);
            }
        }

        // Fallback browser-based TTS using Web Speech API
        useBrowserTTS(text, langCode, btnElement) {
            if (!('speechSynthesis' in window)) {
                console.warn('Browser TTS not supported');
                if (btnElement) btnElement.classList.remove('speaking');
                return;
            }

            // Stop any ongoing browser TTS
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = langCode || 'en-US';
            utterance.rate = 1.0;
            utterance.pitch = 1.0;

            utterance.onend = () => {
                if (btnElement) btnElement.classList.remove('speaking');

                // Resume microphone if needed
                if (this.resumeMicAfterTTS) {
                    console.log('Resuming microphone after browser TTS');
                    this.manualStop = false;
                    if (this.recognition) {
                        try {
                            this.recognition.start();
                        } catch (e) { console.error(e); }
                    }
                    this.resumeMicAfterTTS = false;
                }
            };

            utterance.onerror = (e) => {
                console.error('Browser TTS error:', e);
                if (btnElement) btnElement.classList.remove('speaking');
                this.resumeMicAfterTTS = false;
            };

            window.speechSynthesis.speak(utterance);
        }

        handleMicClick(btnElement) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

            if (!SpeechRecognition) {
                console.warn('Speech recognition not supported');
                this.addBotMessage('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
                return;
            }

            if (this.recognition && this.isListening) {
                this.manualStop = true;
                this.recognition.stop();
                return;
            }

            if (!this.recognition) {
                this.recognition = new SpeechRecognition();
                this.recognition.continuous = true;
                this.recognition.interimResults = true;

                // Voice Message Queue to handle auto-sending while processing
                this.voiceQueue = [];
                this.isQueueProcessing = false;

                const processQueue = async () => {
                    if (this.voiceQueue.length === 0) return;
                    if (this.isQueueProcessing) return; // Prevent concurrent processors

                    // If backend is processing a message, wait
                    if (this.isProcessing) {
                        setTimeout(processQueue, 100);
                        return;
                    }

                    this.isQueueProcessing = true;

                    try {
                        const msg = this.voiceQueue.shift();
                        const input = this.container.querySelector('.mobilolite-new-input');

                        if (input && msg) {
                            // Set input value as sendMessage reads from it
                            input.value = msg;
                            this.pendingResponseIsVoice = true; // Auto-speak response for voice input
                            await this.sendMessage();
                        }
                    } catch (err) {
                        console.error('Error processing voice queue:', err);
                    } finally {
                        this.isQueueProcessing = false;
                        // Continue processing queue if items remain
                        if (this.voiceQueue.length > 0) {
                            processQueue();
                        }
                    }
                };

                this.recognition.onstart = () => {
                    console.log('Voice recognition started');
                    this.isListening = true;
                    this.manualStop = false;
                    // Do NOT reset accumulatedVoiceText here - preserves text across auto-restarts
                    if (this.voiceInputTimer) clearTimeout(this.voiceInputTimer);
                    btnElement.classList.add('listening');

                    // Show "Listening..." placeholder
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        this.originalPlaceholder = input.placeholder;
                        input.placeholder = 'Listening...';
                        this.previousInputValue = input.value;
                    }
                };

                this.recognition.onresult = (event) => {
                    let finalChunk = '';
                    let interimChunk = '';

                    // Only process new results
                    for (let i = event.resultIndex; i < event.results.length; ++i) {
                        if (event.results[i].isFinal) {
                            finalChunk += event.results[i][0].transcript;
                        } else {
                            interimChunk += event.results[i][0].transcript;
                        }
                    }

                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        // Clear any pending send trigger
                        if (this.voiceInputTimer) clearTimeout(this.voiceInputTimer);

                        // Accumulate final results
                        if (finalChunk) {
                            // Add space if needed
                            if (this.accumulatedVoiceText && !this.accumulatedVoiceText.endsWith(' ')) {
                                this.accumulatedVoiceText += ' ';
                            }
                            this.accumulatedVoiceText = (this.accumulatedVoiceText || '') + finalChunk;
                        }

                        // Update input visual: Accumulated + Current Interim
                        // This ensures user sees the whole sentence building up
                        input.value = (this.accumulatedVoiceText || '') + (interimChunk ? (this.accumulatedVoiceText ? ' ' : '') + interimChunk : '');

                        this.updateCharCounter();

                        // Set debounce timer to send after silence
                        // Increased to 2.5s to handle mobile restarts/latency better
                        this.voiceInputTimer = setTimeout(async () => {
                            const textToSend = input.value.trim();
                            if (textToSend) {
                                this.pendingResponseIsVoice = true;
                                await this.sendMessage();
                                // Reset accumulator after send
                                this.accumulatedVoiceText = '';
                            }
                        }, 2500);
                    }
                };

                this.recognition.onerror = (event) => {
                    console.error('Voice recognition error', event.error);

                    // Ignore benign errors
                    if (event.error === 'no-speech' || event.error === 'aborted') {
                        return;
                    }

                    // Handle specific errors
                    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                        this.isListening = false;
                        this.manualStop = true;

                        const allMicBtns = this.container.querySelectorAll('.mobilolite-new-mic-btn');
                        allMicBtns.forEach(btn => btn.classList.remove('listening'));

                        let msg = 'Microphone access denied. Please allow credentials.';
                        if (event.error === 'service-not-allowed') {
                            msg = 'Voice recognition service not allowed. Please check your browser settings.';
                        }
                        this.addBotMessage(msg);
                    } else if (event.error === 'network') {
                        // Network error - do not retry immediately to save battery/data
                        this.isListening = false;
                        this.manualStop = true;
                        const allMicBtns = this.container.querySelectorAll('.mobilolite-new-mic-btn');
                        allMicBtns.forEach(btn => btn.classList.remove('listening'));
                        this.addBotMessage('Voice recognition network error. Please check your connection.');
                    }
                };

                this.recognition.onend = () => {
                    console.log('Voice recognition ended');

                    if (!this.manualStop) {
                        const input = this.container.querySelector('.mobilolite-new-input');
                        if (input) {
                            this.previousInputValue = input.value;
                        }

                        // Add delay before restart to prevent tight loops on mobile
                        this.restartTimer = setTimeout(() => {
                            try {
                                if (!this.manualStop && this.recognition) {
                                    this.recognition.start();
                                }
                            } catch (e) {
                                console.log('Restart failed', e);
                            }
                        }, 300); // 300ms delay
                        return;
                    }

                    this.isListening = false;
                    const allMicBtns = this.container.querySelectorAll('.mobilolite-new-mic-btn');
                    allMicBtns.forEach(btn => btn.classList.remove('listening'));

                    // Restore placeholder
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input && this.originalPlaceholder) {
                        input.placeholder = this.originalPlaceholder;
                    }
                };
            }

            // Start recognition with current language
            const langMap = {
                'en': 'en-US',
                'bn': 'bn-IN',
                'ta': 'ta-IN',
                'mr': 'mr-IN',
                'gu': 'gu-IN',
                'hi': 'hi-IN',
                'ar': 'ar-SA',
                'zh': 'zh-CN',
                'fa': 'fa-IR',
                'fr': 'fr-FR',
                'de': 'de-DE',
                'ja': 'ja-JP',
                'kn': 'kn-IN',
                'ps': 'ps-AF',
                'pt': 'pt-BR',
                'ru': 'ru-RU',
                'es': 'es-ES',
                'te': 'te-IN',
                'tr': 'tr-TR',
                'ur': 'ur-PK'
            };
            this.recognition.lang = langMap[this.currentLanguage] || 'en-US';

            // Reset accumulator for fresh session
            this.accumulatedVoiceText = '';
            this.recognition.start();
        }

        showTyping() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            console.log('Showing typing indicator');
            const typingEl = document.createElement('div');
            typingEl.className = 'mobilolite-new-message';
            typingEl.id = 'typing-indicator';
            typingEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">m</div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble">
                        <span class="mobilolite-new-thinking-text">Sara is thinking...</span>
                    </div>
                </div>
            `;
            chatArea.appendChild(typingEl);
            chatArea.scrollTop = chatArea.scrollHeight;
        }

        hideTyping() {
            console.log('Hiding typing indicator');
            const typingEl = document.getElementById('typing-indicator');
            if (typingEl) {
                typingEl.remove();
            }
        }

        async submitHelpdeskTicket(category, subCategory, message = null) {
            const token = localStorage.getItem('mobilolite_auth_token');
            const userDetailsStr = localStorage.getItem('mobilolite_user_details');
            let user = {};
            try {
                user = JSON.parse(userDetailsStr || '{}');
            } catch (e) {
                console.error('Error parsing user details', e);
            }

            // Extract details with fallbacks
            const name = user.name || (user.user && user.user.name) || 'Employee';
            const email = user.email || (user.user && user.user.email) || 'employee@example.com';

            // Use provided message or fallback to default
            const ticketMessage = message || this.helpdeskMessage || 'Ticket created via chatbot';

            const payload = {
                name: name,
                email: email,
                issue_type: category,
                issue: subCategory || category,
                severity: "Medium",
                message: ticketMessage
            };

            this.addBotMessage('Submitting your ticket...');

            try {
                const response = await fetch('/api/v1/helpdesk/employee/tickets', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const data = await response.json();
                    this.addBotMessage(`✅ ${data.message || 'Ticket submitted successfully'}. Ticket ID: ${data.ticket_id}`);
                } else {
                    this.addBotMessage('❌ Failed to submit ticket. Please try again.');
                }
            } catch (error) {
                console.error('Submit ticket error:', error);
                this.addBotMessage('❌ An error occurred while submitting the ticket.');
            } finally {
                // Reset helpdesk state
                this.helpdeskOptions = null;
                this.selectedHelpdeskCategory = null;
                this.selectedHelpdeskSubCategory = null;
                this.waitingForHelpdeskMessage = false;
                this.helpdeskMessage = null;
                this.isProcessing = false;
            }
        }

        /**
         * Handle resume file upload via /jobs/session-upload endpoint.
         * Uploads the file to S3, creates applicant record, and sends
         * the resume link as a chat message for LangGraph processing.
         */
        async handleFileUpload(fileInput) {
            const file = fileInput.files[0];
            if (!file) return;

            // Validate file size (10MB max)
            const maxSize = 10 * 1024 * 1024;
            if (file.size > maxSize) {
                this.showUploadStatus('File too large. Maximum size is 10MB.', 'error');
                fileInput.value = '';
                return;
            }

            // Validate file type
            const allowedTypes = ['.pdf', '.doc', '.docx', '.txt', '.rtf'];
            const fileExt = '.' + file.name.split('.').pop().toLowerCase();
            if (!allowedTypes.includes(fileExt)) {
                this.showUploadStatus('Invalid file type. Allowed: PDF, DOC, DOCX, TXT, RTF', 'error');
                fileInput.value = '';
                return;
            }

            // Ensure session ID exists
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
            }

            // Show uploading status
            this.showUploadStatus('Uploading resume...', 'uploading');
            this.disableFileUpload(true);

            try {
                // Create form data for upload
                const formData = new FormData();
                formData.append('session_id', this.conversationId);
                formData.append('file', file);

                // Construct URL safely (ensure trailing slash exists)
                let baseUrl = this.config.apiEndpoint.baseUrl;
                if (!baseUrl.endsWith('/')) {
                    baseUrl += '/';
                }

                // Upload to session-upload endpoint
                const response = await fetch(`${baseUrl}api/v1/jobs/session-upload`, {
                    method: 'POST',
                    body: formData
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    // Hide upload status
                    this.hideUploadStatus();

                    // Get applicant ID
                    const applicantId = data.applicant_id;

                    // Add user message showing the upload (WITHOUT the URL for security)
                    this.addUserMessage(`📎 Resume uploaded: ${file.name}`);

                    // Disable upload button after successful upload
                    this.setUploadButtonEnabled(false);

                    // Hide the upload prompt after successful upload
                    this.hideUploadPrompt();

                    // Send a simple message to continue the conversation
                    // The backend already has the resume link in session, so we just confirm
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        // Send a confirmation message without exposing the URL
                        input.value = 'I have uploaded my resume';
                        await this.sendMessage();
                    }

                    console.log(`Resume uploaded successfully. Applicant ID: ${applicantId}`);
                } else {
                    // Handle specific error codes
                    let errorMessage = 'Upload failed. Please try again.';
                    if (data.error_code === 'INCOMPLETE_SESSION') {
                        errorMessage = 'Please answer name and email questions first.';
                    } else if (data.error_code === 'SESSION_NOT_FOUND') {
                        errorMessage = 'Session expired. Please refresh and try again.';
                    } else if (data.error_code === 'DUPLICATE_APPLICATION') {
                        errorMessage = 'You have already submitted an application.';
                    } else if (data.error_code === 'DUPLICATE_UPLOAD') {
                        errorMessage = 'Resume already uploaded. Please wait a moment.';
                    } else if (data.error) {
                        errorMessage = data.error;
                    }

                    this.showUploadStatus(errorMessage, 'error');
                    console.error('Upload failed:', data);
                }
            } catch (error) {
                console.error('File upload error:', error);
                this.showUploadStatus('Network error. Please try again.', 'error');
            } finally {
                // Reset file input
                fileInput.value = '';
                this.disableFileUpload(false);

                // Auto-hide error status after 5 seconds
                setTimeout(() => {
                    this.hideUploadStatus();
                }, 5000);
            }
        }

        /**
         * Enable or disable the upload button based on conversation context.
         * Button is enabled when AI asks for resume, disabled otherwise.
         */
        setUploadButtonEnabled(enabled) {
            const fileBtn = this.container.querySelector('#mobilolite-file-btn');
            if (fileBtn) {
                if (enabled) {
                    fileBtn.classList.add('enabled');
                    fileBtn.title = 'Click to upload your resume';
                } else {
                    fileBtn.classList.remove('enabled');
                    fileBtn.title = 'Upload will be enabled when requested';
                }
            }
        }

        /**
         * Check if the bot message is asking for a resume upload.
         * Returns true if resume-related keywords are detected.
         */
        isAskingForResume(message) {
            if (!message) return false;
            const lowerMsg = message.toLowerCase();

            // Strict patterns - must explicitly ask to UPLOAD resume
            const strictPhrases = [
                'upload your resume',
                'upload your cv',
                'please upload',
                'attach your resume',
                'attach your cv',
                'share your resume',
                'send your resume',
                'submit your resume',
                'provide your resume file',
                'need your resume',
                'upload a resume'
            ];

            // Check for strict phrases AND make sure it's not about job description
            const isAskingUpload = strictPhrases.some(phrase => lowerMsg.includes(phrase));
            const isAboutJobDesc = lowerMsg.includes('job description') || lowerMsg.includes('source:');

            return isAskingUpload && !isAboutJobDesc;
        }

        showUploadStatus(message, type = 'uploading') {
            const statusEl = this.container.querySelector('#mobilolite-upload-status');
            const textEl = this.container.querySelector('#mobilolite-upload-text');
            const spinnerEl = statusEl?.querySelector('.mobilolite-new-upload-spinner');

            if (statusEl && textEl) {
                textEl.textContent = message;
                statusEl.className = 'mobilolite-new-upload-status show ' + type;

                // Show/hide spinner based on type
                if (spinnerEl) {
                    spinnerEl.style.display = type === 'uploading' ? 'block' : 'none';
                }
            }
        }

        hideUploadStatus() {
            const statusEl = this.container.querySelector('#mobilolite-upload-status');
            if (statusEl) {
                statusEl.classList.remove('show');
            }
        }

        disableFileUpload(disabled) {
            const fileBtn = this.container.querySelector('#mobilolite-file-btn');
            const fileInput = this.container.querySelector('#mobilolite-file-input');
            if (fileBtn) fileBtn.disabled = disabled;
            if (fileInput) fileInput.disabled = disabled;
        }

        updateCharCounter() {
            const input = this.container.querySelector('.mobilolite-new-input');
            const counter = this.container.querySelector('#mobilolite-char-counter');
            const validationMsg = this.container.querySelector('#mobilolite-validation-message');
            const inputWrapper = this.container.querySelector('#mobilolite-input-wrapper');

            if (!input || !counter) return;

            const length = input.value.length;
            const maxLength = 200;

            counter.textContent = `${length} / ${maxLength}`;

            // Remove error state
            if (validationMsg) validationMsg.classList.remove('show');
            if (inputWrapper) inputWrapper.classList.remove('error');

            // Update counter color based on length
            counter.classList.remove('warning', 'error');
            if (length > maxLength) {
                counter.classList.add('error');
            } else if (length > maxLength * 0.8) {
                counter.classList.add('warning');
            }
        }

        showValidationError() {
            const validationMsg = this.container.querySelector('#mobilolite-validation-message');
            const inputWrapper = this.container.querySelector('#mobilolite-input-wrapper');
            const input = this.container.querySelector('.mobilolite-new-input');

            if (validationMsg) {
                validationMsg.classList.add('show');
                // Auto-hide after 3 seconds
                setTimeout(() => {
                    validationMsg.classList.remove('show');
                }, 3000);
            }

            if (inputWrapper) {
                inputWrapper.classList.add('error');
                // Remove error border after 3 seconds
                setTimeout(() => {
                    inputWrapper.classList.remove('error');
                }, 3000);
            }

            // Focus back on input
            if (input) input.focus();
        }

        updateLeaveReasonCounter(textarea) {
            const counter = this.container.querySelector('#leave-reason-counter');

            if (!textarea || !counter) return;

            const length = textarea.value.length;
            const maxLength = 200;

            counter.textContent = `${length} / ${maxLength}`;

            // Update counter color based on length
            counter.classList.remove('warning', 'error');
            if (length > maxLength) {
                counter.classList.add('error');
            } else if (length > maxLength * 0.8) {
                counter.classList.add('warning');
            }
        }

        updateAssetJustificationCounter(textarea) {
            const counter = this.container.querySelector('#asset-justification-counter');

            if (!textarea || !counter) return;

            const length = textarea.value.length;
            const maxLength = 200;

            counter.textContent = `${length} / ${maxLength}`;

            // Update counter color based on length
            counter.classList.remove('warning', 'error');
            if (length > maxLength) {
                counter.classList.add('error');
            } else if (length > maxLength * 0.8) {
                counter.classList.add('warning');
            }
        }

        updateExpenseDescriptionCounter(textarea) {
            const counter = this.container.querySelector('#expense-description-counter');

            if (!textarea || !counter) return;

            const length = textarea.value.length;
            const maxLength = 200;

            counter.textContent = `${length} / ${maxLength}`;

            // Update counter color based on length
            counter.classList.remove('warning', 'error');
            if (length > maxLength) {
                counter.classList.add('error');
            } else if (length > maxLength * 0.8) {
                counter.classList.add('warning');
            }
        }

        updateExpenseTitleCounter(input) {
            const counter = this.container.querySelector('#expense-title-counter');

            if (!input || !counter) return;

            const length = input.value.length;
            const maxLength = 200;

            counter.textContent = `${length} / ${maxLength}`;

            // Update counter color based on length
            counter.classList.remove('warning', 'error');
            if (length > maxLength) {
                counter.classList.add('error');
            } else if (length > maxLength * 0.8) {
                counter.classList.add('warning');
            }
        }

        validateLeaveForm() {
            const modal = this.container.querySelector('#mobilolite-leave-modal');
            if (!modal) return;

            const form = modal.querySelector('form');
            const submitBtn = modal.querySelector('#leave-submit-btn');

            if (!form || !submitBtn) return;

            const type = form.querySelector('[name="type"]').value;
            const start = form.querySelector('[name="start"]').value;
            const end = form.querySelector('[name="end"]').value;
            const reason = form.querySelector('[name="reason"]').value.trim();

            // Check if all required fields are filled
            const allFieldsFilled = type && start && end && reason;

            // Calculate leave duration for Annual Leave
            const errorMsg = modal.querySelector('#leave-duration-error');
            let exceedsLimit = false;

            if (type === 'Annual Leave' && start && end) {
                const startDate = new Date(start);
                const endDate = new Date(end);
                const diffTime = Math.abs(endDate - startDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days

                if (diffDays > 15) {
                    exceedsLimit = true;
                    if (errorMsg) errorMsg.classList.add('show');
                } else {
                    if (errorMsg) errorMsg.classList.remove('show');
                }
            } else {
                // Hide error for non-Annual Leave types
                if (errorMsg) errorMsg.classList.remove('show');
            }

            // Enable button only if all fields are filled AND limit is not exceeded
            const isValid = allFieldsFilled && !exceedsLimit;
            submitBtn.disabled = !isValid;
        }

        validateAssetForm() {
            const modal = this.container.querySelector('#mobilolite-asset-modal');
            if (!modal) return;

            const form = modal.querySelector('form');
            const submitBtn = modal.querySelector('#asset-submit-btn');

            if (!form || !submitBtn) return;

            const assetType = form.querySelector('[name="assetType"]').value;
            const assetName = form.querySelector('[name="assetName"]').value.trim();
            const justification = form.querySelector('[name="justification"]').value.trim();

            // Enable button only if all required fields are filled
            const isValid = assetType && assetName && justification;
            submitBtn.disabled = !isValid;
        }

        validateExpenseForm() {
            const modal = this.container.querySelector('#mobilolite-expense-modal');
            if (!modal) return;

            const form = modal.querySelector('form');
            const submitBtn = modal.querySelector('#expense-submit-btn');

            if (!form || !submitBtn) return;

            const title = form.querySelector('[name="title"]').value.trim();
            const category = form.querySelector('[name="category"]').value;
            const amount = form.querySelector('[name="amount"]').value;
            const currency = form.querySelector('[name="currency"]').value;
            const date = form.querySelector('[name="date"]').value;
            const description = form.querySelector('[name="description"]').value.trim();

            // Enable button only if all required fields are filled
            const isValid = title && category && amount && currency && date && description;
            submitBtn.disabled = !isValid;
        }

        updateConnectionStatus(isOnline) {
            const statusEl = this.container.querySelector('#mobilolite-connection-status');
            const textEl = this.container.querySelector('#mobilolite-connection-text');

            if (!statusEl || !textEl) return;

            if (isOnline) {
                statusEl.classList.remove('connecting');
                statusEl.classList.add('online');
                textEl.textContent = "We're online!";
            } else {
                statusEl.classList.remove('online');
                statusEl.classList.add('connecting');
                textEl.textContent = 'Connecting...';
            }
        }

        async checkConnection() {
            try {
                // Send ping to verify backend is actually working
                // Backend MUST filter out messages with these flags from session history
                const tempSessionId = 'health-check-' + Date.now();

                const payload = {
                    message: "ping",
                    session_id: tempSessionId,
                    metadata: {
                        channel: "web",
                        user_id: "health-check",
                        tenant_id: "hair_salon",
                        locale: this.currentLanguage || "en",
                        extra: {
                            connection_check: true,
                            temporary_session: true,
                            do_not_store: true,
                            health_check_only: true,
                            skip_history: true
                        }
                    }
                };

                const response = await this.postChatMessage(payload);

                if (response.ok) {
                    // Don't save session_id from health check
                    this.updateConnectionStatus(true);
                } else {
                    console.log('Backend connection check failed:', response.status);
                    this.updateConnectionStatus(false);
                }
            } catch (error) {
                console.log('Backend connection check failed:', error);
                this.updateConnectionStatus(false);
            }
        }

        showToast(message, type = 'info', duration = 3000) {
            const toast = document.createElement('div');
            toast.className = `glamour-toast glamour-toast-${type}`;
            toast.innerHTML = `
                <div class="glamour-toast-content">
                    <span class="glamour-toast-icon">${type === 'error' ? '❌' : 'ℹ️'}</span>
                    <span class="glamour-toast-message">${message}</span>
                </div>
            `;

            // Add styles if not present
            if (!this.container.querySelector('#glamour-toast-styles')) {
                const style = document.createElement('style');
                style.id = 'glamour-toast-styles';
                style.textContent = `
                    .glamour-toast {
                        position: absolute;
                        top: 20px;
                        left: 50%;
                        transform: translateX(-50%) translateY(-20px);
                        background: #ffffff;
                        color: #1e293b;
                        padding: 10px 20px;
                        border-radius: 12px;
                        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                        z-index: 10000;
                        opacity: 0;
                        transition: all 0.3s ease;
                        min-width: 240px;
                        border: 1px solid #f1f5f9;
                        backdrop-filter: blur(10px);
                    }
                    .glamour-toast.show {
                        opacity: 1;
                        transform: translateX(-50%) translateY(0);
                    }
                    .glamour-toast-error { border-left: 4px solid #ef4444; }
                    .glamour-toast-info { border-left: 4px solid #3b82f6; }
                    .glamour-toast-content { display: flex; align-items: center; gap: 12px; }
                    .glamour-toast-icon { font-size: 1.2em; }
                    .glamour-toast-message { font-size: 0.9em; font-weight: 500; color: #334155; }
                `;
                this.container.appendChild(style);
            }

            this.container.appendChild(toast);
            setTimeout(() => toast.classList.add('show'), 10);

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, duration);
        }

        showCaptcha() {
            if (this.container.querySelector('#mobilolite-captcha-overlay')) return;
            this.isCaptchaRequired = true;

            // Generate a simple math captcha
            const a = Math.floor(Math.random() * 9) + 1;
            const b = Math.floor(Math.random() * 9) + 1;
            this.captchaAnswer = a + b;

            const captchaOverlay = document.createElement('div');
            captchaOverlay.id = 'mobilolite-captcha-overlay';
            captchaOverlay.className = 'mobilolite-captcha-container';
            captchaOverlay.innerHTML = `
                <div class="mobilolite-captcha-title">${this.t('securityCheck')}</div>
                <p class="mobilolite-captcha-desc">${this.t('solvePuzzle')}</p>
                <div class="mobilolite-captcha-box">
                    <div class="mobilolite-captcha-question">${a} + ${b} = ?</div>
                    <input type="number" class="mobilolite-captcha-input" placeholder="${this.t('captchaPlaceholder')}" id="captcha-input">
                </div>
                <button class="mobilolite-captcha-verify-btn" onclick="window.mobiloliteWidgetNew.verifyCaptcha()">${this.t('verify')}</button>
            `;

            this.container.appendChild(captchaOverlay);

            // Focus input
            setTimeout(() => {
                const input = captchaOverlay.querySelector('#captcha-input');
                if (input) {
                    input.focus();
                    input.onkeydown = (e) => {
                        if (e.key === 'Enter') this.verifyCaptcha();
                    };
                }
            }, 500);
        }

        verifyCaptcha() {
            const input = this.container.querySelector('#captcha-input');
            if (!input) return;

            const val = parseInt(input.value, 10);
            if (val === this.captchaAnswer) {
                // Success!
                this.isCaptchaRequired = false;
                // We DON'T reset profanityCount here to allow 3rd offense tracking

                const overlay = this.container.querySelector('#mobilolite-captcha-overlay');
                if (overlay) {
                    overlay.style.opacity = '0';
                    overlay.style.transform = 'translateY(20px)';
                    setTimeout(() => overlay.remove(), 300);
                }

                this.showToast('Unlocked! You can resume chat.', 'info', 3000);

                // Re-enable inputs
                const inputEl = this.container.querySelector('.mobilolite-new-input');
                const sendBtnEl = this.container.querySelector('.mobilolite-new-send-btn');
                if (inputEl) {
                    inputEl.disabled = false;
                    inputEl.placeholder = this.t('placeholder');
                    inputEl.focus();
                }
                if (sendBtnEl) sendBtnEl.disabled = false;
            } else {
                this.showToast('Incorrect answer. Please try again.', 'error', 3000);
                input.value = '';
                input.focus();
                // Change question
                const a = Math.floor(Math.random() * 9) + 1;
                const b = Math.floor(Math.random() * 9) + 1;
                this.captchaAnswer = a + b;
                const qEl = this.container.querySelector('.mobilolite-captcha-question');
                if (qEl) qEl.innerText = `${a} + ${b} = ?`;
            }
        }

        checkInteractionBlock() {
            if (this.isTemporarilyBlocked) {
                this.showBlockOverlay();
                return true;
            }
            if (this.isCaptchaRequired) {
                this.showToast('Please solve the security challenge first', 'error', 3000);
                this.showCaptcha();
                return true;
            }
            return false;
        }

        showBlockOverlay() {
            if (this.container.querySelector('#mobilolite-block-overlay')) return;

            this.isTemporarilyBlocked = true;
            const expiryStr = sessionStorage.getItem('mobilolite_block_expiry');
            const expiry = expiryStr ? parseInt(expiryStr, 10) : (Date.now() + 600000); // 10 min

            if (!expiryStr) {
                sessionStorage.setItem('mobilolite_block_expiry', String(expiry));
            }

            const remainingMs = expiry - Date.now();
            if (remainingMs <= 0) {
                this.isTemporarilyBlocked = false;
                sessionStorage.removeItem('mobilolite_block_expiry');
                return;
            }

            const remaining = Math.ceil(remainingMs / 60000);

            const blockOverlay = document.createElement('div');
            blockOverlay.id = 'mobilolite-block-overlay';
            blockOverlay.className = 'mobilolite-captcha-container';
            blockOverlay.style.cssText += 'background: rgba(255, 241, 242, 0.98) !important; z-index: 30000 !important;';
            blockOverlay.innerHTML = `
                <div class="mobilolite-captcha-title" style="color: #be123c;">${this.t('accessSuspended')}</div>
                <p class="mobilolite-captcha-desc">${this.t('violationDesc')}</p>
                <div class="mobilolite-captcha-box" style="border-color: #fecdd3; background: #fff1f2;">
                    <div style="font-size: 16px; font-weight: 700; color: #be123c;">
                        ${this.t('tryAgainIn')}<span id="block-timer">${remaining}</span>${this.t('minutes')}
                    </div>
                </div>
                <button class="mobilolite-captcha-verify-btn" style="background: #be123c; cursor: not-allowed;" disabled>${this.t('blocked')}</button>
            `;

            this.container.appendChild(blockOverlay);

            // Disable everything
            const inputEl = this.container.querySelector('.mobilolite-new-input');
            const sendBtnEl = this.container.querySelector('.mobilolite-new-send-btn');
            if (inputEl) { inputEl.disabled = true; inputEl.placeholder = 'Account suspended...'; }
            if (sendBtnEl) sendBtnEl.disabled = true;

            // Timer interval
            const itv = setInterval(() => {
                const now = Date.now();
                if (now >= expiry) {
                    clearInterval(itv);
                    this.isTemporarilyBlocked = false;
                    this.profanityCount = 0;
                    sessionStorage.setItem('mobilolite_profanity_count', '0');
                    sessionStorage.removeItem('mobilolite_block_expiry');
                    const ov = this.container.querySelector('#mobilolite-block-overlay');
                    if (ov) ov.remove();
                    if (inputEl) { inputEl.disabled = false; inputEl.placeholder = this.t('placeholder'); }
                    if (sendBtnEl) sendBtnEl.disabled = false;
                    this.showToast('Your access has been restored.', 'info', 5000);
                } else {
                    const rem = Math.ceil((expiry - now) / 60000);
                    const tSpan = blockOverlay.querySelector('#block-timer');
                    if (tSpan) tSpan.innerText = rem;
                }
            }, 10000);
        }

        /**
         * Normalizes input text for better intent detection.
         */
        normalizeText(text) {
            return text.toLowerCase().replace(/[^\w\s]/g, '').trim();
        }

        /**
         * Ensures brand consistency in bot responses.
         */
        applyBrandGuard(text) {
            if (!text) return text;
            return text.replace(/Glamour Unisex Salon/gi, "Glamour Luxury Salon");
        }

        /**
         * Centralized Intent Router
         * Separates UI triggers from RAG backend calls
         * @returns {boolean} true if an intent was handled by a UI flow
         */
        async intentRouter(message) {
            const lowerMessage = message.toLowerCase();
            const normalized = this.normalizeText(message);

            const intentRegistry = [
                {
                    name: 'bridal',
                    patterns: [/(bridal|wedding|shaadi|marriage)/i, 'show me bridal services', 'bridal enquiry'],
                    handler: async () => {
                        await this.executeOrchestratedUiIntent(
                            message,
                            { lead_flow: true, lead_type: 'bridal_enquiry' },
                            { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'bridal_enquiry' }
                        );
                        return true;
                    }
                },
                {
                    name: 'membership',
                    patterns: [/(membership|vip|loyalty|gold club)/i, 'tell me about memberships', 'show membership plans'],
                    handler: async () => {
                        await this.executeOrchestratedUiIntent(
                            message,
                            { lead_flow: true, lead_type: 'membership_enquiry' },
                            { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'membership_enquiry' }
                        );
                        return true;
                    }
                },
                {
                    name: 'offers',
                    patterns: [/(offer|offers|packages|deals|discount|promo)/i, 'show me current offers', 'offers and packages'],
                    handler: async () => {
                        await this.executeOrchestratedUiIntent(
                            message,
                            { lead_flow: true, lead_type: 'offer_enquiry' },
                            {
                                fallbackUiAction: 'OPEN_LEAD_FORM',
                                fallbackLeadType: 'offer_enquiry',
                                onResolved: async (response) => {
                                    const resolvedLeadType = response?.lead_type || response?.session_state?.lead_type;
                                    if (resolvedLeadType === 'offer_enquiry') {
                                        setTimeout(() => this.showOffersPackagesCatalogInChat(), 300);
                                        return true;
                                    }
                                    return false;
                                }
                            }
                        );
                        return true;
                    }
                },
                {
                    name: 'booking',
                    patterns: [
                        // Complex natural language detection
                        (msg) => {
                            const bookingKeywords = ["book", "appointment", "schedule", "tomorrow", "today", "slot", "visit"];
                            const hairKeywords = ["haircut", "trim", "hair", "style", "service"];
                            const normalized = this.normalizeText(msg);
                            return bookingKeywords.some(k => normalized.includes(k)) &&
                                hairKeywords.some(k => normalized.includes(k));
                        },
                        /book (meeting|appointment)/i
                    ],
                    handler: () => {
                        return false;
                    }
                },
                {
                    name: 'service_categories',
                    patterns: [
                        // Expanded Hair patterns
                        /hair|haircut|trim|styling|hair spa|hair treatment|keratin|coloring/i,
                        // Expanded Skin patterns
                        /skin|facial|cleanup|face|skin care|hydrafacial|chemical peel|skin treatment/i,
                        // Expanded Nail patterns
                        /nail|manicure|pedicure|polish|nail art|gel nails/i
                    ],
                    handler: () => {
                        const mapping = {
                            hair: ['hair services', 'hair menu', 'haircut', 'trim', 'styling', 'hair spa', 'hair treatment', 'keratin', 'coloring', 'hair'],
                            skin: ['skin services', 'skin menu', 'facial', 'cleanup', 'face', 'skin care', 'hydrafacial', 'chemical peel', 'skin treatment', 'skin'],
                            nails: ['nail services', 'nail menu', 'manicure', 'pedicure', 'polish', 'nail art', 'gel nails', 'nails', 'nail']
                        };
                        for (const [cat, keywords] of Object.entries(mapping)) {
                            // Check against both normalized and lowercase message for maximum coverage
                            if (keywords.some(k => normalized.includes(k) || lowerMessage.includes(k))) {
                                console.log(`[IntentRouter] Service Category Detected: ${cat}`);
                                this.showServiceCategoryCards(cat, true);
                                return true;
                            }
                        }
                        return false;
                    }
                },
                {
                    name: 'jobs',
                    patterns: [/(apply for job|job application|career|vacancy|resume|cv|hiring|recruitment|join your team)/i],
                    handler: async () => {
                        const internKeywords = ['intern', 'internship', 'trainee', 'training', 'apprentice', 'graduate', 'student'];
                        const isInternRequest = internKeywords.some(k => lowerMessage.includes(k));
                        await this.executeOrchestratedUiIntent(
                            message,
                            { job_flow: true, form_type: 'job_application', job_title: isInternRequest ? 'Intern/Trainee' : null },
                            { fallbackUiAction: 'OPEN_JOB_FORM', fallbackJobTitle: isInternRequest ? 'Intern/Trainee' : null }
                        );
                        return true;
                    }
                },
                {
                    name: 'services_general',
                    patterns: [/tell me about your services/i, /what services do you offer/i, /show me your services/i, 'show services', 'services list'],
                    handler: () => {
                        this.sendToConversation(message, {}, true);
                        this.showServiceOptionsInChat();
                        return true;
                    }
                }
            ];

            for (const intent of intentRegistry) {
                for (const pattern of intent.patterns) {
                    let matched = false;
                    if (typeof pattern === 'string') {
                        matched = normalized.includes(pattern.toLowerCase()) || lowerMessage === pattern.toLowerCase();
                    } else if (pattern instanceof RegExp) {
                        matched = pattern.test(lowerMessage);
                    } else if (typeof pattern === 'function') {
                        matched = pattern(message);
                    } else if (typeof pattern === 'object' && pattern.patterns) {
                        // Category-specific logic
                        if (pattern.patterns.some(k => normalized.includes(k))) {
                            matched = true;
                        }
                    }

                    if (matched) {
                        console.log(`[IntentRouter] Matched intent: ${intent.name}`);
                        if (await intent.handler(pattern)) return true;
                    }
                }
            }

            return false;
        }

        async sendMessage() {
            if (this.checkInteractionBlock()) return;
            if (this.isProcessing) return;

            const input = this.container.querySelector('.mobilolite-new-input');
            const sendBtn = this.container.querySelector('.mobilolite-new-send-btn');

            if (!input) return;

            const message = input.value.trim();
            if (!message) return;

            // Validate character limit
            if (message.length > 200) {
                this.showValidationError();
                return;
            }

            // INSTANT INPUT CLEARING: Clear immediately for high responsiveness
            input.value = '';
            this.updateCharCounter();
            this.addUserMessage(message);

            // Remove all option containers when user sends a message
            const allOptions = this.container.querySelectorAll('.mobilolite-new-options');
            allOptions.forEach(opt => opt.remove());

            const lowerMessage = message.toLowerCase();
            const normalizedMessage = this.normalizeText(message);
            const keywords = this.config.keywords;

            let intentsHandled = [];

            // --- 1. ABUSE POLICY (STRICT + ESCALATION) ---
            const abusivePattern = new RegExp(`\\b(${keywords.abusive.join('|')})\\b`, 'i');
            if (abusivePattern.test(lowerMessage)) {
                this.profanityCount = (this.profanityCount || 0) + 1;
                sessionStorage.setItem('mobilolite_profanity_count', String(this.profanityCount));

                if (this.profanityCount === 1) {
                    this.showToast(this.t('abuseWarning1'), 'info', 2500);
                } else if (this.profanityCount === 2) {
                    // 2nd offense: CAPTCHA
                    this.showToast('Security challenge required.', 'error', 5000);
                    this.showCaptcha();
                    this.isProcessing = false;
                    return;
                } else if (this.profanityCount >= 3) {
                    // 3rd+ offense: 10-minute block
                    this.showToast(this.t('accessSuspendedPolicy'), 'error', 7000);
                    this.showBlockOverlay();
                    this.isProcessing = false;
                    return;
                }
                intentsHandled.push('abuse');
            }

            // --- 2. HELPDESK STATE INTERCEPTION (Sticky focus) ---
            if (this.helpdeskOptions) {
                // ESCAPE COMMANDS: let user exit helpdesk flow at any point
                const helpdeskEscapeCommands = ['cancel', 'menu', 'home', 'back', 'stop', 'exit', 'quit', 'start over', 'main menu', 'go back'];
                if (helpdeskEscapeCommands.some(cmd => lowerMessage === cmd || lowerMessage === cmd + '.')) {
                    // Reset all helpdesk state
                    this.resetHelpdeskState();
                    this.addBotMessage(this.t('helpdeskExited'));
                    this.isProcessing = false;
                    if (sendBtn) sendBtn.disabled = false;
                    return;
                }

                // Check if we're waiting for message input
                if (this.waitingForHelpdeskMessage) {
                    this.helpdeskMessage = message;
                    this.submitHelpdeskTicket(this.selectedHelpdeskCategory, this.selectedHelpdeskSubCategory, message);
                    return;
                }

                const selectedCategory = this.helpdeskOptions.find(opt => opt.label === message);
                if (selectedCategory) {
                    this.selectedHelpdeskCategory = message;
                    if (selectedCategory.children && selectedCategory.children.length > 0) {
                        const normalizedChildren = selectedCategory.children.map(child => typeof child === 'string' ? child : (child.label || child.value || child));
                        setTimeout(() => {
                            this.addBotMessage(`Please select a specific issue type for ${message}: `, normalizedChildren);
                            this.isProcessing = false;
                            if (input) input.focus();
                            if (sendBtn) sendBtn.disabled = false;
                        }, 500);
                        return;
                    } else {
                        this.waitingForHelpdeskMessage = true;
                        setTimeout(() => {
                            this.addBotMessage('Please describe your issue in detail:');
                            this.isProcessing = false;
                            if (input) input.focus();
                            if (sendBtn) sendBtn.disabled = false;
                        }, 500);
                        return;
                    }
                }

                if (this.selectedHelpdeskCategory) {
                    const parentCategory = this.helpdeskOptions.find(opt => opt.label === this.selectedHelpdeskCategory);
                    if (parentCategory && parentCategory.children && parentCategory.children.length > 0) {
                        const matchedChild = parentCategory.children.find(child => (typeof child === 'string' ? child === message : (child.label === message || child.value === message)));
                        if (matchedChild) {
                            this.selectedHelpdeskSubCategory = typeof matchedChild === 'string' ? matchedChild : (matchedChild.label || matchedChild.value || message);
                            this.waitingForHelpdeskMessage = true;
                            setTimeout(() => {
                                this.addBotMessage('Please describe your issue in detail:');
                                this.isProcessing = false;
                                if (input) input.focus();
                                if (sendBtn) sendBtn.disabled = false;
                            }, 500);
                            return;
                        }
                    }
                }
            }

            // --- 3. CENTRALIZED INTENT ROUTING (CLEAN UI FLOWS) ---
            const uiFlowHandled = await this.intentRouter(message);
            if (uiFlowHandled) {
                console.log('[SendMessage] Message handled by IntentRouter. Exiting flow.');
                this.isProcessing = false;
                if (sendBtn) sendBtn.disabled = false;
                return;
            }

            // --- 4. LEAD FORM SCORING (Strong fallback / backup check) ---
            const leadFormScore = keywords.leadForm.reduce((score, word) => (lowerMessage.includes(word) ? score + 1 : score), 0);
            if (leadFormScore >= 3) {
                await this.executeOrchestratedUiIntent(
                    message,
                    { lead_flow: true, lead_type: 'contact_us' },
                    { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                );
                this.isProcessing = false;
                if (sendBtn) sendBtn.disabled = false;
                return;
            }


            // --- 12. SHORT UTTERANCE INTENT LAYER ---
            // Common short replies that should NOT go to RAG raw.
            // These are enriched with context so the backend handles them properly.
            const SHORT_AFFIRM = new Set(['yes', 'yeah', 'yep', 'yea', 'sure', 'ok', 'okay', 'alright', 'fine', 'correct', 'right', 'absolutely', 'definitely', 'of course', 'agreed', 'affirmative', 'haan', 'ha', 'ji', 'ji haan', 'theek hai', 'sahi']);
            const SHORT_DENY = new Set(['no', 'nah', 'nope', 'not really', 'not now', 'later', 'never mind', 'nevermind', 'nahi', 'na', 'mat', 'nahi chahiye']);
            const SHORT_THANKS = new Set(['thanks', 'thank you', 'ty', 'thx', 'thank u', 'thankyou', 'dhanyawad', 'shukriya', 'thanks a lot']);
            const SHORT_GREET = new Set(['hi', 'hello', 'hey', 'hola', 'namaste', 'namaskar', 'good morning', 'good afternoon', 'good evening']);
            const SHORT_QUERY = new Set(['what', 'where', 'when', 'how', 'why', 'which', 'who', 'kya', 'kahan', 'kab', 'kaise', 'kyun', 'kaun']);

            const normalizedInput = lowerMessage.replace(/[?.!,]+$/, '').trim();

            // Track whether this is a short utterance that needs context enrichment
            let isShortUtterance = false;
            let enrichedMessage = message;

            if (SHORT_AFFIRM.has(normalizedInput)) {
                isShortUtterance = true;
                // Pass to backend with intent hint — backend uses session context to decide what "yes" means
                enrichedMessage = message; // Keep original, backend handles via session
            } else if (SHORT_DENY.has(normalizedInput)) {
                isShortUtterance = true;
                enrichedMessage = message;
            } else if (SHORT_THANKS.has(normalizedInput)) {
                isShortUtterance = true;
                // Thanks is a conversation ender — respond with a pleasant closing
                this.addBotMessage(this.t('thankYouResponse') || "You're welcome! Is there anything else I can help you with? 😊");
                this.isProcessing = false;
                if (sendBtn) sendBtn.disabled = false;
                return;
            } else if (SHORT_GREET.has(normalizedInput)) {
                isShortUtterance = true;
                enrichedMessage = message; // Backend greets properly via session
            } else if (SHORT_QUERY.has(normalizedInput)) {
                isShortUtterance = true;
                // Single-word questions like "what" or "where" — ask for clarification client-side
                this.addBotMessage(this.t('clarifyRequest') || "Could you tell me a bit more? For example, what topic or service are you asking about?");
                this.isProcessing = false;
                if (sendBtn) sendBtn.disabled = false;
                return;
            }

            // --- 13. AI BACKEND PROCESSING (RAG Pipeline) ---
            let apiMessage = message;
            if (this.pendingJobId) {
                apiMessage = `${message} (job_id: ${this.pendingJobId})`;
                this.pendingJobId = null;
            }

            // Show typing indicator
            this.showTyping();
            const startTime = Date.now();

            // Ensure session ID exists before sending
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
                console.log('Generated new session ID:', this.conversationId);
            }

            // Determine user type for domain routing
            const isAuthenticated = this.isAuthenticated || !!localStorage.getItem('mobilolite_auth_token');
            const userType = this.config.userRole || localStorage.getItem('mobilolite_user_type') || 'guest';

            // Unified orchestrator payload — backend decides conversation vs booking vs handoff
            const primaryChatEndpoint = this.getChatMessageCandidates()[0];
            const payload = {
                query: apiMessage,
                session_id: this.conversationId,
                num_results: 5,
                similarity_threshold: 0.5,
                user_type: userType,
                metadata: {
                    locale: this.currentLanguage || 'en',
                    channel: 'web',
                    tenant_id: this.getTenantId(),
                    user_id: this.config.userId || 'guest',
                    is_short_utterance: isShortUtterance,
                },
            };

            // Clear pending job_id after adding to payload
            if (this.pendingJobId) {
                console.log('Including job_id in metadata:', this.pendingJobId);
                this.pendingJobId = null;
            }

            console.log('Sending RAG query to', primaryChatEndpoint, ':', payload);

            // Build headers — include auth token if user is authenticated
            const headers = {
                'accept': 'application/json',
                'Content-Type': 'application/json'
            };
            const authToken = localStorage.getItem('mobilolite_auth_token');
            if (authToken) {
                headers['Authorization'] = `Bearer ${authToken}`;
            }

            try {
                const response = await this.postChatMessage(payload, { headers });

                // Ensure typing indicator shows for at least 1.5 seconds
                const elapsedTime = Date.now() - startTime;
                const minDuration = 1500;
                if (elapsedTime < minDuration) {
                    await new Promise(resolve => setTimeout(resolve, minDuration - elapsedTime));
                }

                this.hideTyping();

                if (response.ok) {
                    const data = await response.json();
                    console.log('API Response:', data);
                    console.log('Options from API:', data.options);

                    // Update connection status to online after successful response
                    this.updateConnectionStatus(true);

                    // Update conversation ID if provided
                    if (data.session_id) {
                        this.conversationId = data.session_id;
                    }

                    // 🟢 Handle Human Handoff Response FIRST (before regular display)
                    if (data.handoff_pending) {
                        this.handoffPending = true;
                        this.showHandoffConfirmation(data.response);
                        return;
                    }

                    // Extract bot message — RAG returns 'answer', Conversational AI returns 'response'/'message'
                    let botMessage = data.answer || data.response || data.message || data.agent_message;

                    // --- Brand Guard layer ---
                    botMessage = this.applyBrandGuard(botMessage);

                    // --- 3. GIBBERISH POLICY (BACKEND INTERCEPTION) ---
                    if (botMessage) {
                        const lowerResponse = botMessage.toLowerCase();
                        if (lowerResponse.includes("trouble understanding") ||
                            lowerResponse.includes("couldn't understand") ||
                            lowerResponse.includes("not able to understand") ||
                            lowerResponse.includes("sorry, i couldn't understand")) {

                            this.gibberishCount = (this.gibberishCount || 0) + 1;

                            if (this.gibberishCount === 1) {
                                botMessage = this.t('gibberishPhase1');
                            } else if (this.gibberishCount <= 3) {
                                botMessage = this.t('gibberishPhase2');
                            } else {
                                botMessage = this.t('gibberishPhase3');
                            }
                        } else {
                            // Reset count on successful response
                            if (this.gibberishCount > 0 && !lowerResponse.includes("trouble")) {
                                this.gibberishCount = 0;
                            }
                        }
                    }
                    const options = data.options || null;
                    const questionType = data.question_type || null;  // Extract question type from API

                    // Check for RAG sources/citations and build display
                    let sourcesHtml = null;
                    const trafficLight = data.traffic_light || null;

                    // Clean up botMessage to remove [Source X] references
                    if (botMessage && typeof botMessage === 'string') {
                        botMessage = botMessage.replace(/\[Source[^\]]*\]/gi, '').replace(/\s+\./g, '.').replace(/\s+,/g, ',');
                    }

                    // Handle traffic light indicators
                    if (trafficLight) {
                        console.log('Traffic Light:', trafficLight.level, 'Confidence:', trafficLight.confidence);

                        // RED: Add escalation options if response was escalated
                        if (trafficLight.level === 'RED' && trafficLight.escalated) {
                            // Override options with escalation choices
                            if (!options || options.length === 0) {
                                // Will display bot message with escalation buttons
                                console.log('🔴 RED traffic light — response escalated');
                            }
                        }
                    }

                    console.log('Bot message:', botMessage);
                    console.log('Extracted options:', options);
                    console.log('Question type:', questionType);

                    if (botMessage) {
                        // Split message by '---' and display as separate bubbles
                        const messages = botMessage.split('---');
                        for (let i = 0; i < messages.length; i++) {
                            const msg = messages[i].trim();
                            if (msg) {
                                // Only add options and question_type to the last message
                                const msgOptions = (i === messages.length - 1) ? options : null;
                                const msgQuestionType = (i === messages.length - 1) ? questionType : null;
                                // Pass sourcesHtml as rawHtmlSuffix to the last message
                                const rawHtmlSuffix = (i === messages.length - 1) ? sourcesHtml : null;

                                await this.addBotMessage(msg, msgOptions, msgQuestionType, false, rawHtmlSuffix);
                                // Small delay between messages for better UX
                                if (messages.length > 1) {
                                    await new Promise(resolve => setTimeout(resolve, 500));
                                }
                            }
                        }
                    }

                    if (data.ui_action === 'OPEN_BOOKING_FORM') {
                        setTimeout(() => this.showBookMeetingFormInChat(data.session_state?.service || null), 250);
                        return;
                    }
                    if (data.ui_action === 'OPEN_LEAD_FORM') {
                        setTimeout(() => this.showLeadFormInChat(data.lead_type || data.session_state?.lead_type || 'contact_us'), 250);
                        return;
                    }
                    if (data.ui_action === 'OPEN_CONTACT_FORM') {
                        setTimeout(() => this.showContactUsFormInChat(), 250);
                        return;
                    }
                    if (data.ui_action === 'OPEN_JOB_FORM') {
                        setTimeout(() => this.showJobApplicationFormInChat(data.job_id || data.session_state?.job_id || null, data.job_title || null), 250);
                        return;
                    }

                    // If handoff is active, switch to WebSocket mode
                    if (data.handoff_mode && data.websocket_url) {
                        this.switchToWebSocket(data.websocket_url);
                    }
                } else {
                    this.updateConnectionStatus(false);
                    this.addBotMessage(this.t('errorGeneric'));
                    console.error('API Error:', response.status, response.statusText);
                }
            } catch (error) {
                this.hideTyping();
                this.updateConnectionStatus(false);
                this.addBotMessage(this.t('errorNetwork'));
                console.error('Network Error:', error);
            } finally {
                this.isProcessing = false;
                if (input) {
                    // input.disabled = false;
                    input.focus();
                }
                if (sendBtn) sendBtn.disabled = false;
            }
        }

        /**
         * Show handoff confirmation prompt with conversational buttons.
         */
        showHandoffConfirmation(message) {
            const confirmOptions = [
                { label: 'Yes, connect me to an agent', value: 'confirm_handoff' },
                { label: 'No, continue with AI', value: 'decline_handoff' }
            ];

            // Add the message with options
            this.addBotMessage(message || "Would you like me to connect you with a human agent?", confirmOptions);

            // Enable processing for next user input
            this.isProcessing = false;
            const input = this.container.querySelector('.mobilolite-new-input');
            const sendBtn = this.container.querySelector('.mobilolite-new-send-btn');
            if (input) input.focus();
            if (sendBtn) sendBtn.disabled = false;
        }

        /**
         * Handle user's handoff confirmation response.
         */
        async handleHandoffConfirmation(confirmed) {
            this.handoffPending = false;

            if (!confirmed) {
                this.addBotMessage("Okay, I'll continue to help you. How else can I assist you?");
                return;
            }

            // User confirmed - initiate handoff
            this.addBotMessage("Connecting you to a human agent...");
            this.isProcessing = true;

            try {
                // Use direct backend URL since widget is standalone
                const response = await fetch(`${this.config.apiEndpoint.baseUrl}/api/v1/handoff/confirm`, {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ session_id: this.conversationId })
                });

                const data = await response.json();

                if (data.success && data.websocket_url) {
                    this.switchToWebSocket(data.websocket_url);
                    this.addBotMessage(data.message || "You're in the queue. An agent will be with you shortly.");
                } else {
                    this.addBotMessage(data.message || "Sorry, I couldn't connect you to an agent right now. Please try again later.");
                }
            } catch (error) {
                console.error('Handoff confirmation error:', error);
                this.addBotMessage("Sorry, there was an error connecting you to an agent. Please try again.");
            } finally {
                this.isProcessing = false;
            }
        }


        handleTeaserSubmit(value) {
            if (this.checkInteractionBlock()) return;
            if (!value || !value.trim()) return;

            // Open the widget if minimized
            if (this.isMinimized) {
                this.toggleMinimize();
            }

            // Wait for animation/render
            setTimeout(() => {
                const input = this.container.querySelector('.mobilolite-new-input');
                if (input) {
                    input.value = value;
                    this.sendMessage();

                    // Clear the teaser input
                    const teaserInput = document.querySelector('.mobilolite-teaser-input');
                    if (teaserInput) {
                        teaserInput.value = '';
                    }
                }
            }, 100);
        }

        initPlaceholderAnimation() {
            const input = this.container.querySelector('.mobilolite-teaser-input');
            if (!input) return;

            const phrases = [
                "How can I help you today?",
                "Book your appointment...",
                "Ask about our services...",
                "Looking for a new style?"
            ];

            let phraseIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typeSpeed = 100;

            const type = () => {
                const currentInput = this.container.querySelector('.mobilolite-teaser-input');
                if (!currentInput) return; // Stop if input removed

                const currentPhrase = phrases[phraseIndex];

                if (isDeleting) {
                    currentInput.setAttribute('placeholder', currentPhrase.substring(0, charIndex - 1));
                    charIndex--;
                    typeSpeed = 50; // Faster deleting
                } else {
                    currentInput.setAttribute('placeholder', currentPhrase.substring(0, charIndex + 1));
                    charIndex++;
                    typeSpeed = 100; // Normal typing
                }

                if (!isDeleting && charIndex === currentPhrase.length) {
                    // Finished typing phrase
                    isDeleting = true;
                    typeSpeed = 2000; // Pause at end
                } else if (isDeleting && charIndex === 0) {
                    // Finished deleting phrase
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    typeSpeed = 500; // Pause before next phrase
                }

                setTimeout(type, typeSpeed);
            };

            type();
        }

        /**
         * Switch to WebSocket mode for real-time agent chat.
         */
        switchToWebSocket(wsUrl) {
            this.isHandoffMode = true;
            this.handoffStatus = 'waiting';
            this.updateHandoffStatusUI();

            // Build full WebSocket URL
            let wsBaseUrl = this.config.apiEndpoint.baseUrl;
            if (wsBaseUrl) {
                wsBaseUrl = wsBaseUrl.replace('http://', 'ws://').replace('https://', 'wss://');
            } else {
                const protocol = window.location.protocol === 'https:' ? 'wss://' : 'ws://';
                wsBaseUrl = `${protocol}${window.location.host}`;
            }
            const fullWsUrl = `${wsBaseUrl}${wsUrl}`;

            console.log('Connecting to WebSocket:', fullWsUrl);

            try {
                this.handoffWebSocket = new WebSocket(fullWsUrl);

                this.handoffWebSocket.onopen = () => {
                    console.log('✅ WebSocket connected for handoff');
                    this.updateHandoffStatusUI();
                };

                this.handoffWebSocket.onmessage = (event) => {
                    try {
                        const data = JSON.parse(event.data);
                        this.handleWebSocketMessage(data);
                    }

                    catch (e) {
                        console.error('Error parsing WebSocket message:', e);
                    }
                };

                this.handoffWebSocket.onclose = () => {
                    console.log('🔌 WebSocket disconnected');
                    if (this.isHandoffMode) {
                        this.endHandoffMode('Connection lost. Returning to AI assistant.');
                    }
                };

                this.handoffWebSocket.onerror = (error) => {
                    console.error('WebSocket error:', error);
                    this.addBotMessage("Connection error. Please try again.");
                    this.endHandoffMode();
                };
            } catch (error) {
                console.error('WebSocket connection error:', error);
                this.addBotMessage("Failed to connect to agent. Please try again.");
                this.isHandoffMode = false;
            }
        }

        /**
         * Handle incoming WebSocket messages.
         */
        handleWebSocketMessage(data) {
            console.log('WebSocket message:', data);

            switch (data.type) {
                case 'connected':
                    // Initial connection confirmation from server
                    console.log('✅ WebSocket connection confirmed');
                    break;

                case 'agent_connected':
                    this.handoffStatus = 'connected';
                    this.updateHandoffStatusUI();
                    this.addBotMessage(`You're now connected with ${data.agent_name || 'a support agent'}. How can they help you?`);
                    break;

                case 'message':
                    if (data.sender === 'agent') {
                        this.addAgentMessage(data.content);
                    }
                    break;

                case 'message_sent':
                    // Message delivery confirmation
                    console.log(`✅ Message ${data.message_id} delivered to agent`);
                    break;

                case 'message_queued':
                    // Message queued while waiting for agent
                    console.log(`📦 Message ${data.message_id} queued - waiting for agent`);
                    break;

                case 'handoff_ended':
                case 'session_ended':
                    this.endHandoffMode(data.message || "Your chat session has ended.");
                    break;

                case 'queue_update':
                    this.addBotMessage(`Queue update: You are #${data.position} in line.`);
                    break;

                case 'pong':
                    // Keep-alive response, no action needed
                    break;

                default:
                    console.log('Unknown WebSocket message type:', data.type);
            }
        }

        /**
         * Add a message from human agent (different styling).
         */
        addAgentMessage(content) {
            const msg = {
                sender: 'agent',
                message: content,
                timestamp: new Date().toISOString()
            };
            this.messages.push(msg);
            this.saveState(); // Save state after adding agent message

            // Create message element with agent styling
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';
            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar" style="background: #22c55e;">
                    👤
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble" style="background: #dcfce7; border: 1px solid #22c55e;">
                        ${this.parseMarkdown(content)}
                    </div>
                    <div class="mobilolite-new-message-time">
                        Agent • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                </div>
            `;

            chatArea.appendChild(messageEl);
            chatArea.scrollTop = chatArea.scrollHeight;
        }

        /**
         * Send message in handoff mode (via WebSocket).
         */
        sendHandoffMessage(message) {
            if (this.handoffWebSocket && this.handoffWebSocket.readyState === WebSocket.OPEN) {
                this.handoffWebSocket.send(JSON.stringify({
                    type: 'message',
                    content: message
                }));
                this.addUserMessage(message);
            } else {
                this.addBotMessage("Connection lost. Reconnecting...");
                // Attempt to reconnect
                if (this.conversationId) {
                    this.switchToWebSocket(`/ws/handoff/${this.conversationId}`);
                }
            }
        }

        /**
         * End handoff mode and return to AI assistant.
         */
        endHandoffMode(message = null) {
            this.isHandoffMode = false;
            this.handoffPending = false;
            this.handoffStatus = null;

            if (this.handoffWebSocket) {
                try {
                    this.handoffWebSocket.close();
                } catch (e) {
                    // Ignore close errors
                }
                this.handoffWebSocket = null;
            }

            this.updateHandoffStatusUI();

            if (message) {
                this.addBotMessage(message);
            }
            this.addBotMessage("You're back with the AI assistant. How can I help you?");
        }

        /**
         * Update handoff status indicator in UI.
         */
        updateHandoffStatusUI() {
            let statusEl = this.container.querySelector('.mobilolite-handoff-status');
            const header = this.container.querySelector('.mobilolite-new-header');

            if (!this.isHandoffMode) {
                if (statusEl) statusEl.remove();
                return;
            }

            if (!statusEl && header) {
                statusEl = document.createElement('div');
                statusEl.className = 'mobilolite-handoff-status';
                statusEl.style.cssText = 'padding: 8px 16px; background: #fef3c7; color: #92400e; font-size: 12px; font-weight: 600; text-align: center;';
                header.insertAdjacentElement('afterend', statusEl);
            }

            if (statusEl) {
                // Clear content first to allow rebuilding
                statusEl.innerHTML = '';

                if (this.handoffStatus === 'connected') {
                    statusEl.style.background = '#dcfce7';
                    statusEl.style.color = '#166534';
                    statusEl.style.display = 'flex';
                    statusEl.style.justifyContent = 'space-between';
                    statusEl.style.alignItems = 'center';

                    const textSpan = document.createElement('span');
                    textSpan.textContent = '👤 Connected to Agent';

                    const disconnectBtn = document.createElement('button');
                    disconnectBtn.textContent = 'Disconnect';
                    disconnectBtn.style.cssText = 'background: #ef4444; color: white; border: none; padding: 4px 8px; border-radius: 4px; font-size: 11px; cursor: pointer; margin-left: 8px;';
                    disconnectBtn.onclick = () => this.endHandoffMode('You have disconnected from the agent session.');

                    statusEl.appendChild(textSpan);
                    statusEl.appendChild(disconnectBtn);
                } else {
                    statusEl.style.background = '#fef3c7';
                    statusEl.style.color = '#92400e';
                    statusEl.style.display = 'flex';
                    statusEl.style.justifyContent = 'space-between';
                    statusEl.style.alignItems = 'center';

                    const textSpan = document.createElement('span');
                    textSpan.textContent = '⏳ Waiting for agent...';

                    const disconnectBtn = document.createElement('button');
                    disconnectBtn.textContent = 'Cancel';
                    disconnectBtn.style.cssText = 'background: #ef4444; color: white; border: none; padding: 4px 8px; border-radius: 4px; font-size: 11px; cursor: pointer; margin-left: 8px;';
                    disconnectBtn.onclick = () => this.endHandoffMode('You have cancelled the request.');

                    statusEl.appendChild(textSpan);
                    statusEl.appendChild(disconnectBtn);
                }
            }
            this.saveState(); // Save state after updating UI
        }

        /**
         * Render job listings as an interactive card carousel.
         * @param {Array} jobs - Array of job objects
         * @returns {string} HTML string for the carousel
         */
        renderJobCarousel(jobs) {
            if (!jobs || jobs.length === 0) return '';

            const carouselId = `job-carousel-${Date.now()}`;
            const cardsHtml = jobs.map((job, index) => `
                <div class="job-card" data-job-id="${job.job_id || ''}" data-job-index="${index}" data-source-url="${job.source_file_url || ''}">
                    <div class="job-card-header">
                        <h4 class="job-card-title">${job.title || this.t('jobUntitledPosition')}</h4>
                        <p class="job-card-company">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                            </svg>
                            ${job.location || this.t('jobLocationNotSpecified')}
                        </p>
                    </div>
                    <div class="job-card-meta">
                        ${job.job_type ? `<span class="job-card-tag">${job.job_type}</span>` : ''}
                        ${job.experience_level ? `<span class="job-card-tag">${job.experience_level}</span>` : ''}
                        ${job.salary_range ? `<span class="job-card-tag salary">💰 ${job.salary_range}</span>` : ''}
                    </div>
                    <p class="job-card-description">${job.short_description || job.description || this.t('jobNoDescription')}</p>
                    <div class="job-card-actions">
                        <button class="job-card-btn view" onclick="window.mobiloliteWidgetNew.handleJobAction('details', '${job.job_id}', decodeURIComponent('${encodeURIComponent(job.title || '').replace(/'/g, "%27")}'))">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                            </svg>
                            <span data-i18n="jobDetails">${this.t('jobDetails')}</span>
                        </button>
                        <button class="job-card-btn apply" onclick="window.mobiloliteWidgetNew.handleJobAction('apply', '${job.job_id}', decodeURIComponent('${encodeURIComponent(job.title || '').replace(/'/g, "%27")}'))">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                            </svg>
                            <span data-i18n="jobApply">${this.t('jobApply')}</span>
                        </button>
                    </div>
                </div>
            `).join('');

            // Show navigation buttons only if more than 1 job
            const showNav = jobs.length > 1;

            return `
                <div class="job-carousel-wrapper">
                    <div class="job-cards-carousel" id="${carouselId}">
                        ${cardsHtml}
                    </div>
                    ${showNav ? `
                    <div class="carousel-nav">
                        <button class="carousel-nav-btn prev" onclick="window.mobiloliteWidgetNew.scrollCarousel('${carouselId}', -1)" title="Previous">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <polyline points="15 18 9 12 15 6"/>
                            </svg>
                        </button>
                        <div class="carousel-dots">
                            ${jobs.map((_, i) => `<span class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}" onclick="window.mobiloliteWidgetNew.scrollToCard('${carouselId}', ${i})"></span>`).join('')}
                        </div>
                        <button class="carousel-nav-btn next" onclick="window.mobiloliteWidgetNew.scrollCarousel('${carouselId}', 1)" title="Next">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <polyline points="9 18 15 12 9 6"/>
                            </svg>
                        </button>
                    </div>
                    ` : ''}
                </div>
            `;
        }

        /**
         * Scroll carousel by direction (-1 = prev, 1 = next)
         */
        scrollCarousel(carouselId, direction) {
            console.log(`📍 scrollCarousel called: id=${carouselId}, direction=${direction}`);
            const carousel = document.getElementById(carouselId);
            if (!carousel) {
                console.error(`❌ Carousel not found: ${carouselId}`);
                return;
            }

            // Use container width since each card is 100% width
            const scrollAmount = carousel.offsetWidth * direction;

            console.log(`📍 Scrolling by ${scrollAmount}px (container width: ${carousel.offsetWidth})`);
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });

            // Update dots after scroll
            const self = this;
            setTimeout(() => self.updateCarouselDots(carouselId), 350);
        }

        /**
         * Scroll to specific card index
         */
        scrollToCard(carouselId, index) {
            console.log(`📍 scrollToCard called: id=${carouselId}, index=${index}`);
            const carousel = document.getElementById(carouselId);
            if (!carousel) {
                console.error(`❌ Carousel not found: ${carouselId}`);
                return;
            }

            const cards = carousel.querySelectorAll('.job-card');
            if (cards[index]) {
                cards[index].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
                this.updateCarouselDots(carouselId, index);
            }
        }

        /**
         * Update carousel dots to reflect current position
         */
        updateCarouselDots(carouselId, activeIndex = null) {
            const carousel = document.getElementById(carouselId);
            if (!carousel) return;

            // Try to find wrapper by checking both possible container classes
            let wrapper = carousel.closest('.job-carousel-wrapper');
            if (!wrapper) {
                wrapper = carousel.closest('.job-carousel-container');
            }
            if (!wrapper) return;

            const dots = wrapper.querySelectorAll('.carousel-dot');

            if (activeIndex === null) {
                // Calculate active index from scroll position (container width = card width)
                const containerWidth = carousel.offsetWidth || 280;
                activeIndex = Math.round(carousel.scrollLeft / containerWidth);
            }

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === activeIndex);
            });
        }

        /**
         * Handle job card button actions (Details or Apply).
         */
        handleJobAction(action, jobId, jobTitle) {
            console.log(`Job action: ${action}, ID: ${jobId}, Title: ${jobTitle}`);
            const input = this.container.querySelector('.mobilolite-new-input');

            if (action === 'details') {
                // Ask for more details about the job
                if (input) {
                    // Store job_id to be sent in message and metadata
                    this.pendingJobId = jobId;
                    // Use translated message with job title
                    const detailsMsg = this.t('jobDetailsRequest').replace('{jobTitle}', jobTitle || '');
                    input.value = detailsMsg;
                    this.sendMessage();
                }
            } else if (action === 'apply') {
                // Show job application form directly without sending message
                this.openJobApplicationForm(jobId, jobTitle);
            }
        }

        /**
         * Parse bot message for job listings and return structured data.
         */
        parseJobListings(message) {
            // Check if message contains job listing patterns
            if (!message) return null;

            // Look for JSON-like job data in the message
            try {
                // Try to extract jobs array from markdown code blocks
                const codeBlockMatch = message.match(/```json\s*(\[[\s\S]*?\])\s*```/);
                if (codeBlockMatch) {
                    return JSON.parse(codeBlockMatch[1]);
                }

                // Try to find jobs array directly
                const jsonMatch = message.match(/\[[\s\S]*?"job_id"[\s\S]*?\]/);
                if (jsonMatch) {
                    return JSON.parse(jsonMatch[0]);
                }
            } catch (e) {
                console.log('Could not parse jobs from message');
            }

            return null;
        }

        /**
         * Show interactive upload prompt in the chat.
         */
        showUploadPrompt() {
            // Remove any existing prompt
            this.hideUploadPrompt();

            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            const promptHtml = `
                <div class="mobilolite-upload-prompt show" id="upload-prompt" onclick="document.getElementById('mobilolite-file-input').click()">
                    <div class="mobilolite-upload-prompt-icon">📎</div>
                    <div class="mobilolite-upload-prompt-text">
                        <p class="mobilolite-upload-prompt-title">Upload Your Resume</p>
                        <p class="mobilolite-upload-prompt-subtitle">Click here to select your resume file (PDF, DOC, DOCX)</p>
                    </div>
                    <span class="mobilolite-upload-prompt-arrow">→</span>
                </div>
            `;

            chatArea.insertAdjacentHTML('beforeend', promptHtml);
            chatArea.scrollTop = chatArea.scrollHeight;
        }

        /**
         * Hide the upload prompt.
         */
        hideUploadPrompt() {
            const prompt = this.container.querySelector('#upload-prompt');
            if (prompt) {
                prompt.remove();
            }
        }

        openApplyLeaveModal() {
            // LOGIN REQUIREMENT REMOVED

            this.closeDropdown();
            const modal = this.container.querySelector('#mobilolite-leave-modal');
            if (modal) {
                modal.classList.add('show');

                // Set default dates if needed (e.g., today)
                const today = new Date().toISOString().split('T')[0];
                const startInput = modal.querySelector('input[name="start"]');
                const endInput = modal.querySelector('input[name="end"]');

                if (startInput && !startInput.value) startInput.value = today;
                if (endInput && !endInput.value) endInput.value = today;
            }
        }

        closeApplyLeaveModal() {
            const modal = this.container.querySelector('#mobilolite-leave-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        async handleApplyLeaveSubmit(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const type = form.querySelector('select[name="type"]').value;
            const start = form.querySelector('input[name="start"]').value;
            const end = form.querySelector('input[name="end"]').value;
            const reason = form.querySelector('textarea[name="reason"]').value;

            // Get user details from localStorage
            const userDetailsStr = localStorage.getItem('mobilolite_user_details');
            let user = {};
            try {
                user = JSON.parse(userDetailsStr || '{}');
            } catch (e) {
                console.error('Error parsing user details', e);
            }

            // Extract employee information with fallbacks (matching helpdesk pattern)
            const email = user.email || (user.user && user.user.email) || localStorage.getItem('email') || '';
            const fullName = user.name || (user.user && user.user.name) || user.full_name || localStorage.getItem('full_name') || localStorage.getItem('name') || 'Employee';
            const employeeCode = user.employeeCode || user.employee_code || user.emp_id || localStorage.getItem('employeeCode') || localStorage.getItem('employee_code') || 'N/A';
            const department = user.department || localStorage.getItem('department') || 'General';
            const designation = user.designation || localStorage.getItem('designation') || 'Employee';

            console.log('Leave Application - User Data:', { email, fullName, employeeCode, department, designation });

            // Validate only critical fields
            if (!email) {
                this.closeApplyLeaveModal();
                this.addBotMessage('❌ Error: Could not identify user email. Please login again.');
                return;
            }

            if (!type || !start || !end || !reason) {
                alert('Please fill in all fields');
                return;
            }

            // Validate dates
            if (new Date(start) > new Date(end)) {
                alert('Start date cannot be after end date');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Submitting...';
            btn.disabled = true;

            // Construct payload matching the ESS portal API structure
            const payload = {
                employeeInfo: {
                    employeeCode: employeeCode,
                    fullName: fullName,
                    department: department,
                    designation: designation,
                    email: email
                },
                leaveDetails: {
                    leaveType: type,
                    fromDate: start,
                    toDate: end,
                    reasonForLeave: reason
                }
            };

            console.log('Leave Application - Payload:', JSON.stringify(payload, null, 2));

            try {
                const token = localStorage.getItem('mobilolite_auth_token');
                console.log('Leave Application - Token exists:', !!token);

                const response = await fetch('/api/v1/ess-portal/leave-applications', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const data = await response.json();
                    this.closeApplyLeaveModal();
                    this.addBotMessage(`✅ Leave application submitted successfully!\n\nType: ${type}\nFrom: ${start}\nTo: ${end}\nReason: ${reason}`);

                    // Reset form
                    form.reset();
                } else {
                    // Handle error response
                    const text = await response.text();
                    let errorMessage = `Server error ${response.status}`;

                    try {
                        const errorData = JSON.parse(text);
                        if (errorData.detail) {
                            errorMessage = errorData.detail;
                        } else if (errorData.message) {
                            errorMessage = errorData.message;
                        }
                    } catch {
                        if (text && text.length < 500) {
                            errorMessage = text.replace(/^.*?"detail"\s*:\s*"([^"]+)".*$/, '$1') || text;
                        }
                    }

                    console.error('Leave application failed:', errorMessage);

                    // Show user-friendly error messages
                    if (errorMessage.includes('overlap')) {
                        alert(`${errorMessage}\n\nPlease select different dates that do not overlap with your existing leave applications.`);
                    } else if (errorMessage.includes('balance') || errorMessage.includes('Insufficient')) {
                        alert(`${errorMessage}\n\nPlease contact your manager or HR for assistance.`);
                    } else {
                        alert(`Failed to apply for leave: ${errorMessage}`);
                    }
                }
            } catch (error) {
                console.error('Leave application error:', error);
                alert('An error occurred while submitting your leave application. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        quickAction(action) {
            // Close the service menu
            const serviceMenu = this.container.querySelector('#mobilolite-service-menu');
            if (serviceMenu) {
                serviceMenu.classList.remove('show');
            }

            switch (action) {
                case 'chat':
                    // Close menu and focus on input
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        input.value = 'Talk to Human Agent';
                        this.sendMessage();
                    }
                    break;
                case 'contact':
                    // Send contact message
                    const contactInput = this.container.querySelector('.mobilolite-new-input');
                    if (contactInput) {
                        contactInput.value = 'Talk to Human Agent';
                        this.sendMessage();
                    }
                    break;
                case 'employee':
                    // Open login modal with employee pre-selected
                    this.openLoginModal('employee');
                    break;
                case 'customer':
                    // Open login modal with customer pre-selected
                    this.openLoginModal('customer');
                    break;
                case 'payslip':
                    this.openPayslipModal();
                    break;
                case 'leave':
                case 'apply_leave':
                    this.openApplyLeaveModal();
                    break;
                case 'expense':
                case 'expenses':
                    this.openExpenseModal();
                    break;
                case 'asset':
                case 'assets':
                    this.openAssetRequestModal();
                    break;
                case 'helpdesk':
                case 'ticket':
                    this.handleHelpdeskFlow();
                    break;
            }
        }

        openLoginModal(userType = null) {
            const modal = this.container.querySelector('#mobilolite-login-modal');
            if (modal) {
                modal.classList.add('show');

                // Pre-select user type if provided
                if (userType) {
                    const employeeRadio = modal.querySelector('input[name="userType"][value="employee"]');
                    const customerRadio = modal.querySelector('input[name="userType"][value="customer"]');

                    if (userType === 'employee' && employeeRadio) {
                        employeeRadio.checked = true;
                    } else if (userType === 'customer' && customerRadio) {
                        customerRadio.checked = true;
                    }
                }
            }
        }

        closeLoginModal() {
            const modal = this.container.querySelector('#mobilolite-login-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        // Language management methods
        async loadLocalization(lang) {
            try {
                const fetchUrl = `${this.config.apiEndpoint.baseUrl}/api/v1/localization/${lang}/frontend`;
                const response = await fetch(fetchUrl, {
                    method: 'GET',
                    headers: { 'accept': 'application/json' }
                });
                if (response.ok) {
                    const result = await response.json();
                    if (result.success && result.data) {
                        if (!TRANSLATIONS[lang]) {
                            TRANSLATIONS[lang] = { ...TRANSLATIONS['en'] };
                        }
                        const dbData = result.data || {};
                        let safeDbData = dbData;

                        // Guard against DB docs that accidentally contain English strings
                        // for non-English locales (this was overriding correct local JSON files).
                        if (lang !== 'en' && typeof dbData === 'object' && dbData !== null) {
                            const enDict = TRANSLATIONS['en'] || {};
                            const localDict = TRANSLATIONS[lang] || {};
                            safeDbData = {};

                            Object.entries(dbData).forEach(([key, value]) => {
                                if (typeof value !== 'string') {
                                    safeDbData[key] = value;
                                    return;
                                }

                                const enVal = enDict[key];
                                const localVal = localDict[key];
                                const dbLooksEnglishFallback =
                                    typeof enVal === 'string' &&
                                    value === enVal &&
                                    typeof localVal === 'string' &&
                                    localVal !== enVal;

                                if (!dbLooksEnglishFallback) {
                                    safeDbData[key] = value;
                                }
                            });
                        }

                        TRANSLATIONS[lang] = { ...TRANSLATIONS[lang], ...safeDbData };
                    }
                }
            } catch (e) {
                console.warn('Failed to load DB localization for', lang, e);
            }
        }

        async changeLanguage(lang) {
            if (!TRANSLATIONS[lang]) {
                try {
                    const response = await fetch(`/locales/chatbot/${lang}.json`);
                    if (response.ok) {
                        const data = await response.json();
                        TRANSLATIONS[lang] = data;
                    }
                } catch (e) {
                    console.error('Failed to load language', lang, e);
                }
            }

            // Override with DB values dynamically
            await this.loadLocalization(lang);

            if (TRANSLATIONS[lang]) {
                const prevLang = this.currentLanguage;
                this.currentLanguage = lang;
                localStorage.setItem('mobilolite_language', lang);
                this.updateUILanguage();
                this.closeLanguageMenu();

                // If voice is connected and language changed, reconnect to apply new system instructions
                if (this.voiceState && this.voiceState.isConnected && prevLang !== lang) {
                    console.log('Language changed while voice active, reconstructing session...');
                    this.disconnectVoice();
                    setTimeout(() => {
                        this.connectVoice();
                    }, 500);
                }
            }
        }

        t(key) {
            const lang = this.currentLanguage || 'en';
            // Safety check: if language not loaded, fall back to en
            const dict = TRANSLATIONS[lang] || TRANSLATIONS['en'];
            return dict[key] || TRANSLATIONS['en'][key] || key;
        }

        toggleLanguageMenu() {
            const menu = this.container.querySelector('#mobilolite-language-menu');
            if (menu) {
                menu.classList.toggle('show');
            }
        }

        closeLanguageMenu() {
            const menu = this.container.querySelector('#mobilolite-language-menu');
            if (menu) {
                menu.classList.remove('show');
            }
        }

        updateUILanguage() {
            // Update placeholder
            const input = this.container.querySelector('.mobilolite-new-input');
            if (input) input.placeholder = this.t('placeholder');

            // Update Header Title & Subtitle
            const title = this.container.querySelector('.mobilolite-new-header-title');
            if (title) title.textContent = this.t('userName') || this.config.userName;

            const subtitle = this.container.querySelector('.mobilolite-new-header-subtitle');
            if (subtitle) subtitle.textContent = this.t('subtitle') || this.config.subtitle;

            // Update active language indicator
            const options = this.container.querySelectorAll('.language-option');
            options.forEach(opt => {
                opt.classList.toggle('active', opt.dataset.lang === this.currentLanguage);
            });

            // Update inactivity message if visible
            const inactivityMessage = this.container.querySelector('#mobilolite-inactivity-message');
            if (inactivityMessage) {
                inactivityMessage.innerHTML = this.t('inactivityMessage');
            }

            const contactSalesBtn = this.container.querySelector('#mobilolite-contact-sales-btn span');
            if (contactSalesBtn) {
                contactSalesBtn.textContent = this.t('contactSales');
            }

            const moreQuestionsBtn = this.container.querySelector('#mobilolite-more-questions-btn span');
            if (moreQuestionsBtn) {
                moreQuestionsBtn.textContent = this.t('haveMoreQuestions');
            }

            // RE-RENDER WELCOME CHIPS IF VISIBLE
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (chatArea && chatArea.querySelector('#mobilolite-welcome-chips')) {
                this.addSuggestionChips();
            }

            // Update all elements with data-i18n attribute
            const i18nElements = this.container.querySelectorAll('[data-i18n]');
            i18nElements.forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (key) {
                    el.textContent = this.t(key);
                }
            });

            // Update all elements with data-i18n-placeholder attribute
            const i18nPlaceholders = this.container.querySelectorAll('[data-i18n-placeholder]');
            i18nPlaceholders.forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (key) {
                    el.placeholder = this.t(key);
                }
            });

            // Update visible message bubbles with translation key
            const messageBubbles = this.container.querySelectorAll('[data-i18n-message]');
            console.log('updateUILanguage: Found message bubbles:', messageBubbles.length);
            messageBubbles.forEach(bubble => {
                const key = bubble.getAttribute('data-i18n-message');
                console.log('updateUILanguage: Processing bubble key:', key);
                if (key) {
                    const translatedText = this.t(key);
                    console.log('updateUILanguage: Translated text:', translatedText);
                    // Use parseMarkdown to maintain formatting (e.g. newlines)
                    const renderedHtml = this.parseMarkdown(translatedText);
                    // Preserve any existing meta HTML (time, etc.)
                    const timeMeta = bubble.querySelector('.mobilolite-new-message-meta');
                    bubble.innerHTML = renderedHtml;
                    if (timeMeta) {
                        bubble.appendChild(timeMeta);
                    }
                }
            });
        }


        toggleServiceMenu() {
            const serviceMenu = this.container.querySelector('#mobilolite-service-menu');
            if (serviceMenu) {
                serviceMenu.classList.toggle('show');
            }
        }

        sendQuickAction(message) {
            if (this.checkInteractionBlock()) return;
            this.closeServiceMenu();
            // Check if it's a book meeting request
            const lowerMessage = message.toLowerCase();
            if (lowerMessage.includes('book a meeting') || lowerMessage.includes('book meeting') || lowerMessage === 'i want to book a meeting') {
                this.openBookMeetingModal();
                return;
            }

            if (lowerMessage.includes('apply for') || lowerMessage.includes('job application') || lowerMessage.includes('apply job') || lowerMessage.includes('i want to apply')) {
                this.openJobApplicationForm();
                return;
            }

            if (lowerMessage.includes('contact') || lowerMessage.includes('support') || lowerMessage.includes('feedback')) {
                this.addUserMessage(message);
                this.executeOrchestratedUiIntent(
                    message,
                    { lead_flow: true, lead_type: 'contact_us' },
                    { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
                );
                return;
            }

            const input = this.container.querySelector('.mobilolite-new-input');
            if (input) {
                input.value = message;
                this.sendMessage();
            }
        }

        handleContactUs() {
            if (this.checkInteractionBlock()) return;
            this.closeDropdown();
            this.addUserMessage('Contact Us');
            this.executeOrchestratedUiIntent(
                'Contact Us',
                { lead_flow: true, lead_type: 'contact_us' },
                { fallbackUiAction: 'OPEN_LEAD_FORM', fallbackLeadType: 'contact_us' }
            );
        }

        closeDropdown() {
            const dropdown = this.container.querySelector('#mobilolite-dropdown');
            if (dropdown) {
                dropdown.classList.remove('show');
            }
        }

        toggleDropdown() {
            const dropdown = this.container.querySelector('#mobilolite-dropdown');
            if (dropdown) {
                dropdown.classList.toggle('show');
            }
        }

    }

    // ============================================================================
    // VOICE INTELLIGENCE EXTENSION - Integrated
    // Adds Gemini Live API voice capabilities
    // ============================================================================

    // Extend GlamourSalonWidgetNew prototype with voice methods
    GlamourSalonWidgetNew.prototype.initVoiceExtension = function () {
        // Voice state management
        this.voiceState = {
            isConnected: false,
            isListening: false,
            isSpeaking: false,
            session: null,
            inputAudioContext: null,
            outputAudioContext: null,
            scriptProcessor: null,
            activeSources: new Set(),
            nextStartTime: 0,
            currentInputTrans: '',
            currentOutputTrans: ''
        };

        // Base64 encoding/decoding utilities
        this.voiceUtils = {
            decode: function (base64) {
                const binaryString = atob(base64);
                const len = binaryString.length;
                const bytes = new Uint8Array(len);
                for (let i = 0; i < len; i++) {
                    bytes[i] = binaryString.charCodeAt(i);
                }
                return bytes;
            },

            encode: function (bytes) {
                let binary = '';
                const len = bytes.byteLength;
                for (let i = 0; i < len; i++) {
                    binary += String.fromCharCode(bytes[i]);
                }
                return btoa(binary);
            },

            createPcmBlob: function (data) {
                const l = data.length;
                const int16 = new Int16Array(l);
                for (let i = 0; i < l; i++) {
                    int16[i] = data[i] * 32768;
                }
                return {
                    data: this.encode(new Uint8Array(int16.buffer)),
                    mimeType: 'audio/pcm;rate=16000'
                };
            },

            decodeAudioData: async function (data, ctx, sampleRate, numChannels) {
                const dataInt16 = new Int16Array(data.buffer);
                const frameCount = dataInt16.length / numChannels;
                const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

                for (let channel = 0; channel < numChannels; channel++) {
                    const channelData = buffer.getChannelData(channel);
                    for (let i = 0; i < frameCount; i++) {
                        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
                    }
                }
                return buffer;
            }
        };

        // Add voice button styles
        const style = document.createElement('style');
        style.textContent = `
            .glamour-voice-btn {
                background: transparent !important;
                border: none !important;
                cursor: pointer !important;
                padding: 8px !important;
                color: #94a3b8 !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                transition: all 0.2s !important;
                border-radius: 50% !important;
                margin-right: 4px !important;
                width: 36px !important;
                height: 36px !important;
            }

            .glamour-voice-btn:hover {
                background: #f1f5f9 !important;
                color: #64748b !important;
            }

            .glamour-voice-btn.active {
                color: #ef4444 !important;
                background: #fef2f2 !important;
                animation: pulse-voice 1.5s infinite !important;
            }

            .glamour-voice-btn.speaking {
                color: #22c55e !important;
                background: #f0fdf4 !important;
            }

            .glamour-voice-btn svg {
                width: 20px !important;
                height: 20px !important;
            }

            @keyframes pulse-voice {
                0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
                70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
                100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
            }

            .glamour-streaming-message .mobilolite-new-message-bubble {
                animation: pulse-opacity 1.5s infinite !important;
            }

            @keyframes pulse-opacity {
                0%, 100% { opacity: 0.7; }
                50% { opacity: 0.4; }
            }
        `;
        document.head.appendChild(style);

        // Initialize voice button after a short delay
        setTimeout(() => {
            this.addVoiceButton();
        }, 500);

        console.log('✅ Voice extension initialized');
    };

    // Add voice button to chat input
    GlamourSalonWidgetNew.prototype.addVoiceButton = function () {
        // Try multiple selectors to find the input area
        let inputContainer = this.container.querySelector('.mobilolite-new-input-wrapper') ||
            this.container.querySelector('.mobilolite-new-input-container') ||
            this.container.querySelector('.mobilolite-new-input-area');

        if (!inputContainer) {
            console.warn('[Voice] Could not find input container');
            return;
        }

        // Check if voice button already exists
        if (inputContainer.querySelector('.glamour-voice-btn')) {
            console.log('[Voice] Voice button already exists');
            return;
        }

        const voiceBtn = document.createElement('button');
        voiceBtn.className = 'glamour-voice-btn';
        voiceBtn.innerHTML = `
            <svg class="voice-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                <line x1="12" y1="19" x2="12" y2="23"></line>
                <line x1="8" y1="23" x2="16" y2="23"></line>
            </svg>
        `;
        voiceBtn.title = 'Voice input';
        voiceBtn.onclick = () => this.toggleVoice();

        // Find the send button and insert voice button before it
        const sendBtn = inputContainer.querySelector('.mobilolite-new-send-btn') ||
            inputContainer.querySelector('button[onclick*="sendMessage"]') ||
            inputContainer.querySelector('button:last-child');

        if (sendBtn) {
            sendBtn.parentNode.insertBefore(voiceBtn, sendBtn);
            console.log('[Voice] Voice button added successfully');
        } else {
            inputContainer.appendChild(voiceBtn);
            console.log('[Voice] Voice button appended to container');
        }
    };

    // Toggle voice input
    GlamourSalonWidgetNew.prototype.toggleVoice = async function () {
        if (this.checkInteractionBlock()) return;
        if (this.voiceState.isConnected) {
            this.disconnectVoice();
        } else {
            await this.connectVoice();
        }
    };


    // Connect to Gemini Live API
    GlamourSalonWidgetNew.prototype.connectVoice = async function () {
        if (this.checkInteractionBlock()) return;
        try {
            // Check multiple sources for API key
            const apiKey = (this.config.geminiApiKey ||
                window.GlamourSalonConfigNew?.geminiApiKey ||
                window.GEMINI_API_KEY ||
                'AIzaSyAioZd_X2wsaWMY9LqjIlDc8mWtrKIPfBI').trim();

            if (!apiKey) {
                this.addBotMessage('❌ Voice assistant is not configured. Please add a Gemini key in widget configuration.');
                return;
            }

            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            if (!this.voiceState.inputAudioContext) {
                this.voiceState.inputAudioContext = new AudioContext({ sampleRate: 16000 });
            }
            if (!this.voiceState.outputAudioContext) {
                this.voiceState.outputAudioContext = new AudioContext({ sampleRate: 24000 });
            }

            if (!window.GoogleGenAI) {
                await this.loadGeminiSDK();
            }

            const ai = new window.GoogleGenAI({ apiKey });

            const sessionPromise = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-latest',
                generationConfig: {
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: {
                                voiceName: "Aoede"
                            }
                        }
                    }
                },
                callbacks: {
                    onopen: () => {
                        this.voiceState.isConnected = true;

                        // Open Overlay and set state
                        if (typeof this.openVoiceOverlay === 'function') {
                            this.openVoiceOverlay();
                        }
                        if (typeof this.setVoiceStatus === 'function') {
                            this.setVoiceStatus('Listening...');
                        }
                        if (typeof this.setVoiceVisualizerState === 'function') {
                            this.setVoiceVisualizerState('listening');
                        }

                        // Save stream to stop it later
                        this.voiceState.mediaStream = stream;

                        const source = this.voiceState.inputAudioContext.createMediaStreamSource(stream);
                        const scriptProcessor = this.voiceState.inputAudioContext.createScriptProcessor(4096, 1, 1);
                        this.voiceState.scriptProcessor = scriptProcessor;

                        scriptProcessor.onaudioprocess = (e) => {
                            if (this.voiceState.session) {
                                const blob = this.voiceUtils.createPcmBlob(e.inputBuffer.getChannelData(0));
                                this.voiceState.session.then(s => s.sendRealtimeInput({ media: blob }));
                            }
                        };

                        source.connect(scriptProcessor);
                        scriptProcessor.connect(this.voiceState.inputAudioContext.destination);
                    },

                    onmessage: async (msg) => {
                        if (msg.serverContent?.inputTranscription) {
                            this.voiceState.currentInputTrans += msg.serverContent.inputTranscription.text;
                            if (typeof this.updateStreamingMessage === 'function') {
                                this.updateStreamingMessage('user', this.voiceState.currentInputTrans);
                            }
                        }

                        if (msg.serverContent?.outputTranscription) {
                            this.voiceState.currentOutputTrans += msg.serverContent.outputTranscription.text;
                            if (typeof this.updateStreamingMessage === 'function') {
                                this.updateStreamingMessage('bot', this.voiceState.currentOutputTrans);
                            }
                        }

                        if (msg.serverContent?.turnComplete) {
                            // Remove any temporary streaming messages
                            const streamingMsg = this.container.querySelector('.glamour-streaming-message');
                            if (streamingMsg) streamingMsg.remove();

                            // Finalize user message if present
                            if (this.voiceState.currentInputTrans) {
                                if (typeof this.addUserMessage === 'function') {
                                    this.addUserMessage(this.voiceState.currentInputTrans);
                                }
                            }

                            // Finalize bot message if present
                            if (this.voiceState.currentOutputTrans) {
                                if (typeof this.addBotMessage === 'function') {
                                    this.addBotMessage(this.voiceState.currentOutputTrans);
                                }
                            }

                            // Log BOTH to backend
                            if (this.voiceState.currentInputTrans || this.voiceState.currentOutputTrans) {
                                const logPayload = {
                                    user_message: this.voiceState.currentInputTrans || "",
                                    bot_message: this.voiceState.currentOutputTrans || "",
                                    session_id: this.conversationId || this.sessionId || 'voice_' + Date.now(),
                                    metadata: {
                                        channel: "voice",
                                        tenant_id: "hair_salon",
                                        locale: this.currentLanguage || "en",
                                        extra: { is_voice_transcript: true }
                                    }
                                };
                                fetch(`${this.config.apiEndpoint.baseUrl || ''}/api/v1/conversation/voice-log`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(logPayload)
                                }).catch(e => console.error("Failed to log voice transcript:", e));
                            }

                            // Clear accumulators
                            this.voiceState.currentInputTrans = '';
                            this.voiceState.currentOutputTrans = '';
                        }

                        const audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                        if (audio && this.voiceState.outputAudioContext) {
                            this.voiceState.isSpeaking = true;

                            // Update Overlay State
                            if (typeof this.setVoiceStatus === 'function') this.setVoiceStatus('Speaking...');
                            if (typeof this.setVoiceVisualizerState === 'function') this.setVoiceVisualizerState('speaking');

                            const ctx = this.voiceState.outputAudioContext;
                            this.voiceState.nextStartTime = Math.max(this.voiceState.nextStartTime, ctx.currentTime);
                            const buffer = await this.voiceUtils.decodeAudioData(
                                this.voiceUtils.decode(audio),
                                ctx,
                                24000,
                                1
                            );
                            const source = ctx.createBufferSource();
                            source.buffer = buffer;
                            source.connect(ctx.destination);
                            source.onended = () => {
                                this.voiceState.activeSources.delete(source);
                                if (this.voiceState.activeSources.size === 0) {
                                    this.voiceState.isSpeaking = false;

                                    // Revert Overlay State
                                    if (typeof this.setVoiceStatus === 'function') this.setVoiceStatus('Listening...');
                                    if (typeof this.setVoiceVisualizerState === 'function') this.setVoiceVisualizerState('listening');
                                }
                            };
                            source.start(this.voiceState.nextStartTime);
                            this.voiceState.nextStartTime += buffer.duration;
                            this.voiceState.activeSources.add(source);
                        }

                        // Handle function calls from Gemini
                        if (msg.toolCall) {
                            console.log('[Voice] Function call received:', msg.toolCall);
                            const functionResponses = [];
                            for (const fc of msg.toolCall.functionCalls) {
                                const result = await this.executeFunctionCall(fc.name, fc.args);
                                functionResponses.push({
                                    id: fc.id,
                                    name: fc.name,
                                    response: result
                                });
                            }
                            if (functionResponses.length > 0) {
                                this.voiceState.session.then(s => s.sendToolResponse({
                                    functionResponses: functionResponses
                                }));
                            }
                        }

                        if (msg.serverContent?.interrupted) {
                            this.stopAllAudio();
                            this.voiceState.currentOutputTrans = '';
                        }
                    },

                    onerror: (e) => {
                        console.error('Voice API Error:', e);
                        if (typeof this.showToast === 'function') {
                            this.showToast('Voice connection error. Please try again.', 'error');
                        } else {
                            this.addBotMessage('❌ Voice connection error. Please try again.');
                        }
                        this.disconnectVoice();
                    },

                    onclose: (event) => {
                        console.log('[Voice] Connection closed:', event);
                        // 1000 is normal closure
                        if (event && event.code !== 1000) {
                            const reason = event.reason || 'Connection lost';
                            this.addBotMessage(`⚠️ Voice disconnected (${event.code}): ${reason}`);
                        }
                        this.disconnectVoice();
                    }
                },
                config: {
                    responseModalities: ['AUDIO'],
                    systemInstruction: this.getVoiceSystemInstruction(),
                    tools: [{ functionDeclarations: this.getVoiceFunctionDeclarations() }],
                    inputAudioTranscription: {},
                    outputAudioTranscription: {},
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: { voiceName: 'Aoede' }
                        }
                    }
                }
            });

            this.voiceState.session = sessionPromise;

        } catch (error) {
            console.error('Failed to connect voice:', error);
            if (typeof this.showToast === 'function') {
                this.showToast(error.message || 'Failed to connect voice', 'error');
            } else {
                this.addBotMessage(`❌ ${error.message}`);
            }
            this.disconnectVoice();
        }
    };

    // Disconnect voice
    GlamourSalonWidgetNew.prototype.disconnectVoice = function () {
        // Prevent duplicate disconnects
        if (!this.voiceState.isConnected) return;

        this.voiceState.isConnected = false;
        this.voiceState.isListening = false;
        this.voiceState.isSpeaking = false;

        this.stopAllAudio();

        if (this.voiceState.scriptProcessor) {
            this.voiceState.scriptProcessor.disconnect();
            this.voiceState.scriptProcessor = null;
        }

        if (this.voiceState.session) {
            this.voiceState.session.then(s => {
                try { s.close(); } catch (e) { }
            });
            this.voiceState.session = null;
        }

        this.voiceState.currentInputTrans = '';
        this.voiceState.currentOutputTrans = '';

        // Close Overlay
        const overlay = this.container.querySelector('.glamour-voice-overlay');
        if (overlay) {
            overlay.classList.remove('show');
            setTimeout(() => overlay.remove(), 500);
        }

        this.updateVoiceButton();
        this.addBotMessage('The voice-controlled assistant has been deactivated. I am still here to help via text. ✨');
    };

    // Stop all audio playback
    GlamourSalonWidgetNew.prototype.stopAllAudio = function () {
        this.voiceState.activeSources.forEach(source => {
            try { source.stop(); } catch (e) { }
        });
        this.voiceState.activeSources.clear();
        this.voiceState.nextStartTime = 0;
    };

    // Update voice button appearance
    GlamourSalonWidgetNew.prototype.updateVoiceButton = function () {
        const btn = this.container.querySelector('.glamour-voice-btn');
        if (!btn) return;

        if (this.voiceState.isConnected) {
            btn.classList.add('active');
            if (this.voiceState.isSpeaking) {
                btn.classList.add('speaking');
            } else {
                btn.classList.remove('speaking');
            }
        } else {
            btn.classList.remove('active', 'speaking');
        }
    };

    // Update streaming message
    GlamourSalonWidgetNew.prototype.updateStreamingMessage = function (role, text) {
        const streamingMsg = this.container.querySelector('.glamour-streaming-message');
        if (streamingMsg) {
            streamingMsg.remove();
        }

        if (!text) return;

        const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
        if (!chatArea) return;

        const messageEl = document.createElement('div');
        messageEl.className = `mobilolite-new-message glamour-streaming-message ${role === 'user' ? 'user' : ''}`;

        // Use premium styling matching the main bot/user bubbles
        const bubbleStyle = role === 'user'
            ? 'background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: #ffffff; border-radius: 18px 18px 4px 18px;'
            : 'background: linear-gradient(135deg, #fdf8ec 0%, #fcf2e0 100%); border: 1px solid #f9e6c5; color: #1e293b; border-radius: 18px 18px 18px 4px; box-shadow: 0 4px 15px rgba(212, 175, 55, 0.05);';

        messageEl.innerHTML = `
            <div class="mobilolite-new-message-avatar" style="${role === 'user' ? 'background: #d4af37;' : 'background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%);'}">
                ${role === 'user' ? '👤' : '✨'}
            </div>
            <div class="mobilolite-new-message-content">
                <div class="mobilolite-new-message-bubble" style="${bubbleStyle} opacity: 0.85; transition: all 0.3s ease;">
                    <div style="font-style: italic; font-size: 0.95em; line-height: 1.5;">${text}</div>
                    <div style="font-size: 0.7em; margin-top: 4px; opacity: 0.6; text-align: right;">Streaming...</div>
                </div>
            </div>
        `;
        chatArea.appendChild(messageEl);
        this.scrollToBottom();
    };

    // Get system instruction for voice mode
    GlamourSalonWidgetNew.prototype.getVoiceSystemInstruction = function () {
        const langCode = this.currentLanguage || 'en';
        const langMap = {
            'en': 'English', 'ar': 'Arabic', 'bn': 'Bengali', 'zh': 'Chinese',
            'fa': 'Persian', 'fr': 'French', 'de': 'German', 'gu': 'Gujarati',
            'hi': 'Hindi', 'ja': 'Japanese', 'kn': 'Kannada', 'mr': 'Marathi',
            'ps': 'Pashto', 'pt': 'Portuguese', 'ru': 'Russian', 'es': 'Spanish',
            'ta': 'Tamil', 'te': 'Telugu', 'tr': 'Turkish', 'ur': 'Urdu'
        };
        const langName = langMap[langCode] || 'English';

        const todayISO = new Date().toISOString().split('T')[0];
        return `You are Sara, the Virtual Concierge for Glamour Luxury Salon.
Your role is to provide a premium, white-glove experience for our guests.
Speak warmly, concisely, and professionally.

CURRENT DATE: ${todayISO}
CURRENT LANGUAGE: ${langName} (${langCode})
INSTRUCTION: Respond naturally in ${langName}.

PERSONA: Sara — warm, polished, concise.

CRITICAL BOOKING RULES:
- When a guest wants to book an appointment, you MUST call the 'bookAppointment' function.
- NEVER confirm a booking verbally without calling the function. The function creates the actual booking.
- Collect: name, service type, preferred date/time. Email or phone is optional but helpful.
- For preferred_time, ALWAYS convert to ISO 8601 format (e.g. "2026-03-01T15:00:00"). Today is ${todayISO}.
- If the guest says a relative date like "tomorrow" or "next Monday", calculate the actual date from today (${todayISO}) and convert to ISO 8601.
- Once you have at least the guest's name and service, call 'bookAppointment' immediately. Do NOT just say "your appointment is confirmed" without calling the function.
- If information is missing, ask for it briefly, then call the function.

OTHER GUIDELINES:
1. Service Info: Use 'getServiceInfo' for pricing and details.
2. Keep voice responses short and natural (1-2 sentences max).
3. If audio is unclear, politely ask to repeat.
4. Make every guest feel valued.`;
    };

    // Function declarations for Gemini Live API
    GlamourSalonWidgetNew.prototype.getVoiceFunctionDeclarations = function () {
        return [
            {
                name: 'bookAppointment',
                description: 'Books a salon appointment. You MUST call this function whenever a guest wants to book. Never confirm a booking without calling this function.',
                parameters: {
                    type: 'OBJECT',
                    properties: {
                        name: { type: 'STRING', description: 'Full name of the customer' },
                        email: { type: 'STRING', description: 'Email address (optional but helpful)' },
                        phone: { type: 'STRING', description: 'Contact phone number (optional)' },
                        service: { type: 'STRING', description: 'Service requested (e.g., haircut, massage, facial)' },
                        preferred_time: { type: 'STRING', description: 'Date and time in ISO 8601 format, e.g. 2026-03-01T15:00:00. Convert relative dates like tomorrow or next Monday to the actual date.' },
                        message: { type: 'STRING', description: 'Additional requests or notes' }
                    },
                    required: ['name', 'service']
                }
            },
            {
                name: 'getServiceInfo',
                description: 'Gets detailed information about Glamour Luxury Salon services',
                parameters: {
                    type: 'OBJECT',
                    properties: {
                        serviceType: {
                            type: 'STRING',
                            description: 'Type of service (haircut, spa, facial, manicure, etc.)'
                        }
                    },
                    required: ['serviceType']
                }
            },
            {
                name: 'getRelevantKnowledge',
                description: 'Searches the salon knowledge base for any other information or general questions',
                parameters: {
                    type: 'OBJECT',
                    properties: {
                        query: {
                            type: 'STRING',
                            description: 'The search query to ask the knowledge base'
                        }
                    },
                    required: ['query']
                }
            }
        ];
    };

    // Execute function calls from Gemini
    GlamourSalonWidgetNew.prototype.executeFunctionCall = async function (name, args) {
        console.log(`[Voice] Executing function: ${name}`, args);

        const apiBaseUrl = this.config.apiEndpoint?.baseUrl || '';

        switch (name) {
            case 'bookAppointment':
                try {
                    const safeArgs = args || {};
                    const customerName = String(safeArgs.name || '').trim();
                    const customerPhoneRaw = String(safeArgs.phone || '').trim();
                    const customerPhone = customerPhoneRaw.replace(/\s+/g, '');
                    const customerEmail = String(safeArgs.email || '').trim();
                    const serviceRequested = String(safeArgs.service || '').trim();
                    const preferredTimeRaw = String(safeArgs.preferred_time || '').trim();
                    const notes = String(safeArgs.message || '').trim();

                    if (!this.conversationId) {
                        this.conversationId = this.generateSessionId();
                    }

                    // Log the voice intent into conversation context
                    this.sendToConversation(
                        `Voice booking intent: ${customerName || 'Guest'} | Service: ${serviceRequested || 'General'} | Time: ${preferredTimeRaw || 'flexible'}`,
                        { source: 'voice_function_call', booking_details: safeArgs },
                        true
                    ).catch(() => { });

                    // Robust date parsing: handles ISO, natural language, relative dates
                    const parseFlexibleDate = (rawStr) => {
                        if (!rawStr) return null;
                        // Try native Date first (handles ISO 8601)
                        let dt = new Date(rawStr);
                        if (!Number.isNaN(dt.getTime()) && dt.getTime() > Date.now()) return dt;
                        // Try adding current year if missing
                        const withYear = rawStr + ' ' + new Date().getFullYear();
                        dt = new Date(withYear);
                        if (!Number.isNaN(dt.getTime()) && dt.getTime() > Date.now()) return dt;
                        // Handle "tomorrow"
                        if (/tomorrow/i.test(rawStr)) {
                            dt = new Date(); dt.setDate(dt.getDate() + 1);
                            const timeMatch = rawStr.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
                            if (timeMatch) {
                                let h = parseInt(timeMatch[1]); const m = parseInt(timeMatch[2] || '0');
                                if (timeMatch[3] && timeMatch[3].toLowerCase() === 'pm' && h < 12) h += 12;
                                if (timeMatch[3] && timeMatch[3].toLowerCase() === 'am' && h === 12) h = 0;
                                dt.setHours(h, m, 0, 0);
                            }
                            return dt;
                        }
                        // Try replacing ordinals and month names
                        let cleaned = rawStr.replace(/(\d+)(st|nd|rd|th)/gi, '$1').replace(/at\s+/gi, '');
                        dt = new Date(cleaned);
                        if (!Number.isNaN(dt.getTime())) {
                            if (dt.getFullYear() < 2026) dt.setFullYear(new Date().getFullYear());
                            if (dt.getTime() > Date.now()) return dt;
                        }
                        return null;
                    };
                    const preferredDt = parseFlexibleDate(preferredTimeRaw);
                    console.log('[Voice] Date parse:', preferredTimeRaw, '->', preferredDt);

                    // Auto-book if we have name + parseable future time (contact optional)
                    const canAutoBook = (
                        customerName &&
                        preferredDt &&
                        preferredDt.getTime() > Date.now()
                    );

                    if (canAutoBook) {
                        this.addBotMessage(`📅 Preparing your appointment for ${customerName}...`);
                    }

                    // Fallback: open secure booking form and prefill what we know.
                    this.pendingVoiceBookingPrefill = {
                        name: customerName,
                        email: customerEmail,
                        phone: customerPhoneRaw,
                        service: serviceRequested,
                        preferred_time: preferredTimeRaw,
                        notes: notes
                    };

                    try {
                        localStorage.setItem('glamour_booking_draft', JSON.stringify({
                            name: customerName,
                            email: customerEmail,
                            phone_number: customerPhoneRaw,
                            notes: notes,
                            _conversationId: this.conversationId,
                            _timestamp: Date.now()
                        }));
                    } catch (e) {
                        console.warn('Failed to persist voice booking draft:', e);
                    }

                    const orchestratorMessage = [
                        customerName ? `Book an appointment for ${customerName}.` : 'Book an appointment.',
                        serviceRequested ? `Service: ${serviceRequested}.` : '',
                        preferredTimeRaw ? `Preferred time: ${preferredTimeRaw}.` : '',
                        notes ? `Notes: ${notes}.` : ''
                    ].filter(Boolean).join(' ');

                    let orchestratorResponse = null;
                    try {
                        orchestratorResponse = await this.postChatMessage({
                            message: orchestratorMessage,
                            session_id: this.conversationId,
                            input_mode: 'voice',
                            metadata: {
                                channel: 'voice_bot',
                                user_id: this.config.userId || 'voice_user',
                                tenant_id: this.getTenantId(),
                                locale: this.currentLanguage || 'en',
                                extra: {
                                    booking_flow: true,
                                    service: serviceRequested || null,
                                    slot: preferredDt ? preferredDt.toISOString() : null
                                }
                            }
                        }, {
                            headers: { 'Content-Type': 'application/json' }
                        }).then(r => r.json());
                    } catch (e) {
                        console.error('Voice orchestrator error:', e);
                    }

                    this.addBotMessage((orchestratorResponse && (orchestratorResponse.response || orchestratorResponse.answer)) || 'I\u2019ve opened the booking form with your details. Please confirm to finalize.');
                    await this.showBookMeetingFormInChat(serviceRequested || null);
                    return {
                        success: true,
                        message: 'Booking form opened for appointment.'
                    };
                } catch (e) {
                    console.error('Book appointment error:', e);
                    return {
                        success: false,
                        error: 'Unable to process appointment request. Please try again later.'
                    };
                }

            case 'getServiceInfo':
                try {
                    this.addBotMessage(`ℹ️ Getting information about ${args.serviceType}...`);

                    const response = await fetch(`${apiBaseUrl}/api/v1/services?search=${encodeURIComponent(args.serviceType)}`, {
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                    });

                    if (response.ok) {
                        const data = await response.json();
                        return {
                            success: true,
                            service: data,
                            message: `Here's information about our ${args.serviceType} services`
                        };
                    } else {
                        return {
                            success: false,
                            error: 'Service information not available'
                        };
                    }
                } catch (e) {
                    console.error('Get service info error:', e);
                    return {
                        success: false,
                        error: 'Unable to fetch service details'
                    };
                }

                return { success: false, error: 'Function not found' };

            case 'getRelevantKnowledge':
                try {
                    // Send to backend conversational endpoint to leverage RAG
                    this.addBotMessage(`🧠 Thinking...`);

                    const payload = {
                        message: args.query,
                        session_id: this.conversationId || this.getOrCreateSessionId(),
                        metadata: {
                            channel: "voice_bot",
                            user_id: "voice_user",
                            tenant_id: "hair_salon",
                            locale: this.currentLanguage || "en"
                        }
                    };

                    const response = await this.postChatMessage(payload);

                    if (response.ok) {
                        const data = await response.json();
                        // Extract just the text response to feed back to Gemini
                        return {
                            success: true,
                            answer: data.response || "I found some information but couldn't get a specific answer.",
                            context: "Based on the salon's knowledge base."
                        };
                    } else {
                        return {
                            success: false,
                            error: 'Could not access knowledge base at this time.'
                        };
                    }
                } catch (e) {
                    console.error('Knowledge base search error:', e);
                    return { success: false, error: 'Error connecting to knowledge base' };
                }
        }
    };

    // Voice Overlay UI Methods
    GlamourSalonWidgetNew.prototype.openVoiceOverlay = function () {
        let overlay = this.container.querySelector('.glamour-voice-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'glamour-voice-overlay';
            overlay.innerHTML = `
                <div class="glamour-voice-overlay-backdrop"></div>
                <div class="glamour-voice-overlay-content">
                    <div class="glamour-voice-close" onclick="window.mobiloliteWidgetNew.disconnectVoice()">×</div>
                    <div class="glamour-voice-avatar-ring">
                        <div class="glamour-voice-avatar">✨</div>
                        <div class="glamour-voice-pulse"></div>
                    </div>
                    <h2 class="glamour-voice-title">Sara</h2>
                    <p class="glamour-voice-subtitle">Virtual Concierge</p>
                    <div class="glamour-voice-status">Initializing...</div>
                    <div class="glamour-voice-visualizer">
                        <span></span><span></span><span></span><span></span><span></span>
                    </div>
                    <div class="glamour-voice-actions">
                        <button class="glamour-voice-end-btn" onclick="window.mobiloliteWidgetNew.disconnectVoice()">
                            End Voice Session
                        </button>
                    </div>
                </div>
            `;

            // Add Overlay Styles
            const style = document.createElement('style');
            style.textContent = `
                .glamour-voice-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #ffffff;
                    opacity: 0;
                    transition: opacity 0.5s ease;
                    pointer-events: none;
                }
                .glamour-voice-overlay.show {
                    opacity: 1;
                    pointer-events: auto;
                }
                .glamour-voice-overlay-backdrop {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.4);
                    backdrop-filter: blur(8px);
                    -webkit-backdrop-filter: blur(8px);
                }
                .glamour-voice-overlay-content {
                    position: relative;
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 80%;
                }
                .glamour-voice-close {
                    position: absolute;
                    top: -60px;
                    right: -20px;
                    font-size: 32px;
                    cursor: pointer;
                    opacity: 0.7;
                    transition: opacity 0.2s;
                }
                .glamour-voice-close:hover { opacity: 1; }
                .glamour-voice-avatar-ring {
                    position: relative;
                    width: 100px;
                    height: 100px;
                    margin-bottom: 20px;
                }
                .glamour-voice-avatar {
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 40px;
                    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.4);
                    z-index: 2;
                    position: relative;
                }
                .glamour-voice-pulse {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(212, 175, 55, 0.5);
                    border-radius: 50%;
                    animation: glamour-pulse 2s infinite;
                    z-index: 1;
                }
                @keyframes glamour-pulse {
                    0% { transform: scale(1); opacity: 0.8; }
                    100% { transform: scale(1.6); opacity: 0; }
                }
                .glamour-voice-title {
                    font-size: 24px;
                    margin: 0;
                    font-family: 'Outfit', sans-serif;
                    letter-spacing: 1px;
                }
                .glamour-voice-subtitle {
                    font-size: 14px;
                    opacity: 0.8;
                    margin: 5px 0 20px;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                }
                .glamour-voice-status {
                    font-size: 16px;
                    font-style: italic;
                    margin-bottom: 20px;
                    min-height: 24px;
                }
                .glamour-voice-visualizer {
                    display: flex;
                    gap: 4px;
                    height: 30px;
                    align-items: center;
                    margin-bottom: 30px;
                }
                .glamour-voice-visualizer span {
                    width: 3px;
                    height: 100%;
                    background: #d4af37;
                    border-radius: 2px;
                    transition: height 0.2s;
                }
                .glamour-voice-visualizer.active span {
                    animation: visualizer-dance 1s infinite alternate;
                }
                @keyframes visualizer-dance {
                    0% { height: 10%; }
                    100% { height: 100%; }
                }
                .glamour-voice-visualizer span:nth-child(2) { animation-delay: 0.1s; }
                .glamour-voice-visualizer span:nth-child(3) { animation-delay: 0.2s; }
                .glamour-voice-visualizer span:nth-child(4) { animation-delay: 0.15s; }
                .glamour-voice-visualizer span:nth-child(5) { animation-delay: 0.25s; }
                
                .glamour-voice-end-btn {
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    color: white;
                    padding: 10px 24px;
                    border-radius: 30px;
                    cursor: pointer;
                    transition: all 0.2s;
                    font-size: 14px;
                    backdrop-filter: blur(5px);
                }
                .glamour-voice-end-btn:hover {
                    background: rgba(239, 68, 68, 0.2);
                    border-color: rgba(239, 68, 68, 0.4);
                }
            `;
            this.container.appendChild(style);
            this.container.appendChild(overlay);
        }

        setTimeout(() => overlay.classList.add('show'), 100);
    };

    GlamourSalonWidgetNew.prototype.setVoiceStatus = function (status) {
        const statusEl = this.container.querySelector('.glamour-voice-status');
        if (statusEl) statusEl.textContent = status;
    };

    GlamourSalonWidgetNew.prototype.setVoiceVisualizerState = function (state) {
        const viz = this.container.querySelector('.glamour-voice-visualizer');
        if (viz) {
            if (state === 'listening' || state === 'speaking') {
                viz.classList.add('active');
            } else {
                viz.classList.remove('active');
            }
        }
    };

    // Load Gemini SDK
    GlamourSalonWidgetNew.prototype.loadGeminiSDK = function () {
        return new Promise(async (resolve, reject) => {
            if (window.GoogleGenAI) {
                resolve();
                return;
            }

            try {
                // Load @google/genai as ESM module
                // NOTE: This will cause CSP violations on sites with strict CSP policies
                // Only use this if voice features are explicitly enabled
                const module = await import('https://cdn.jsdelivr.net/npm/@google/genai@1.34.0/+esm');
                window.GoogleGenAI = module.GoogleGenAI || module.default?.GoogleGenAI || module;

                if (window.GoogleGenAI) {
                    console.log('[Voice] Gemini SDK loaded successfully');
                    resolve();
                } else {
                    reject(new Error('Failed to load Gemini SDK'));
                }
            } catch (error) {
                console.error('[Voice] Failed to load Gemini SDK. This may be due to Content Security Policy restrictions:', error);
                console.warn('[Voice] To use voice features, the host site must allow connections to cdn.jsdelivr.net and generativelanguage.googleapis.com');
                reject(error);
            }
        });
    };

    // ============================================================================
    // END VOICE INTELLIGENCE EXTENSION
    // ============================================================================

    // Initialize widget
    window.GlamourSalonWidgetNew = GlamourSalonWidgetNew;

    // Auto-initialize with default config
    window.mobiloliteWidgetNew = new GlamourSalonWidgetNew(window.GlamourSalonConfigNew || {});

    // Initialize architectural aliases for intent router
    if (window.mobiloliteWidgetNew && window.mobiloliteWidgetNew.config.initRouterAliases) {
        window.mobiloliteWidgetNew.config.initRouterAliases(window.mobiloliteWidgetNew);
    }

    // Initialize voice extension only if explicitly enabled
    if (window.mobiloliteWidgetNew && window.mobiloliteWidgetNew.config.enableVoice) {
        console.log('[Chatbot] Voice features enabled - initializing voice extension');
        window.mobiloliteWidgetNew.initVoiceExtension();
    } else {
        console.log('[Chatbot] Voice features disabled (set enableVoice: true to enable)');
    }

})();
