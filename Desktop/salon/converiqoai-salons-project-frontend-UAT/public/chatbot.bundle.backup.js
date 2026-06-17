/**
 * Mobilolite Chat Widget v3.0.2 - New API Integration
 * Connects to /api/v1/chat/message endpoint
 * Usage: <script src="path/to/chatbot-new.bundle.js"></script>
 */

(function () {
    'use strict';

    // Prevent multiple initializations--------
    if (window.MobiloliteWidgetNew) {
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
        title: 'Chat Assistant',
        subtitle: 'How can I help you today?',
        welcomeMessage: 'Hi , I am Sara, Glamour Luxury Salon\'s virtual agent. \n How Can I help you today?',
        apiEndpoint: {
            baseUrl: 'http://127.0.0.1:8000',
            chatMessage: '/conversation'
        },
        // Guest user defaults
        guestEmail: 'user@example.com',
        guestName: 'Guest User',
        context: 'general',
        department: 'string',
        useAiAgent: true
    };

    // Translations for multilingual support
    const TRANSLATIONS = {
        en: {
            welcomeMessage: "Hi, I am Sara, Glamour Luxury Salon's virtual agent.\nHow can I help you today?",
            placeholder: "Type your message...",
            bookMeeting: "Book a Meeting",
            ourServices: "Our Services",
            careerOpportunities: "Career Opportunities",
            talkToHuman: "Talk to Human",
            poweredBy: "Powered By",
            privacyPolicy: "Privacy & Policy",
            connecting: "Connecting...",
            online: "We're online!",
            offline: "We're offline",
            send: "Send",
            minimize: "Minimize",
            close: "Close"
        },
        bn: {
            welcomeMessage: "নমস্কার, আমি সারা, মবিলোইটের ভার্চুয়াল এজেন্ট।\nআজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
            placeholder: "আপনার বার্তা টাইপ করুন...",
            bookMeeting: "মিটিং বুক করুন",
            ourServices: "আমাদের সেবাসমূহ",
            careerOpportunities: "চাকরির সুযোগ",
            talkToHuman: "মানুষের সাথে কথা বলুন",
            poweredBy: "পরিচালনায়",
            privacyPolicy: "গোপনীয়তা নীতি",
            connecting: "সংযোগ করা হচ্ছে...",
            online: "আমরা অনলাইনে আছি!",
            offline: "আমরা অফলাইনে আছি",
            send: "পাঠান",
            minimize: "ছোট করুন",
            close: "বন্ধ করুন"
        },
        ta: {
            welcomeMessage: "வணக்கம், நான் சாரா, Glamour Luxury Salon இன் மெய்நிகர் உதவியாளர்.\nஇன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
            placeholder: "உங்கள் செய்தியைத் தட்டச்சு செய்யவும்...",
            bookMeeting: "சந்திப்பை பதிவு செய்யவும்",
            ourServices: "எங்கள் சேவைகள்",
            careerOpportunities: "வேலை வாய்ப்புகள்",
            talkToHuman: "மனிதருடன் பேசுங்கள்",
            poweredBy: "வழங்குபவர்",
            privacyPolicy: "தனியுரிமைக் கொள்கை",
            connecting: "இணைக்கிறது...",
            online: "நாங்கள் ஆன்லைனில் இருக்கிறோம்!",
            offline: "நாங்கள் ஆஃப்லைனில் இருக்கிறோம்",
            send: "அனுப்பு",
            minimize: "சிறிதாக்கு",
            close: "மூடு"
        },
        mr: {
            welcomeMessage: "नमस्कार, मी सारा, मोबिलोइटची व्हर्च्युअल एजंट आहे.\nआज मी तुम्हाला कशी मदत करू शकते?",
            placeholder: "तुमचा संदेश टाइप करा...",
            bookMeeting: "मीटिंग बुक करा",
            ourServices: "आमच्या सेवा",
            careerOpportunities: "करिअरच्या संधी",
            talkToHuman: "मानवासोबत बोला",
            poweredBy: "द्वारे समर्थित",
            privacyPolicy: "गोपनीयता धोरण",
            connecting: "जोडत आहे...",
            online: "आम्ही ऑनलाइन आहोत!",
            offline: "आम्ही ऑफलाइन आहोत",
            send: "पाठवा",
            minimize: "लहान करा",
            close: "बंद करा"
        },
        gu: {
            welcomeMessage: "નમસ્તે, હું સારા છું, મોબિલોઇટની વર્ચ્યુઅલ એજન્ટ.\nઆજે હું તમારી કેવી રીતે મદદ કરી શકું?",
            placeholder: "તમારો સંદેશ લખો...",
            bookMeeting: "મીટિંગ બુક કરો",
            ourServices: "અમારી સેવાઓ",
            careerOpportunities: "કારકિર્દીની તકો",
            talkToHuman: "માનવ સાથે વાત કરો",
            poweredBy: "દ્વારા સંચાલિત",
            privacyPolicy: "ગોપનીયતા નીતિ",
            connecting: "કનેક્ટ થઈ રહ્યું છે...",
            online: "અમે ઓનલાઇન છીએ!",
            offline: "અમે ઓફલાઇન છીએ",
            send: "મોકલો",
            minimize: "નાનું કરો",
            close: "બંધ કરો"
        },
        hi: {
            welcomeMessage: "नमस्ते, मैं सारा हूं, Glamour Luxury Salon की वर्चुअल एजेंट।\nमैं आज आपकी कैसे मदद कर सकती हूं?",
            placeholder: "अपना संदेश टाइप करें...",
            bookMeeting: "मीटिंग बुक करें",
            ourServices: "हमारी सेवाएं",
            careerOpportunities: "करियर के अवसर",
            talkToHuman: "मानव से बात करें",
            poweredBy: "द्वारा संचालित",
            privacyPolicy: "गोपनीयता नीति",
            connecting: "कनेक्ट हो रहा है...",
            online: "हम ऑनलाइन हैं!",
            offline: "हम ऑफलाइन हैं",
            send: "भेजें",
            minimize: "छोटा करें",
            close: "बंद करें"
        }
    };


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
        :root {
            --primary-gradient: #007bff !important;
            --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.20) !important;
            --shadow-2xl: 0 24px 64px rgba(0, 0, 0, 0.24) !important;
            --radius-full: 9999px !important;
            --radius-2xl: 24px !important;
            --space-2xl: 24px !important;
            --space-3xl: 32px !important;
            --transition-spring: 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
        }

        .mobilolite-new-widget {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            width: 430px !important;
            height: 700px !important;
            max-width: 95vw !important;
            max-height: 90vh !important;
            background: #ffffff !important;
            border: 1px solid #e5e7eb !important;
            border-radius: 28px !important;
            overflow: hidden !important;
            box-shadow: var(--shadow-2xl) !important;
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
            background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%) !important;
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
            color: #ffffff !important;
            font-size: 16px !important;
            font-weight: 700 !important;
        }

        .mobilolite-new-user-details p {
            margin: 0 !important;
            color: rgba(255, 255, 255, 0.9) !important;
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
            color: #ffffff !important;
            cursor: pointer !important;
            opacity: 0.9 !important;
            transition: all 0.2s !important;
            border-radius: 8px !important;
            background: rgba(255, 255, 255, 0.2) !important;
            border: 1px solid rgba(255, 255, 255, 0.3) !important;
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
            background: #007bff !important;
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
            background: #007bff !important;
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
            background: #0052cc !important; /* Header Blue */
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
            border-top-color: #0052cc !important; /* Header Blue */
            border-left: 0 !important;
        }

        .mobilolite-new-message-bubble a {
            color: #007bff !important;
            text-decoration: underline !important;
            font-weight: 500 !important;
        }

        .mobilolite-new-message-bubble a:hover {
            color: #0056b3 !important;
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
            gap: 10px !important;
            margin-top: 12px !important;
        }

        .mobilolite-new-option-btn {
            flex: 1 !important;
            min-width: 140px !important;
            padding: 12px 20px !important;
            background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%) !important;
            color: white !important;
            border: none !important;
            border-radius: 10px !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            cursor: pointer !important;
            transition: all 0.3s !important;
            box-shadow: 0 4px 12px rgba(0, 82, 204, 0.25) !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 8px !important;
        }

        .mobilolite-new-option-btn:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(0, 82, 204, 0.35) !important;
            filter: brightness(1.1) !important;
        }

        .mobilolite-new-option-btn:active {
            transform: translateY(0) !important;
        }

        /* Style for message bubbles containing buttons */
        .mobilolite-new-message-bubble:has(.mobilolite-new-options),
        .mobilolite-new-message-bubble:has(.backend-option-btn),
        .mobilolite-new-message-bubble:has(.post-form-action-btn) {
            background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%) !important;
            border: 1px solid #bae6fd !important;
            box-shadow: 0 2px 8px rgba(0, 82, 204, 0.1) !important;
        }

        .mobilolite-new-message-bubble:has(.mobilolite-new-options)::before,
        .mobilolite-new-message-bubble:has(.backend-option-btn)::before,
        .mobilolite-new-message-bubble:has(.post-form-action-btn)::before {
            border-top-color: #f0f9ff !important;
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
            border: 2px solid transparent !important;
            background-image: linear-gradient(white, white), linear-gradient(to right, #1d4ed8, #1e3a8a) !important;
            background-origin: border-box !important;
            background-clip: padding-box, border-box !important;
            border-radius: 24px !important;
            padding: 6px 12px !important;
            transition: all 0.2s !important;
        }

        .mobilolite-new-input-wrapper:focus-within {
            border-color: #007bff !important;
            box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1) !important;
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
            color: #000000 !important;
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
            background: #007bff !important;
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
            color: #0052cc !important;
            text-decoration: none !important;
            font-weight: 600 !important;
        }

        .mobilolite-new-powered-by a:hover {
            text-decoration: underline !important;
            color: #0052cc !important;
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
            background: #e0f2fe !important;
            color: #0369a1 !important;
            font-weight: 600 !important;
        }

        .language-option .flag {
            font-size: 18px !important;
        }

        /* Suggestion Chips */
        .mobilolite-suggestion-chips {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 8px !important;
            margin-top: 12px !important;
            padding: 0 12px !important;
            list-style: none !important;
        }

        .mobilolite-suggestion-chip {
            background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%) !important;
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
            font-weight: 500 !important;
            /* opacity: 0 !important; Removed for debugging */
            /* transform: translateY(10px) !important; Removed for debugging */
            /* animation: chipFadeIn 0.4s ease-out forwards !important; Removed for debugging */
            line-height: 1.2 !important;
            text-decoration: none !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            min-height: auto !important;
            max-height: none !important;
            width: calc(50% - 4px) !important; /* 2 per row */
            max-width: 100% !important;
            vertical-align: baseline !important;
            justify-content: center !important; /* Center content */
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            letter-spacing: normal !important;
            text-transform: none !important;
            white-space: nowrap !important;
            box-shadow: 0 4px 12px rgba(0, 82, 204, 0.25) !important;
        }

        @keyframes chipFadeIn {
            to {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        }

        .mobilolite-suggestion-chip:hover {
            background: linear-gradient(135deg, #003d99 0%, #0080cc 100%) !important;
            color: #ffffff !important;
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(0, 82, 204, 0.35) !important;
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
            color: #007bff !important;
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
            color: #007bff !important;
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
            color: #007bff !important;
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
            border-color: #007bff !important;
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
            border-top: 1px solid #e2e8f0 !important;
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
            background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%) !important;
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
            box-shadow: 0 4px 12px rgba(0, 82, 204, 0.25) !important;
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
            background: linear-gradient(135deg, #003d99 0%, #0080cc 100%) !important;
            color: #ffffff !important;
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(0, 82, 204, 0.35) !important;
        }

        .mobilolite-new-widget.fullscreen .mobilolite-new-option-btn {
            width: calc(25% - 10px) !important; /* 4 per row in fullscreen */
        }

        .mobilolite-new-option-btn:active {
            transform: translateY(0) scale(0.98) !important;
            box-shadow: 0 2px 8px rgba(0, 82, 204, 0.2) !important;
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
            color: #007bff !important;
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
            color: #007bff !important;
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
            background: linear-gradient(135deg, #2563eb, #1d4ed8) !important;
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
            background: linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%) !important;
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
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;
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

        .mobilolite-new-form-input {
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

        .mobilolite-new-form-input:hover {
            border-color: #cbd5e1 !important;
            background: #ffffff !important;
        }

        .mobilolite-new-form-input:focus {
            outline: none !important;
            border-color: #3b82f6 !important;
            background: #ffffff !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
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
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;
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
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;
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
            background: linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%) !important;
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
            background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%) !important;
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
            background: white !important;
            border-radius: 12px !important;
            padding: 8px !important;
            cursor: pointer !important;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
            border: 2px solid transparent !important;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            min-height: 80px !important;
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
            background: linear-gradient(90deg, #0052cc, #00a3ff) !important;
            transform: scaleX(0) !important;
            transition: transform 0.3s ease !important;
        }

        .mobilolite-service-card:hover {
            transform: translateY(-4px) !important;
            border-color: #00a3ff !important;
            box-shadow: 0 8px 24px rgba(0, 82, 204, 0.2) !important;
        }

        .mobilolite-service-card:hover::before {
            transform: scaleX(1) !important;
        }

        .mobilolite-service-icon {
            width: 48px !important;
            height: 48px !important;
            background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%) !important;
            border-radius: 12px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            margin-bottom: 12px !important;
            color: #0052cc !important;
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
            border-color: #00a3ff !important;
            color: #0052cc !important;
        }

        .mobilolite-quick-action-icon {
            width: 32px !important;
            height: 32px !important;
            background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%) !important;
            border-radius: 8px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            color: #0052cc !important;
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
            color: #0052cc !important;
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
            background-image: linear-gradient(white, white), linear-gradient(to right, #1d4ed8, #1e3a8a) !important;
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
            border: 1.5px solid #1d4ed8 !important;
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


        `;
    }

    // Main Widget Class
    class MobiloliteWidgetNew {
        constructor(config = {}) {
            this.config = { ...DEFAULT_CONFIG, ...config };
            this.messages = [];
            this.conversationId = null;
            this.isMinimized = !this.config.autoOpen;
            this.isFullscreen = false;
            this.isDropdownOpen = false;
            this.isProcessing = false;
            this.hasStarted = true;
            this.isProcessing = false;
            this.hasStarted = true;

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

            // Start inactivity timer only if widget is not minimized
            if (!this.isMinimized) {
                this.startInactivityTimer();
            }

            // Apply saved language preference after widget is rendered
            setTimeout(() => {
                this.updateUILanguage();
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
                            <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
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
                {
                    label: 'Book a Meeting',
                    text: 'I want to book a meeting',
                    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
                },
                {
                    label: 'Our Services',
                    text: 'Tell me about your services',
                    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
                },
                {
                    label: 'Career Opportunities',
                    text: 'Show me job openings',
                    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>'
                },
                {
                    label: 'Talk to Human',
                    text: 'Talk to a Human Agent',
                    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>'
                }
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

        init() {
            // Inject model-viewer script for 3D droid
            if (!document.querySelector('script[src*="model-viewer"]')) {
                const script = document.createElement('script');
                script.type = 'module';
                script.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
                document.head.appendChild(script);
            }

            // Inject CSS
            const style = document.createElement('style');
            style.textContent = generateCSS() + `
                .mobilolite-new-mic-btn {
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
                    margin-right: 2px !important;
                    width: 36px !important;
                    height: 36px !important;
                }
                .mobilolite-new-mic-btn:hover {
                    background: #f1f5f9 !important;
                    color: #64748b !important;
                }
                .mobilolite-new-mic-btn.listening {
                    color: #ef4444 !important;
                    background: #fef2f2 !important;
                    animation: mobilolite-pulse-mic 1.5s infinite !important;
                }
                @keyframes mobilolite-pulse-mic {
                    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
                    70% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
                    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
                }
            `;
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

            // Create floating welcome bubble - DISABLED (Replaced by Teaser Widget)
            // this.createWelcomeBubble();

            // Add welcome message
            if (!this.isMinimized) {
                this.addBotMessage(this.config.welcomeMessage).then(() => {
                    this.addSuggestionChips([
                        {
                            label: 'Book a Meeting',
                            text: 'I want to book a meeting',
                            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
                        },
                        {
                            label: 'Our Services',
                            text: 'Tell me about your services',
                            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
                        },
                        {
                            label: 'Career Opportunities',
                            text: 'Show me job openings',
                            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>'
                        },
                        {
                            label: 'Talk to Human',
                            text: 'Talk to a Human Agent',
                            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>'
                        }
                    ]);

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

            // Start inactivity timer if widget is open (not minimized)
            if (!this.isMinimized) {
                // Reset last activity time when widget is first opened
                this.lastActivityTime = Date.now();
                this.startInactivityTimer();
            }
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

                            <img src="/images/logo/s_logo.png" alt="Chat" style="width: 100% !important; height: 100% !important; object-fit: contain; padding: 0;" />
                        </div>
                    </div>
                </div>

                <div class="mobilolite-new-header" onclick="window.mobiloliteWidgetNew.handleHeaderClick(event)">






                    <div class="mobilolite-new-user-info">
                        <div class="mobilolite-new-avatar">
                            <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100% !important; height: 100% !important; border-radius: 50%; object-fit: contain; padding: 0px; background: white;">
                        </div>
                        <div class="mobilolite-new-user-details">
                            <h3>Glamour Luxury Salon</h3>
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
                                <div class="language-option" data-lang="en" onclick="window.mobiloliteWidgetNew.changeLanguage('en')">
                                    <span class="language-flag">EN</span>
                                    <span class="language-name">English</span>
                                </div>
                                <div class="language-option" data-lang="bn" onclick="window.mobiloliteWidgetNew.changeLanguage('bn')">
                                    <span class="language-flag">BN</span>
                                    <span class="language-name">বাংলা</span>
                                </div>
                                <div class="language-option" data-lang="ta" onclick="window.mobiloliteWidgetNew.changeLanguage('ta')">
                                    <span class="language-flag">TA</span>
                                    <span class="language-name">தமிழ்</span>
                                </div>
                                <div class="language-option" data-lang="mr" onclick="window.mobiloliteWidgetNew.changeLanguage('mr')">
                                    <span class="language-flag">MR</span>
                                    <span class="language-name">मराठी</span>
                                </div>
                                <div class="language-option" data-lang="gu" onclick="window.mobiloliteWidgetNew.changeLanguage('gu')">
                                    <span class="language-flag">GU</span>
                                    <span class="language-name">ગુજરાતી</span>
                                </div>
                                <div class="language-option" data-lang="hi" onclick="window.mobiloliteWidgetNew.changeLanguage('hi')">
                                    <span class="language-flag">HI</span>
                                    <span class="language-name">हिंदी</span>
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
                                ${!localStorage.getItem('mobilolite_auth_token') ? `
                                    <div class="mobilolite-new-dropdown-item" onclick="window.mobiloliteWidgetNew.openLoginModal()">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                                        <polyline points="10 17 15 12 10 7"></polyline>
                                        <line x1="15" y1="12" x2="3" y2="12"></line>
                                    </svg>
                                    Login
                                    </div>
                                ` : `
                                    <div class="mobilolite-new-dropdown-item" onclick="window.mobiloliteWidgetNew.handleLogout()">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                        <polyline points="16 17 21 12 16 7"></polyline>
                                        <line x1="21" y1="12" x2="9" y2="12"></line>
                                    </svg>
                                    Logout
                                    </div>
                                    ${localStorage.getItem('mobilolite_user_type') === 'employee' ? `
                                    <a href="#" class="mobilolite-new-dropdown-item" onclick="event.preventDefault(); window.mobiloliteWidgetNew.openPayslipModal()">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                            <polyline points="14 2 14 8 20 8"></polyline>
                                            <line x1="16" y1="13" x2="8" y2="13"></line>
                                            <line x1="16" y1="17" x2="8" y2="17"></line>
                                            <polyline points="10 9 9 9 8 9"></polyline>
                                        </svg>
                                        Payslip
                                    </a>
                                    <a href="#" class="mobilolite-new-dropdown-item" onclick="event.preventDefault(); window.mobiloliteWidgetNew.openExpenseModal()">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <line x1="12" y1="1" x2="12" y2="23"></line>
                                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                                        </svg>
                                        Expenses
                                    </a>
                                    <a href="#" class="mobilolite-new-dropdown-item" onclick="event.preventDefault(); window.mobiloliteWidgetNew.openAssetRequestModal()">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                        </svg>
                                        Asset
                                    </a>
                                    ` : ''}
                                `}
                                ${!this.isAuthenticated ? `
                                <a href="#" class="mobilolite-new-dropdown-item" onclick="event.preventDefault(); window.mobiloliteWidgetNew.sendQuickAction('I looking for a job')">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                    </svg>
                                    Apply Job
                                </a>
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
                    <div class="language-option" data-lang="hi" onclick="window.mobiloliteWidgetNew.changeLanguage('hi')">
                        <span class="flag">HI</span> हिंदी
                    </div>
                    <div class="language-option" data-lang="bn" onclick="window.mobiloliteWidgetNew.changeLanguage('bn')">
                        <span class="flag">BN</span> বাংলা
                    </div>
                    <div class="language-option" data-lang="ta" onclick="window.mobiloliteWidgetNew.changeLanguage('ta')">
                        <span class="flag">TA</span> தமிழ்
                    </div>
                    <div class="language-option" data-lang="mr" onclick="window.mobiloliteWidgetNew.changeLanguage('mr')">
                        <span class="flag">MR</span> मराठी
                    </div>
                    <div class="language-option" data-lang="gu" onclick="window.mobiloliteWidgetNew.changeLanguage('gu')">
                        <span class="flag">GU</span> ગુજરાતી
                    </div>
                </div>
                
                <div class="mobilolite-new-chat-area" onclick="event.stopPropagation()"></div>
                
                <!--Quick Actions for Employees Only-->
                ${localStorage.getItem('mobilolite_auth_token') && localStorage.getItem('mobilolite_user_type') === 'employee' ? `
                    <div class="mobilolite-new-quick-actions">
                        <button class="mobilolite-new-quick-btn" onclick="window.mobiloliteWidgetNew.handleClockInOut()">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <span id="clock-btn-text">${this.isClockedIn ? 'Clock Out' : 'Clock In'}</span>
                        </button>
                        <button class="mobilolite-new-quick-btn" onclick="window.mobiloliteWidgetNew.handleViewAttendance()">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Attendance
                        </button>
                        <button class="mobilolite-new-quick-btn" onclick="window.mobiloliteWidgetNew.handleHelpdeskFlow()">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                                <line x1="12" y1="17" x2="12.01" y2="17"></line>
                            </svg>
                            Helpdesk Ticket
                        </button>
                        <button class="mobilolite-new-quick-btn" onclick="window.mobiloliteWidgetNew.openApplyLeaveModal()">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="12" y1="18" x2="12" y2="12"></line>
                                <line x1="9" y1="15" x2="15" y2="15"></line>
                            </svg>
                            Apply Leave
                        </button>
                    </div>
                ` : ''
                }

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
                        <button class="mobilolite-new-mic-btn" onclick="window.mobiloliteWidgetNew.handleMicClick(this)" title="Speak">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;">
                                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                                <line x1="12" y1="19" x2="12" y2="23"></line>
                                <line x1="8" y1="23" x2="16" y2="23"></line>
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
                        <a href="https://www.Glamour Luxury Salon.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy & Policy</a>
                        <span style="margin: 0 8px; color: #94a3b8;">|</span>
                        <strong>Powered By</strong> <a href="https://converiqo.ai/" target="_blank" rel="noopener noreferrer">Converiqo.ai</a>
                    </div>
                </div>
                
                <!--Service Menu Overlay-->
                <div class="mobilolite-service-menu-overlay" id="mobilolite-service-menu" onclick="event.stopPropagation()">
                    <div class="mobilolite-menu-header">
                        <div class="mobilolite-new-user-info">
                            <div class="mobilolite-new-avatar">
                                <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; border-radius: 50%; object-fit: contain; padding: 0px; background: white;">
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
                        <p class="mobilolite-menu-section-title">Connect</p>
                        <div class="mobilolite-service-grid">
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.sendQuickAction('I want to book a meeting')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                        <line x1="16" y1="2" x2="16" y2="6"></line>
                                        <line x1="8" y1="2" x2="8" y2="6"></line>
                                        <line x1="3" y1="10" x2="21" y2="10"></line>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Book Meeting</p>
                                <p class="mobilolite-service-desc">Schedule a call</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.sendQuickAction('Show me job openings')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Careers</p>
                                <p class="mobilolite-service-desc">Join our team</p>
                            </div>
                        </div>

                        <p class="mobilolite-menu-section-title">Technology Services</p>
                        <div class="mobilolite-service-grid">
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('AI/ML Development')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                                        <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">AI/ML Solutions</p>
                                <p class="mobilolite-service-desc">Intelligent automation</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('Blockchain Development')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="3" y="3" width="7" height="7"></rect>
                                        <rect x="14" y="3" width="7" height="7"></rect>
                                        <rect x="14" y="14" width="7" height="7"></rect>
                                        <rect x="3" y="14" width="7" height="7"></rect>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Blockchain</p>
                                <p class="mobilolite-service-desc">Web3 solutions</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('Web & Mobile App Development')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                                        <line x1="8" y1="21" x2="16" y2="21"></line>
                                        <line x1="12" y1="17" x2="12" y2="21"></line>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Web & Mobile</p>
                                <p class="mobilolite-service-desc">App development</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('Cloud & DevOps')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Cloud & DevOps</p>
                                <p class="mobilolite-service-desc">Infrastructure</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('AR/VR & Metaverse')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"></path>
                                        <circle cx="12" cy="12" r="3"></circle>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">AR/VR</p>
                                <p class="mobilolite-service-desc">Immersive tech</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('IoT & Smart Devices')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="2"></circle>
                                        <path d="M12 1v6m0 6v6M5.93 5.93l4.24 4.24m5.66 5.66l4.24 4.24M1 12h6m6 0h6M5.93 18.07l4.24-4.24m5.66-5.66l4.24-4.24"></path>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">IoT Solutions</p>
                                <p class="mobilolite-service-desc">Smart devices</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('Game Development')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <line x1="6" y1="11" x2="10" y2="11"></line>
                                        <line x1="8" y1="9" x2="8" y2="13"></line>
                                        <line x1="15" y1="12" x2="15.01" y2="12"></line>
                                        <line x1="18" y1="10" x2="18.01" y2="10"></line>
                                        <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"></path>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Game Dev</p>
                                <p class="mobilolite-service-desc">Gaming solutions</p>
                            </div>
                            <div class="mobilolite-service-card" onclick="window.mobiloliteWidgetNew.selectService('Cybersecurity')">
                                <div class="mobilolite-service-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                    </svg>
                                </div>
                                <p class="mobilolite-service-name">Cybersecurity</p>
                                <p class="mobilolite-service-desc">Security services</p>
                            </div>
                        </div>

                        <p class="mobilolite-menu-section-title">Quick Actions</p>
                        <div class="mobilolite-quick-actions-grid">
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.quickAction('chat')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                    </svg>
                                </div>
                                <span>Talk to Agent</span>
                            </button>
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.quickAction('contact')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                </div>
                                <span>Talk to Human</span>
                            </button>
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.quickAction('employee')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                </div>
                                <span>Employee Portal</span>
                            </button>
                            <button class="mobilolite-quick-action-btn" onclick="window.mobiloliteWidgetNew.quickAction('customer')">
                                <div class="mobilolite-quick-action-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                </div>
                                <span>Customer Portal</span>
                            </button>
                        </div>

                        <div class="mobilolite-menu-links">
                            <a href="https://www.Glamour Luxury Salon.com/about-us" target="_blank" class="mobilolite-menu-link">About Us</a>
                            <a href="https://www.Glamour Luxury Salon.com/careers" target="_blank" class="mobilolite-menu-link">Careers</a>
                            <a href="https://www.Glamour Luxury Salon.com/case-studies" target="_blank" class="mobilolite-menu-link">Case Studies</a>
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
                        <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleLogin(event)">
                            <div class="mobilolite-new-form-group">
                                <label class="mobilolite-new-form-label">Login As</label>
                                <div style="display: flex; gap: 20px; margin-top: 8px;">
                                    <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; color: #475569;">
                                        <input type="radio" name="userType" value="customer" style="cursor: pointer; width: 18px; height: 18px;">
                                        <span>Customer</span>
                                    </label>
                                    <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; color: #475569;">
                                        <input type="radio" name="userType" value="employee" checked style="cursor: pointer; width: 18px; height: 18px;">
                                        <span>Employee</span>
                                    </label>
                                </div>
                            </div>
                            <div class="mobilolite-new-form-group">
                                <label class="mobilolite-new-form-label">Email</label>
                                <input type="email" id="mobilolite-login-email" class="mobilolite-new-form-input" placeholder="Enter your email" required oninput="window.mobiloliteWidgetNew.validateLoginForm()">
                            </div>
                            <div class="mobilolite-new-form-group">
                                <label class="mobilolite-new-form-label">Password</label>
                                <div class="mobilolite-new-password-wrapper">
                                    <input type="password" id="mobilolite-login-password" class="mobilolite-new-form-input" placeholder="Enter your password" required style="padding-right: 40px;" oninput="window.mobiloliteWidgetNew.validateLoginForm()">
                                    <button type="button" class="mobilolite-new-password-toggle" onclick="window.mobiloliteWidgetNew.togglePasswordVisibility()">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="eye-icon">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="eye-off-icon" style="display: none;">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                            <line x1="1" y1="1" x2="23" y2="23"></line>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <button type="submit" id="mobilolite-login-btn" class="mobilolite-new-btn-primary" disabled>Login</button>
                        </form>
                    </div>
                </div>

                <!--Apply Leave Modal--> 
                <div class="mobilolite-leave-modal-overlay" id="mobilolite-leave-modal" onclick="window.mobiloliteWidgetNew.closeApplyLeaveModal()">
                    <div class="mobilolite-leave-modal" onclick="event.stopPropagation()">
                        <div class="mobilolite-leave-modal-header">
                            <h3 class="mobilolite-leave-modal-title">Apply for Leave</h3>
                            <button class="mobilolite-leave-modal-close" onclick="window.mobiloliteWidgetNew.closeApplyLeaveModal()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                        <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleApplyLeaveSubmit(event)">
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Leave Type <span style="color: red;">*</span></label>
                                <select class="mobilolite-leave-form-select" name="type" required onchange="window.mobiloliteWidgetNew.validateLeaveForm()">
                                    <option value="" disabled selected>Select leave type</option>
                                    <option value="Annual Leave">Annual Leave</option>
                                    <option value="Sick Leave">Sick Leave</option>
                                    <option value="Casual Leave">Casual Leave</option>
                                    <option value="Emergency Leave">Emergency Leave</option>
                                    <option value="Maternity Leave">Maternity Leave</option>
                                    <option value="Paternity Leave">Paternity Leave</option>
                                </select>
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Start Date <span style="color: red;">*</span></label>
                                <input type="date" class="mobilolite-leave-form-input" name="start" required onclick="try{this.showPicker()}catch(e){}" onchange="window.mobiloliteWidgetNew.validateLeaveForm()" min="${new Date().toISOString().split('T')[0]}">
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">End Date <span style="color: red;">*</span></label>
                                <input type="date" class="mobilolite-leave-form-input" name="end" required onclick="try{this.showPicker()}catch(e){}" onchange="window.mobiloliteWidgetNew.validateLeaveForm()" min="${new Date().toISOString().split('T')[0]}">
                            </div>
                            <div class="mobilolite-leave-duration-error" id="leave-duration-error">
                                ⚠️ Annual Leave cannot exceed 15 days
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Reason <span style="color: red;">*</span></label>
                                <textarea class="mobilolite-leave-form-textarea" name="reason" placeholder="Please provide a reason for your leave" required maxlength="200" oninput="window.mobiloliteWidgetNew.updateLeaveReasonCounter(this); window.mobiloliteWidgetNew.validateLeaveForm();"></textarea>
                                <div class="mobilolite-new-char-counter" id="leave-reason-counter" style="margin-top: 4px;">
                                    0 / 200
                                </div>
                            </div>
                            <button type="submit" class="mobilolite-leave-btn-primary" id="leave-submit-btn" disabled>Submit Application</button>
                        </form>
                    </div>
                </div>

                <!--Asset Request Modal-- >
                <div class="mobilolite-leave-modal-overlay" id="mobilolite-asset-modal" onclick="window.mobiloliteWidgetNew.closeAssetRequestModal()">
                    <div class="mobilolite-leave-modal" onclick="event.stopPropagation()">
                        <div class="mobilolite-leave-modal-header">
                            <h3 class="mobilolite-leave-modal-title">Request Asset</h3>
                            <button class="mobilolite-leave-modal-close" onclick="window.mobiloliteWidgetNew.closeAssetRequestModal()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                        <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleAssetRequestSubmit(event)">
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Asset Type <span style="color: red;">*</span></label>
                                <select class="mobilolite-leave-form-select" name="assetType" required onchange="window.mobiloliteWidgetNew.validateAssetForm()">
                                    <option value="" disabled selected>Select asset type</option>
                                    <option value="Hardware">Hardware</option>
                                    <option value="Software">Software</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Asset Name <span style="color: red;">*</span></label>
                                <input type="text" class="mobilolite-leave-form-input" name="assetName" placeholder="e.g., Laptop, Monitor, MS Office License" required oninput="window.mobiloliteWidgetNew.validateAssetForm()">
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Justification <span style="color: red;">*</span></label>
                                <textarea class="mobilolite-leave-form-textarea" name="justification" placeholder="Please provide a reason for this asset request" required rows="4" maxlength="200" oninput="window.mobiloliteWidgetNew.updateAssetJustificationCounter(this); window.mobiloliteWidgetNew.validateAssetForm();"></textarea>
                                <div class="mobilolite-new-char-counter" id="asset-justification-counter" style="margin-top: 4px;">
                                    0 / 200
                                </div>
                            </div>
                            <button type="submit" class="mobilolite-leave-btn-primary" id="asset-submit-btn" disabled>Submit Request</button>
                        </form>
                    </div>
                </div>

                <!--Expense Modal-- >
                <div class="mobilolite-leave-modal-overlay" id="mobilolite-expense-modal" onclick="window.mobiloliteWidgetNew.closeExpenseModal()">
                    <div class="mobilolite-leave-modal" onclick="event.stopPropagation()">
                        <div class="mobilolite-leave-modal-header">
                            <h3 class="mobilolite-leave-modal-title">Submit Expense</h3>
                            <button class="mobilolite-leave-modal-close" onclick="window.mobiloliteWidgetNew.closeExpenseModal()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                        <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleExpenseSubmit(event)">
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Title <span style="color: red;">*</span></label>
                                <input type="text" class="mobilolite-leave-form-input" name="title" placeholder="e.g., Client Meeting Lunch" required maxlength="200" oninput="window.mobiloliteWidgetNew.updateExpenseTitleCounter(this); window.mobiloliteWidgetNew.validateExpenseForm();">
                                <div class="mobilolite-new-char-counter" id="expense-title-counter" style="margin-top: 4px;">
                                    0 / 200
                                </div>
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Category <span style="color: red;">*</span></label>
                                <select class="mobilolite-leave-form-select" name="category" required onchange="window.mobiloliteWidgetNew.validateExpenseForm()">
                                    <option value="" disabled selected>Select category</option>
                                    <option value="Meal">Meal</option>
                                    <option value="Travel">Travel</option>
                                    <option value="Accommodation">Accommodation</option>
                                    <option value="Office Supplies">Office Supplies</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Amount <span style="color: red;">*</span></label>
                                <input type="number" class="mobilolite-leave-form-input" name="amount" placeholder="0.00" step="0.01" min="0" required oninput="window.mobiloliteWidgetNew.validateExpenseForm()">
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Currency <span style="color: red;">*</span></label>
                                <select class="mobilolite-leave-form-select" name="currency" required onchange="window.mobiloliteWidgetNew.validateExpenseForm()">
                                    <option value="" disabled selected>Select currency</option>
                                    <option value="INR" selected>INR</option>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                </select>
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Date <span style="color: red;">*</span></label>
                                <input type="date" class="mobilolite-leave-form-input" name="date" required onclick="try{this.showPicker()}catch(e){}" onchange="window.mobiloliteWidgetNew.validateExpenseForm()" min="${new Date().toISOString().split('T')[0]}">
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Description <span style="color: red;">*</span></label>
                                <textarea class="mobilolite-leave-form-textarea" name="description" placeholder="Provide details about this expense" required rows="3" maxlength="200" oninput="window.mobiloliteWidgetNew.updateExpenseDescriptionCounter(this); window.mobiloliteWidgetNew.validateExpenseForm();"></textarea>
                                <div class="mobilolite-new-char-counter" id="expense-description-counter" style="margin-top: 4px;">
                                    0 / 200
                                </div>
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Receipt (Optional)</label>
                                <input type="file" class="mobilolite-leave-form-input" name="receipt" accept="image/*,.pdf">
                            </div>
                            <button type="submit" class="mobilolite-leave-btn-primary" id="expense-submit-btn" disabled>Submit Expense</button>
                        </form>
                    </div>
                </div>

                <!--Payslip Request Modal-- >
                <div class="mobilolite-leave-modal-overlay" id="mobilolite-payslip-modal" onclick="window.mobiloliteWidgetNew.closePayslipModal()">
                    <div class="mobilolite-leave-modal" onclick="event.stopPropagation()">
                        <div class="mobilolite-leave-modal-header">
                            <h3 class="mobilolite-leave-modal-title">Request Payslip</h3>
                            <button class="mobilolite-leave-modal-close" onclick="window.mobiloliteWidgetNew.closePayslipModal()">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                        <form onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handlePayslipRequest(event)">
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Month <span style="color: red;">*</span></label>
                                <select class="mobilolite-leave-form-select" name="month" required>
                                    <option value="" disabled selected>Select month</option>
                                    <option value="01">January</option>
                                    <option value="02">February</option>
                                    <option value="03">March</option>
                                    <option value="04">April</option>
                                    <option value="05">May</option>
                                    <option value="06">June</option>
                                    <option value="07">July</option>
                                    <option value="08">August</option>
                                    <option value="09">September</option>
                                    <option value="10">October</option>
                                    <option value="11">November</option>
                                    <option value="12">December</option>
                                </select>
                            </div>
                            <div class="mobilolite-leave-form-group">
                                <label class="mobilolite-leave-form-label">Year <span style="color: red;">*</span></label>
                                <select class="mobilolite-leave-form-select" name="year" required>
                                    <option value="" disabled selected>Select year</option>
                                </select>
                            </div>
                            <button type="submit" class="mobilolite-leave-btn-primary">Request Payslip</button>
                        </form>
                    </div>
                </div>

                <!--Book Meeting Modal-->
                <div class="mobilolite-leave-modal-overlay" id="mobilolite-book-meeting-modal" onclick="window.mobiloliteWidgetNew.closeBookMeetingModal()">
                    <div class="mobilolite-leave-modal" onclick="event.stopPropagation()" style="max-width: 400px !important;">
                        <div class="mobilolite-leave-modal-header">
                            <div style="display: flex; align-items: center; gap: 10px;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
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
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Name <span style="color: #ef4444;">*</span></label>
                                <input type="text" class="mobilolite-leave-form-input" name="name" placeholder="Enter your full name" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Email <span style="color: #ef4444;">*</span></label>
                                <input type="email" class="mobilolite-leave-form-input" name="email" placeholder="your.email@example.com" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Phone <span style="color: #ef4444;">*</span></label>
                                <input type="tel" class="mobilolite-leave-form-input" name="phone" placeholder="+1 (555) 123-4567" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 18px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Company <span style="color: #ef4444;">*</span></label>
                                <input type="text" class="mobilolite-leave-form-input" name="company" placeholder="Your company name" required oninput="window.mobiloliteWidgetNew.validateBookMeetingForm()" style="padding: 12px 14px; font-size: 14px;">
                            </div>
                            <div class="mobilolite-leave-form-group" style="margin-bottom: 20px;">
                                <label class="mobilolite-leave-form-label" style="text-transform: none; font-size: 13px; font-weight: 500; color: #334155; margin-bottom: 8px;">Additional Message <span style="color: #64748b; font-weight: 400; font-size: 11px;">(Optional)</span></label>
                                <textarea class="mobilolite-leave-form-textarea" name="message" placeholder="Tell us about your project or any specific requirements..." rows="4" maxlength="500" oninput="window.mobiloliteWidgetNew.updateBookMeetingMessageCounter(this);" style="padding: 12px 14px; font-size: 14px; resize: vertical; min-height: 80px;"></textarea>
                                <div class="mobilolite-new-char-counter" id="book-meeting-message-counter" style="margin-top: 6px; text-align: right; font-size: 11px; color: #94a3b8;">
                                    0 / 500
                                </div>
                            </div>
                            <button type="submit" class="mobilolite-leave-btn-primary" id="book-meeting-submit-btn" disabled style="margin-top: 8px; padding: 14px; font-size: 15px; font-weight: 600; letter-spacing: 0.3px;">Schedule Meeting</button>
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
                'AI/ML Development': 'Tell me about your AI/ML development services',
                'Blockchain Development': 'I\'m interested in blockchain solutions',
                'Web & Mobile App Development': 'Tell me about web and mobile app development',
                'Cloud & DevOps': 'I want to know about cloud and DevOps services',
                'AR/VR & Metaverse': 'Tell me about AR/VR and metaverse solutions',
                'IoT & Smart Devices': 'I\'m interested in IoT and smart device solutions',
                'Game Development': 'Tell me about game development services',
                'Cybersecurity': 'I want to know about cybersecurity services'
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
            } else if (action === 'employee' || action === 'customer') {
                // Open login modal for employee or customer portal
                this.openLoginModal();
            } else if (action === 'payslip') {
                this.openPayslipModal();
            } else if (action === 'leave' || action === 'apply_leave') {
                this.openApplyLeaveModal();
            } else if (action === 'expense' || action === 'expenses') {
                this.openExpenseModal();
            } else if (action === 'asset' || action === 'assets') {
                this.openAssetRequestModal();
            } else if (action === 'helpdesk' || action === 'ticket') {
                this.handleHelpdeskFlow();
            }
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

        openLoginModal() {
            console.log('openLoginModal called');
            this.closeDropdown();
            const modal = this.container.querySelector('#mobilolite-login-modal');
            console.log('Modal element:', modal);
            if (modal) {
                console.log('Adding show class to modal');
                modal.classList.add('show');
            } else {
                console.error('Login modal not found in DOM!');
            }
        }

        closeLoginModal() {
            const modal = this.container.querySelector('#mobilolite-login-modal');
            if (modal) {
                modal.classList.remove('show');
            }
        }

        async handleLogin(event) {
            event.preventDefault();
            const form = event.target;
            console.log('Login form submitted');

            const emailInput = form.querySelector('input[type="email"]');
            // Try multiple selectors for password to be safe
            const passwordInput = form.querySelector('.mobilolite-new-password-wrapper input') ||
                form.querySelector('input[type="password"]') ||
                form.querySelector('input[placeholder*="password"]');

            // Get selected user type
            const userTypeInput = form.querySelector('input[name="userType"]:checked');
            const userType = userTypeInput ? userTypeInput.value : 'employee';

            if (!emailInput) {
                console.error('Email input not found');
                return;
            }
            if (!passwordInput) {
                console.error('Password input not found');
                alert('Internal Error: Could not find password field. Please refresh and try again.');
                return;
            }

            const btn = form.querySelector('button[type="submit"]');
            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            if (!email || !password) return;

            const originalText = btn.textContent;
            btn.textContent = 'Logging in...';
            btn.disabled = true;

            try {
                const response = await fetch('http://127.0.0.1:8000/login', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password,
                        user_type: userType
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    console.log('Login successful:', data);
                    // Store token if needed
                    if (data.token) {
                        localStorage.setItem('mobilolite_auth_token', data.token);
                        localStorage.setItem('mobilolite_user_type', userType);

                        let completeUserData = { ...data };

                        // Fetch employee data only for employees
                        if (userType === 'employee') {
                            // Fetch complete employee data from employees API
                            const employeeData = await this.fetchEmployeeData(email, data.token);

                            // Merge login data with employee data
                            completeUserData = {
                                ...data,
                                ...employeeData
                            };

                            // Also store individual fields for easy access
                            if (employeeData) {
                                if (employeeData.emp_id) localStorage.setItem('employeeCode', employeeData.emp_id);
                                if (employeeData.full_name) localStorage.setItem('full_name', employeeData.full_name);
                                if (employeeData.department) localStorage.setItem('department', employeeData.department);
                                if (employeeData.phone) localStorage.setItem('phone', employeeData.phone);
                                if (employeeData.email) localStorage.setItem('email', employeeData.email);
                            }

                            // Check attendance status after login to update clock-in/out button
                            await this.checkAttendanceStatus();
                        } else {
                            // For customers, just store basic info
                            localStorage.setItem('email', email);
                        }

                        // Store complete user data
                        localStorage.setItem('mobilolite_user_details', JSON.stringify(completeUserData));

                        this.isAuthenticated = true;
                        // Re-render to update dropdown
                        this.render();
                        // Re-open chat if it was closed by render
                        this.container.classList.remove('not-started');

                        // Get employee name for personalized welcome message
                        const employeeName = completeUserData.full_name || completeUserData.name || 'User';

                        this.closeLoginModal();
                        this.addBotMessage(`Login successful! Welcome back, ${employeeName}.`);
                    } else {
                        // No token received
                        this.closeLoginModal();
                        this.addBotMessage(`Login successful! Welcome back.`);
                    }

                    // Clear inputs
                    emailInput.value = '';
                    passwordInput.value = '';
                } else {
                    console.error('Login failed:', data);

                    // Provide user-friendly error messages
                    let errorMessage = 'Unable to login. ';

                    if (data.message) {
                        const msg = data.message.toLowerCase();
                        if (msg.includes('credential') || msg.includes('password') || msg.includes('invalid')) {
                            errorMessage = 'Invalid email or password. Please check your credentials and try again.';
                        } else if (msg.includes('not found') || msg.includes('user')) {
                            errorMessage = 'Account not found. Please check your email address or contact support.';
                        } else if (msg.includes('blocked') || msg.includes('disabled')) {
                            errorMessage = 'Your account has been disabled. Please contact support for assistance.';
                        } else {
                            errorMessage += data.message;
                        }
                    } else {
                        errorMessage = 'Login failed. Please check your email and password, then try again.';
                    }

                    alert(errorMessage);
                }
            } catch (error) {
                console.error('Login error:', error);
                alert('Unable to connect to the server. Please check your internet connection and try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        async fetchEmployeeData(email, token) {
            try {
                console.log('Fetching employee data for:', email);

                // Query employees API with email parameter
                const response = await fetch(`http://127.0.0.1:8000/api/v1/employees/?email=${encodeURIComponent(email)}&page=1&size=10`, {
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
                const response = await fetch('http://127.0.0.1:8000/logout', {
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
                    const response = await fetch(`http://127.0.0.1:8000/api/v1/attendance/clock-in?email=${encodeURIComponent(email)}`, {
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
                    const response = await fetch(`http://127.0.0.1:8000/api/v1/attendance/clock-out?email=${encodeURIComponent(email)}`, {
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

                const response = await fetch(`http://127.0.0.1:8000/api/v1/attendance?email=${encodeURIComponent(email)}`, {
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
                const response = await fetch(`http://127.0.0.1:8000/api/v1/attendance?email=${encodeURIComponent(email)}`, {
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
            // Check auth
            const token = localStorage.getItem('mobilolite_auth_token');
            if (!token) {
                this.addBotMessage('Please login first to access the helpdesk.');
                this.openLoginModal();
                return;
            }

            this.addBotMessage('Fetching helpdesk categories...');

            try {
                const response = await fetch('http://127.0.0.1:8000/api/v1/helpdesk/employee/options', {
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


        handleContactUs() {
            // Close the dropdown menu
            this.closeDropdown();

            // Trigger the "I want to talk to human" message
            // This will activate the existing human handoff flow
            this.sendQuickAction('Talk to Human');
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
                const response = await fetch('http://127.0.0.1:8000/api/v1/ess-portal/assets', {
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
                const response = await fetch('http://127.0.0.1:8000/api/v1/ess-portal/expenses', {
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

        showEngagementMessage() {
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
                    <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble">
                        <p style="margin: 0 0 0 0; font-size: 14px; color: #1e293b; line-height: 1.5;">Just checking — are you still there? Tap <strong>Contact Sales</strong> to talk to our team, or <strong>Have more questions?</strong> to continue chatting.</p>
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
                <span>Contact Sales</span>
            `;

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
                <span>Have more questions?</span>
            `;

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

            // Add user message
            this.addUserMessage('Contact Sales');

            // Show contact us form
            setTimeout(() => {
                this.showContactUsFormInChat();
            }, 300);
        }

        handleMoreQuestions() {
            // Reset timer
            this.resetInactivityTimer();

            // Remove suggestion chips
            const chips = this.container.querySelectorAll('.mobilolite-suggestion-chips');
            chips.forEach(chip => chip.remove());

            // Add user message
            this.addUserMessage('Have more questions?');

            // Show a helpful message
            setTimeout(() => {
                this.addBotMessage('Of course! I\'m here to help. What would you like to know? Feel free to ask me anything about our services, products, or how we can assist you.');
            }, 300);
        }

        async openBookMeetingModal() {
            this.closeDropdown();

            // Reset inactivity timer
            this.resetInactivityTimer();

            // Step 1: Add user message to chat
            const message = 'I want to book a meeting';
            this.addUserMessage(message);

            // Step 2: Send to /conversation endpoint with flag indicating widget will show form
            this.showTyping();

            try {
                // Pass flag telling backend not to start lead form - widget will handle it
                const response = await this.sendToConversation(message, {
                    widget_form_follows: true,
                    form_type: 'booking'
                });
                this.hideTyping();

                // Step 3: Display bot response if any
                if (response?.response) {
                    await this.addBotMessage(response.response);
                }
            } catch (error) {
                this.hideTyping();
                console.error('Error sending book meeting intent:', error);
                // Continue to show form even if API call fails
            }

            // Step 4: Show the booking form in chat
            setTimeout(() => {
                this.showBookMeetingFormInChat();
            }, 500);
        }

        showBookMeetingFormInChat() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Create message element
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const isFullscreen = this.isFullscreen || this.container.classList.contains('fullscreen');
            const formMaxWidth = isFullscreen ? '90%' : '50%';

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width: 100% !important; overflow: visible !important; display: flex !important; justify-content: center !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width: ${formMaxWidth} !important; width: auto !important; padding: 0 !important; min-width: 250px !important; display: block !important; margin-left: 0 !important; margin-right: 0 !important;">
                        <div style="background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%); border-radius: 18px; padding: 20px 18px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); width: 100%; box-sizing: border-box; max-width: 100%; overflow: hidden;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 2px solid #e2e8f0;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3); flex-shrink: 0;">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                        <line x1="16" y1="2" x2="16" y2="6"></line>
                                        <line x1="8" y1="2" x2="8" y2="6"></line>
                                        <line x1="3" y1="10" x2="21" y2="10"></line>
                                    </svg>
                                </div>
                                <div style="flex: 1; min-width: 0;">
                                    <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; line-height: 1.3;">Book a Meeting</h3>
                                    <p style="margin: 3px 0 0 0; font-size: 12px; color: #64748b; font-weight: 400; line-height: 1.4;">Fill in your details to schedule a call</p>
                                </div>
                            </div>
                            <form id="book-meeting-chat-form" onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleBookMeetingSubmitFromChat(event)" style="margin: 0; width: 100%; box-sizing: border-box;">
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Name <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="name" placeholder="Enter your full name" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Email <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="email" name="email" placeholder="your.email@example.com" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Phone <span style="color: #64748b; font-weight: 400; font-size: 11px; margin-left: 4px;">(Optional)</span></label>
                                    <input type="tel" name="phone" placeholder="+1 (555) 123-4567" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Company <span style="color: #64748b; font-weight: 400; font-size: 11px; margin-left: 4px;">(Optional)</span></label>
                                    <input type="text" name="company" placeholder="Your company name" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);">
                                </div>
                                <div style="margin-bottom: 18px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Additional Message <span style="color: #64748b; font-weight: 400; font-size: 11px; margin-left: 4px;">(Optional)</span></label>
                                    <textarea name="message" placeholder="Tell us about your project or any specific requirements..." rows="3" maxlength="500" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; resize: vertical; min-height: 75px; font-family: inherit; transition: all 0.2s; line-height: 1.5; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';" oninput="const counter = this.parentElement.querySelector('.char-counter'); if(counter) counter.textContent = this.value.length + ' / 500';"></textarea>
                                    <div class="char-counter" style="margin-top: 6px; text-align: right; font-size: 11px; color: #94a3b8; font-weight: 500;">0 / 500</div>
                                </div>
                                <button type="submit" disabled style="width: 100%; padding: 12px 18px; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: not-allowed; transition: all 0.3s; box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25); letter-spacing: 0.3px; text-transform: none; margin-top: 4px; box-sizing: border-box; opacity: 0.5;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(37, 99, 235, 0.35)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 14px rgba(37, 99, 235, 0.25)';" onmousedown="this.style.transform='translateY(0)';" onmouseup="this.style.transform='translateY(-2px)';">Schedule Meeting</button>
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

            // Save to messages array
            this.messages.push({
                sender: 'bot',
                message: 'Book a Meeting Form',
                timestamp: timestamp,
                isForm: true
            });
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
            const formMaxWidth = isFullscreen ? '90%' : '85%';

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width: 100% !important; overflow: visible !important; display: flex !important; justify-content: center !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width: ${formMaxWidth} !important; width: auto !important; padding: 0 !important; min-width: 300px !important; display: block !important; margin-left: 0 !important; margin-right: 0 !important;">
                        <div style="background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%); border-radius: 18px; padding: 20px 18px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); width: 100%; box-sizing: border-box; max-width: 100%; overflow: hidden;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 2px solid #e2e8f0;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3); flex-shrink: 0;">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                </div>
                                <div style="flex: 1; min-width: 0;">
                                    <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; line-height: 1.3;">Job Application</h3>
                                    <p style="margin: 3px 0 0 0; font-size: 12px; color: #64748b; font-weight: 400; line-height: 1.4;">Fill in your details to apply${jobTitle ? ` for ${jobTitle}` : ''}</p>
                                </div>
                            </div>
                            <form id="job-application-chat-form" onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleJobApplicationSubmitFromChat(event)" style="margin: 0; width: 100%; box-sizing: border-box;">
                                ${jobId ? `<input type="hidden" name="job_id" value="${jobId}">` : ''}
                                ${jobTitle ? `<input type="hidden" name="job_title" value="${jobTitle}">` : ''}
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Full Name <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="name" placeholder="Enter your full name" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Email <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="email" name="email" placeholder="your.email@example.com" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Phone <span style="color: #64748b; font-weight: 400; font-size: 11px; margin-left: 4px;">(Optional)</span></label>
                                    <input type="tel" name="phone" placeholder="+1 (555) 123-4567" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Job Position <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="job_position" placeholder="${jobTitle || 'e.g., Python Developer'}" value="${jobTitle || ''}" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.background='#ffffff'; this.style.boxShadow='none'; window.mobiloliteWidgetNew.validateInput(this);" oninput="window.mobiloliteWidgetNew.checkFormValidity(this.form)">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Resume <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <div style="position: relative; border: 2px solid #e2e8f0; border-radius: 8px; background: #ffffff; transition: all 0.2s; min-height: 42px; display: flex; align-items: center;" id="resume-upload-container" onmouseover="const input = this.querySelector('input[type=file]'); if(!input.files || !input.files[0]) { this.style.borderColor='#10b981'; }" onmouseout="const input = this.querySelector('input[type=file]'); if(!input.files || !input.files[0]) { this.style.borderColor='#e2e8f0'; }">
                                        <input type="file" name="resume" id="job-resume-input" accept=".pdf,.doc,.docx" required style="position: absolute; width: 100%; height: 100%; top: 0; left: 0; opacity: 0; cursor: pointer; z-index: 2;" onchange="const container = this.parentElement; const display = container.querySelector('.file-display'); if(this.files && this.files[0]) { const fileName = this.files[0].name.length > 40 ? this.files[0].name.substring(0, 37) + '...' : this.files[0].name; display.innerHTML = '<span style=\\'color: #10b981; font-weight: 500; display: flex; align-items: center; gap: 8px;\\'><svg width=\\'16\\' height=\\'16\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\'><path d=\\'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\'></path><polyline points=\\'17 8 12 3 7 8\\'></polyline><line x1=\\'12\\' y1=\\'3\\' x2=\\'12\\' y2=\\'15\\'></line></svg>' + fileName + '</span>'; container.style.borderColor='#10b981'; } else { display.innerHTML = '<span style=\\'color: #64748b;\\'>Choose file (PDF, DOC, DOCX)</span>'; container.style.borderColor='#e2e8f0'; } window.mobiloliteWidgetNew.checkFormValidity(this.form);" onfocus="this.parentElement.style.borderColor='#10b981'; this.parentElement.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="const container = this.parentElement; const input = container.querySelector('input[type=file]'); if(!input.files || !input.files[0]) { container.style.borderColor='#e2e8f0'; } container.style.boxShadow='none';">
                                        <div class="file-display" style="padding: 10px 12px; color: #64748b; font-size: 13px; width: 100%; box-sizing: border-box;">
                                            <span>Choose file (PDF, DOC, DOCX)</span>
                                        </div>
                                    </div>
                                </div>
                                <div style="margin-bottom: 18px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Cover Letter <span style="color: #64748b; font-weight: 400; font-size: 11px; margin-left: 4px;">(Optional)</span></label>
                                    <textarea name="cover_letter" placeholder="Tell us why you're interested in this position..." rows="3" maxlength="1000" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; resize: vertical; min-height: 75px; font-family: inherit; transition: all 0.2s; line-height: 1.5; max-width: 100%;" onfocus="this.style.borderColor='#10b981'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(16, 185, 129, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';" oninput="const counter = this.parentElement.querySelector('.char-counter'); if(counter) counter.textContent = this.value.length + ' / 1000';"></textarea>
                                    <div class="char-counter" style="margin-top: 6px; text-align: right; font-size: 11px; color: #94a3b8; font-weight: 500;">0 / 1000</div>
                                </div>
                                <button type="submit" disabled style="width: 100%; padding: 12px 18px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: not-allowed; transition: all 0.3s; box-shadow: 0 4px 14px rgba(16, 185, 129, 0.25); letter-spacing: 0.3px; text-transform: none; margin-top: 4px; box-sizing: border-box; opacity: 0.5;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(16, 185, 129, 0.35)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 14px rgba(16, 185, 129, 0.25)';" onmousedown="this.style.transform='translateY(0)';" onmouseup="this.style.transform='translateY(-2px)';">Submit Application</button>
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

        showContactUsFormInChat() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Create message element
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const isFullscreen = this.isFullscreen || this.container.classList.contains('fullscreen');
            const formMaxWidth = isFullscreen ? '90%' : '50%';

            // Add data attribute for CSS targeting
            messageEl.setAttribute('data-form-type', 'contact-us');
            if (isFullscreen) {
                messageEl.setAttribute('data-fullscreen', 'true');
            }

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content" style="max-width: 100% !important; overflow: visible !important; display: flex !important; justify-content: center !important;">
                    <div class="mobilolite-new-message-bubble" style="max-width: ${formMaxWidth} !important; width: auto !important; padding: 0 !important; min-width: 250px !important; display: block !important; margin-left: 0 !important; margin-right: 0 !important;">
                        <div style="background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%); border-radius: 18px; padding: 20px 18px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); width: 100%; box-sizing: border-box; max-width: 100%; overflow: hidden;">
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 2px solid #e2e8f0;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3); flex-shrink: 0;">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                    </svg>
                                </div>
                                <div style="flex: 1; min-width: 0;">
                                    <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; line-height: 1.3;">Contact Us</h3>
                                    <p style="margin: 3px 0 0 0; font-size: 12px; color: #64748b; font-weight: 400; line-height: 1.4;">Get in touch with our team</p>
                                </div>
                            </div>
                            <form id="contact-us-chat-form" onsubmit="event.preventDefault(); window.mobiloliteWidgetNew.handleContactUsSubmitFromChat(event)" style="margin: 0; width: 100%; box-sizing: border-box;">
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Name <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="name" placeholder="Enter your full name" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Email <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="email" name="email" placeholder="your.email@example.com" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Phone <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="tel" name="phone" placeholder="+1 (555) 123-4567" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Company <span style="color: #64748b; font-weight: 400; font-size: 11px; margin-left: 4px;">(Optional)</span></label>
                                    <input type="text" name="company" placeholder="Your company name" style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';">
                                </div>
                                <div style="margin-bottom: 16px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Subject <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <input type="text" name="subject" placeholder="What is this regarding?" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; transition: all 0.2s; font-family: inherit; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';">
                                </div>
                                <div style="margin-bottom: 18px;">
                                    <label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 6px; letter-spacing: 0.2px;">Message <span style="color: #ef4444; font-weight: 700;">*</span></label>
                                    <textarea name="message" placeholder="Tell us how we can help you..." rows="4" maxlength="1000" required style="width: 100%; padding: 10px 12px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 13px; box-sizing: border-box; background: #ffffff; color: #1e293b; resize: vertical; min-height: 90px; font-family: inherit; transition: all 0.2s; line-height: 1.5; max-width: 100%;" onfocus="this.style.borderColor='#3b82f6'; this.style.background='#f8fafc'; this.style.boxShadow='0 0 0 3px rgba(59, 130, 246, 0.1)';" onblur="this.style.borderColor='#e2e8f0'; this.style.background='#ffffff'; this.style.boxShadow='none';" oninput="const counter = this.parentElement.querySelector('.char-counter'); if(counter) counter.textContent = this.value.length + ' / 1000';"></textarea>
                                    <div class="char-counter" style="margin-top: 6px; text-align: right; font-size: 11px; color: #94a3b8; font-weight: 500;">0 / 1000</div>
                                </div>
                                <button type="submit" style="width: 100%; padding: 12px 18px; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25); letter-spacing: 0.3px; text-transform: none; margin-top: 4px; box-sizing: border-box;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(37, 99, 235, 0.35)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 14px rgba(37, 99, 235, 0.25)';" onmousedown="this.style.transform='translateY(0)';" onmouseup="this.style.transform='translateY(-2px)';">Send Message</button>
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

            // Save to messages array
            this.messages.push({
                sender: 'bot',
                message: 'Contact Us Form',
                timestamp: timestamp,
                isForm: true,
                formType: 'contact_us'
            });
        }

        showServiceOptionsInChat() {
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) return;

            // Create message element
            const messageEl = document.createElement('div');
            messageEl.className = 'mobilolite-new-message';

            const timestamp = new Date().toISOString();
            const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const services = [
                { name: 'AI & ML Development', icon: '🤖', desc: 'Intelligent automation' },
                { name: 'Web & Mobile App Development', icon: '📱', desc: 'App development' },
                { name: 'Blockchain Development', icon: '⛓️', desc: 'Web3 solutions' },
                { name: 'Cloud & DevOps', icon: '☁️', desc: 'Infrastructure' },
                { name: 'Cybersecurity', icon: '🔒', desc: 'Security services' },
                { name: 'IoT & Smart Devices', icon: '🌐', desc: 'Smart devices' },
                { name: 'AR/VR & Metaverse Development', icon: '🥽', desc: 'Immersive tech' },
                { name: 'Game Development', icon: '🎮', desc: 'Gaming solutions' }
            ];

            const servicesHtml = services.map(service => {
                // Escape single quotes and special characters for onclick attribute
                const escapedName = service.name.replace(/'/g, "\\'").replace(/&/g, '&amp;');
                return `
                <div class="mobilolite-service-card" data-service-name="${service.name.replace(/"/g, '&quot;')}" style="cursor: pointer; padding: 8px; border: 1px solid #e2e8f0; border-radius: 8px; background: white; transition: all 0.2s; text-align: center;" onmouseover="this.style.borderColor='#3b82f6'; this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(59, 130, 246, 0.15)';" onmouseout="this.style.borderColor='#e2e8f0'; this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                    <div style="font-size: 20px; margin-bottom: 4px;">${service.icon}</div>
                    <p style="margin: 0; font-size: 11px; font-weight: 600; color: #1e293b; margin-bottom: 2px;">${service.name}</p>
                    <p style="margin: 0; font-size: 9px; color: #64748b;">${service.desc}</p>
                </div>
            `;
            }).join('');

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble">
                        <p style="margin: 0 0 16px 0; font-size: 14px; color: #1e293b; line-height: 1.5;">Glamour Luxury Salon provides end-to-end digital engineering services across multiple domains. We help businesses transform their digital presence through innovative technology solutions. Our comprehensive service offerings include:</p>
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

            // Add event listeners to service cards using data attributes
            const serviceCards = messageEl.querySelectorAll('.mobilolite-service-card[data-service-name]');
            serviceCards.forEach(card => {
                card.addEventListener('click', () => {
                    const serviceName = card.getAttribute('data-service-name');
                    if (serviceName) {
                        this.selectService(serviceName);
                    }
                });
            });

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
                    <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble" style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%) !important; border: 1px solid #bae6fd !important; box-shadow: 0 2px 8px rgba(0, 82, 204, 0.1) !important;">
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                            <button class="post-form-action-btn" data-action="continue_chat" style="flex: 1; min-width: 140px; padding: 12px 20px; background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(0, 82, 204, 0.25); display: flex; align-items: center; justify-content: center; gap: 8px;">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                                Continue Chatting
                            </button>
                            <button class="post-form-action-btn" data-action="talk_to_human" style="flex: 1; min-width: 140px; padding: 12px 20px; background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%); color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px rgba(0, 82, 204, 0.25); display: flex; align-items: center; justify-content: center; gap: 8px;">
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
                    bg: 'linear-gradient(135deg, #0052cc 0%, #00a3ff 100%)',
                    shadow: 'rgba(0, 82, 204, 0.25)'
                };
                const color = headerBlue;

                // Try to translate label based on action or use original label
                let displayLabel = option.label;
                const lang = this.currentLanguage || 'en';

                if (TRANSLATIONS[lang]) {
                    // Map known actions to translation keys
                    const actionMap = {
                        'START_LEAD_FORM': 'bookMeeting',
                        'HANDOFF_TO_HUMAN': 'talkToHuman',
                        'SHOW_SERVICES': 'ourServices'
                    };

                    // Check if action maps to a key
                    if (actionMap[option.action] && TRANSLATIONS[lang][actionMap[option.action]]) {
                        displayLabel = TRANSLATIONS[lang][actionMap[option.action]];
                        // Add emoji if it was in original label but not in translation (simple heuristic)
                        if (option.label.match(/^[\p{Emoji}]/u) && !displayLabel.match(/^[\p{Emoji}]/u)) {
                            const emoji = option.label.match(/^[\p{Emoji}]/u)[0];
                            displayLabel = emoji + ' ' + displayLabel;
                        }
                    }
                    // Fallback: check if label itself is a key (unlikely but possible)
                    else if (TRANSLATIONS[lang][option.label]) {
                        displayLabel = TRANSLATIONS[lang][option.label];
                    }
                }

                return `
                    <button class="backend-option-btn" data-action="${option.action}" data-label="${option.label}" style="flex: 1; min-width: 140px; padding: 12px 20px; background: ${color.bg}; color: white; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 12px ${color.shadow}; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        ${displayLabel}
                    </button>
                `;
            }).join('');

            messageEl.innerHTML = `
                <div class="mobilolite-new-message-avatar">
                    <img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">
                </div>
                <div class="mobilolite-new-message-content">
                    <div class="mobilolite-new-message-bubble" style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%) !important; border: 1px solid #bae6fd !important; box-shadow: 0 2px 8px rgba(0, 82, 204, 0.1) !important;">
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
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
            // Add user message showing what they clicked
            this.addUserMessage(label);

            // Handle different actions
            if (action === 'KEEP_CHATTING' || action === 'continue_chat') {
                this.addBotMessage('Sure! How can I help you today?');
            } else if (action === 'HANDOFF_TO_HUMAN' || action === 'talk_to_human') {
                this.sendToConversation('I want to talk to a human agent');
            } else if (action === 'SHOW_SERVICES') {
                this.showServiceOptionsInChat();
            } else if (action === 'START_LEAD_FORM') {
                this.sendToConversation('I want to book a meeting');
            } else {
                // For any other action, send it to the conversation endpoint
                this.sendToConversation(label);
            }
        }

        async openJobApplicationForm(jobId = null, jobTitle = null) {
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

            // Step 2: Send to /conversation endpoint with flag indicating widget will show form
            this.showTyping();

            try {
                // Pass flag telling backend not to start job form - widget will handle it
                const response = await this.sendToConversation(message, {
                    widget_form_follows: true,
                    form_type: 'job_application',
                    job_id: jobId,
                    job_title: jobTitle
                });
                this.hideTyping();

                // Step 3: Display bot response if any
                if (response?.response) {
                    await this.addBotMessage(response.response);
                }
            } catch (error) {
                this.hideTyping();
                console.error('Error sending job application intent:', error);
                // Continue to show form even if API call fails
            }

            // Step 4: Show the job application form in chat
            setTimeout(() => {
                this.showJobApplicationFormInChat(jobId, jobTitle);
            }, 500);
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
            const isValid = name && email && emailRegex.test(email) && phone && company;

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
                errorMessage = 'This field is required';
            } else if (value) {
                if (name === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        errorMessage = 'Please enter a valid email address';
                    }
                } else if (name === 'phone' && value) {
                    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
                    const isRepeating = /^(\d)\1+$/.test(value.replace(/[\s\-\+\(\)]/g, ''));
                    if (!phoneRegex.test(value) || value.length < 10 || isRepeating) {
                        errorMessage = 'Please enter a valid phone number';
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
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const name = form.querySelector('input[name="name"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim();
            const phone = form.querySelector('input[name="phone"]').value.trim();
            const company = form.querySelector('input[name="company"]').value.trim();
            const message = form.querySelector('textarea[name="message"]') ? form.querySelector('textarea[name="message"]').value.trim() : '';

            // Validate form
            if (!name || !email) {
                alert('Please fill in all required fields');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Validate phone number
            const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
            const isRepeating = /^(\d)\1+$/.test(phone.replace(/[\s\-\+\(\)]/g, ''));
            if (phone && (!phoneRegex.test(phone) || phone.length < 10 || isRepeating)) {
                alert('Please enter a valid phone number');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Submitting...';
            btn.disabled = true;

            // Format form data as structured text for /conversation endpoint
            // This allows the backend Lead Agent to parse and process the data
            const formattedMessage = `[BOOKING_FORM_SUBMISSION]
name: ${name}
email: ${email}
phone: ${phone}
company: ${company}
additional_message: ${message || 'None'}`;

            try {
                // Send to /conversation endpoint instead of /submit-lead
                const response = await this.sendToConversation(formattedMessage);

                // Disable the form
                form.style.opacity = '0.6';
                form.style.pointerEvents = 'none';
                btn.textContent = '✓ Submitted';
                btn.style.background = '#10b981';

                // Show backend response or fallback success message
                if (response?.response) {
                    await this.addBotMessage(response.response);
                } else {
                    await this.addBotMessage(`✅ Thank you ${name}! Your meeting request has been submitted successfully. We'll contact you at ${email} or ${phone} to schedule the meeting.`);
                }

                // Show action buttons from backend response options
                if (response?.options && response.options.length > 0) {
                    setTimeout(() => {
                        this.renderBackendOptions(response.options);
                    }, 500);
                }
            } catch (error) {
                console.error('Error submitting meeting request:', error);
                alert(`Failed to submit meeting request: ${error.message || 'Please try again later'}`);
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }

        async handleContactUsSubmitFromChat(event) {
            event.preventDefault();
            const form = event.target;
            const btn = form.querySelector('button[type="submit"]');

            // Get form data
            const name = form.querySelector('input[name="name"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim();
            const phone = form.querySelector('input[name="phone"]').value.trim();
            const company = form.querySelector('input[name="company"]') ? form.querySelector('input[name="company"]').value.trim() : '';
            const subject = form.querySelector('input[name="subject"]').value.trim();
            const message = form.querySelector('textarea[name="message"]').value.trim();

            // Validate form
            if (!name || !email || !phone || !subject || !message) {
                alert('Please fill in all required fields');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Ensure session ID exists
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
            }

            // Prepare payload for /submit-lead endpoint
            const payload = {
                session_id: this.conversationId,
                customer_name: name,
                email: email,
                phone: phone,
                company: company || undefined,
                additional_notes: `Subject: ${subject}\n\nMessage: ${message}`,
                lead_source: "website",
                tags: ["contact_us"]
            };

            try {
                const response = await fetch('http://127.0.0.1:8000/submit-lead', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const data = await response.json();
                    // Disable the form
                    form.style.opacity = '0.6';
                    form.style.pointerEvents = 'none';
                    btn.textContent = '✓ Sent';
                    btn.style.background = '#10b981';

                    // Show success message
                    await this.addBotMessage(`✅ Thank you ${name}! Your message has been sent successfully. We'll get back to you at ${email} or ${phone} as soon as possible.`);

                } else {
                    const errorData = await response.json().catch(() => ({ detail: 'Failed to send message' }));
                    throw new Error(errorData.detail || 'Failed to send message');
                }
            } catch (error) {
                console.error('Error sending contact message:', error);
                alert(`Failed to send message: ${error.message || 'Please try again later'}`);
                btn.textContent = originalText;
                btn.disabled = false;
            }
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
            const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
            const isRepeating = /^(\d)\1+$/.test(phone.replace(/[\s\-\+\(\)]/g, ''));
            if (phone && (!phoneRegex.test(phone) || phone.length < 10 || isRepeating)) {
                alert('Please enter a valid phone number');
                return;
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
            btn.textContent = 'Submitting...';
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
                btn.textContent = '✓ Submitted';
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
                btn.textContent = originalText;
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
            const company = form.querySelector('input[name="company"]').value.trim();
            const message = form.querySelector('textarea[name="message"]') ? form.querySelector('textarea[name="message"]').value.trim() : '';

            // Validate form
            if (!name || !email || !phone || !company) {
                alert('Please fill in all required fields');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            const originalText = btn.textContent;
            btn.textContent = 'Submitting...';
            btn.disabled = true;

            // Ensure session ID exists
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
            }

            // Prepare payload for /submit-lead endpoint
            const payload = {
                session_id: this.conversationId,
                customer_name: name,
                email: email,
                phone: phone,
                company: company,
                additional_notes: message || undefined,  // Send message as additional_notes
                lead_source: "website",
                tags: ["meeting_booking"]
            };

            try {
                const response = await fetch('http://127.0.0.1:8000/submit-lead', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const data = await response.json();
                    this.closeBookMeetingModal();
                    this.addBotMessage(`✅ Thank you ${name}! Your meeting request has been submitted successfully. We'll contact you at ${email} or ${phone} to schedule the meeting.`);

                    // Reset form
                    form.reset();
                    this.validateBookMeetingForm();
                    // Reset message counter
                    const messageCounter = document.getElementById('book-meeting-message-counter');
                    if (messageCounter) {
                        messageCounter.textContent = '0 / 500';
                    }
                } else {
                    const errorData = await response.json().catch(() => ({ detail: 'Failed to submit meeting request' }));
                    throw new Error(errorData.detail || 'Failed to submit meeting request');
                }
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
                const response = await fetch('http://127.0.0.1:8000/api/v1/helpdesk/employee/tickets', {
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
                    this.addBotMessage(this.config.welcomeMessage).then(() => {
                        this.addSuggestionChips([
                            {
                                label: 'Book a Meeting',
                                text: 'I want to book a meeting',
                                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
                            },
                            {
                                label: 'Our Services',
                                text: 'Tell me about your services',
                                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
                            },
                            {
                                label: 'Career Opportunities',
                                text: 'Show me job openings',
                                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>'
                            },
                            {
                                label: 'Talk to Human',
                                text: 'Talk to a Human Agent',
                                icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>'
                            }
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
                this.addBotMessage(this.config.welcomeMessage);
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
            // 1. Clear messages
            this.messages = [];

            // 2. Generate Session ID: YYYYMMDDHHMMSS
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');

            this.conversationId = `${year}${month}${day}${hours}${minutes}${seconds}`;
            console.log('Starting new chat with session ID:', this.conversationId);

            // 3. Save state (empty messages, new ID)
            this.saveState();

            // 4. Update UI
            this.renderMessages(); // Will clear the area
            this.toggleDropdown(); // Close menu

            // 5. Add welcome message and chips
            this.addBotMessage(this.config.welcomeMessage).then(() => {
                this.addSuggestionChips([
                    {
                        label: 'Book a Meeting',
                        text: 'I want to book a meeting',
                        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
                    },
                    {
                        label: 'Our Services',
                        text: 'Tell me about your services',
                        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
                    },
                    {
                        label: 'Career Opportunities',
                        text: 'Show me job openings',
                        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>'
                    },
                    {
                        label: 'Talk to Human',
                        text: 'Talk to a Human Agent',
                        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>'
                    }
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
            return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        }

        /**
         * Get tenant ID based on authentication status and user type.
         * @returns {string} The tenant ID for API calls
         */
        getTenantId() {
            const isAuthenticated = !!localStorage.getItem('mobilolite_auth_token');
            const userType = localStorage.getItem('mobilolite_user_type');

            if (isAuthenticated) {
                if (userType === 'employee') {
                    return 'tech_employee';
                } else if (userType === 'customer') {
                    return 'tech_customer';
                }
            }
            return 'hair_salon';
        }

        /**
         * Send a message to the /conversation endpoint.
         * This is a reusable helper for form integrations.
         * @param {string} message - The message to send
         * @param {Object} extraMetadata - Optional extra metadata to include
         * @returns {Promise<Object>} The API response
         */
        async sendToConversation(message, extraMetadata = {}) {
            // Ensure session ID exists
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
                console.log('Generated new session ID:', this.conversationId);
            }

            const payload = {
                message: message,
                session_id: this.conversationId,
                metadata: {
                    channel: "web",
                    user_id: "guest",
                    tenant_id: this.getTenantId(),
                    locale: this.currentLanguage || "en",
                    extra: extraMetadata
                }
            };

            console.log('sendToConversation payload:', payload);

            const response = await fetch(
                `${this.config.apiEndpoint.baseUrl}${this.config.apiEndpoint.chatMessage}`,
                {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                }
            );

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
                        ${msg.sender === 'user' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px; color: white;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>' : '<img src="/images/logo/s_logo.png" alt="Bot" style="width: 100%; height: 100%; object-fit: contain; padding: 0px; background: white; border-radius: 50%;">'}
                    </div>
                    <div class="mobilolite-new-message-content">
                        <div class="mobilolite-new-message-bubble"></div>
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

                    // Check if options are job listings (have job_id)
                    if (msg.options && msg.options.length > 0 && msg.options[0] && msg.options[0].job_id) {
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

                            if (TRANSLATIONS[lang] && typeof option !== 'string') {
                                const actionMap = {
                                    'START_LEAD_FORM': 'bookMeeting',
                                    'HANDOFF_TO_HUMAN': 'talkToHuman',
                                    'SHOW_SERVICES': 'ourServices'
                                };

                                if (option.action && actionMap[option.action] && TRANSLATIONS[lang][actionMap[option.action]]) {
                                    displayLabel = TRANSLATIONS[lang][actionMap[option.action]];
                                    // Add emoji if it was in original label but not in translation
                                    if (option.label && option.label.match(/^[\p{Emoji}]/u) && !displayLabel.match(/^[\p{Emoji}]/u)) {
                                        const emoji = option.label.match(/^[\p{Emoji}]/u)[0];
                                        displayLabel = emoji + ' ' + displayLabel;
                                    }
                                } else if (option.label && TRANSLATIONS[lang][option.label]) {
                                    displayLabel = TRANSLATIONS[lang][option.label];
                                }
                            }
                            optionBtn.textContent = displayLabel;
                            optionBtn.onclick = () => {
                                // Remove all option containers from the chat
                                const allOptions = this.container.querySelectorAll('.mobilolite-new-options');
                                allOptions.forEach(opt => opt.remove());

                                // Check if this is an APPLY_FOR_JOB action (from job details CTA)
                                if (option.action && option.action.startsWith('APPLY_FOR_JOB:')) {
                                    // Format: APPLY_FOR_JOB:job_id:job_title
                                    const jobId = option.job_id || option.action.split(':')[1];
                                    const jobTitle = option.job_title || option.action.split(':').slice(2).join(':');
                                    console.log('Apply CTA clicked:', jobId, jobTitle);
                                    // Trigger the job application form flow
                                    this.openJobApplicationForm(jobId, jobTitle);
                                    return;
                                }

                                const input = this.container.querySelector('.mobilolite-new-input');
                                if (input) {
                                    input.value = typeof option === 'string' ? option : (option.label || option.title);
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
                            bubble.style.background = 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)';
                            bubble.style.border = '1px solid #bae6fd';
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

        addBotMessage(message, options = null, questionType = null, isHtml = false, rawHtmlSuffix = null) {
            const msg = {
                sender: 'bot',
                message: message,
                timestamp: new Date().toISOString(),
                options: options,
                questionType: questionType,
                isHtml: isHtml,
                rawHtmlSuffix: rawHtmlSuffix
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
            if (options && Array.isArray(options) && options.length > 0 && options[0].job_id) {
                // This is a job listings response - render as carousel
                const carouselHtml = this.renderJobCarousel(options);
                msg.carouselHtml = carouselHtml;
                // Note: Intro text (message) is now shown above the carousel
            }

            return this.appendMessageToDOM(msg, !isHtml);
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
            const chatArea = this.container.querySelector('.mobilolite-new-chat-area');
            if (!chatArea) {
                console.log('❌ Chat area not found');
                return;
            }

            // Create chips container
            const chipsContainer = document.createElement('div');
            chipsContainer.className = 'mobilolite-suggestion-chips';
            chipsContainer.id = 'mobilolite-welcome-chips';

            // Add each chip with staggered animation
            chips.forEach((chip, index) => {
                const chipEl = document.createElement('button');
                chipEl.className = 'mobilolite-suggestion-chip';
                chipEl.onclick = () => this.handleChipClick(chip.text);

                // Add staggered animation delay (150ms between each chip)
                chipEl.style.animationDelay = `${index * 0.15}s`;

                chipEl.innerHTML = `
                    ${chip.icon || ''}
                    <span>${chip.label}</span>
                `;

                console.log('Adding suggestion chips to DOM...');
                chipsContainer.appendChild(chipEl);
            });

            // Append chips directly to chat area (after all messages)
            chatArea.appendChild(chipsContainer);
            chatArea.scrollTop = chatArea.scrollHeight;

            console.log('✅ Suggestion chips added:', chips.length);
        }

        handleChipClick(text) {
            // Check if this is the login action
            if (text === '__LOGIN__') {
                this.openLoginModal();
                return;
            }

            // Remove all suggestion chips
            const chips = this.container.querySelectorAll('.mobilolite-suggestion-chips');
            chips.forEach(chip => chip.remove());

            // Check if it's a book meeting request - show form directly without sending message
            const lowerText = text.toLowerCase();
            if (lowerText.includes('book a meeting') || lowerText.includes('book meeting') || lowerText === 'i want to book a meeting') {
                this.openBookMeetingModal();
                return;
            }

            // Check if it's a job application request - show form directly without sending message
            if (lowerText.includes('apply for') || lowerText.includes('job application') || lowerText.includes('apply job') || lowerText.includes('i want to apply')) {
                // Extract job title if present (e.g., "I want to apply for Python developer")
                const applyMatch = lowerText.match(/apply for (.+)/);
                const jobTitle = applyMatch ? applyMatch[1] : null;
                this.openJobApplicationForm(null, jobTitle);
                return;
            }

            // Send the message for other actions
            const input = this.container.querySelector('.mobilolite-new-input');
            if (input) {
                input.value = text;
                this.sendMessage();
            }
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

        handleTTS(text, btnElement) {
            if (!window.speechSynthesis) {
                console.warn('Text-to-speech not supported');
                return;
            }

            // If already speaking, stop
            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                // If we clicked the same button that is currently speaking, just stop
                if (btnElement.classList.contains('speaking')) {
                    btnElement.classList.remove('speaking');
                    return;
                }
                // allow to continue to speak new text if different button
            }

            // Remove speaking class from all other buttons
            const allSpeakerBtns = this.container.querySelectorAll('.mobilolite-feedback-btn.speaker');
            allSpeakerBtns.forEach(btn => btn.classList.remove('speaking'));

            const utterance = new SpeechSynthesisUtterance(text);
            const langMap = {
                'en': 'en-US',
                'bn': 'bn-IN',
                'ta': 'ta-IN',
                'mr': 'mr-IN',
                'gu': 'gu-IN',
                'hi': 'hi-IN'
            };
            utterance.lang = langMap[this.currentLanguage] || 'en-US';

            // Visual feedback
            btnElement.classList.add('speaking');

            utterance.onend = () => {
                btnElement.classList.remove('speaking');
            };

            utterance.onerror = (e) => {
                console.error('TTS error:', e);
                btnElement.classList.remove('speaking');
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
                this.recognition.stop();
                return;
            }

            if (!this.recognition) {
                this.recognition = new SpeechRecognition();
                this.recognition.continuous = false;
                this.recognition.interimResults = true; // Enable interim results for "instant typing"
                // Map 2-letter language codes to full locales
                const langMap = {
                    'en': 'en-US',
                    'es': 'es-ES',
                    'fr': 'fr-FR',
                    'de': 'de-DE',
                    'hi': 'hi-IN'
                };
                this.recognition.lang = langMap[this.currentLanguage] || 'en-US';

                this.recognition.onstart = () => {
                    console.log('Voice recognition started');
                    this.isListening = true;
                    btnElement.classList.add('listening');

                    // Show "Listening..." placeholder
                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        this.originalPlaceholder = input.placeholder;
                        input.placeholder = 'Listening...';
                        if (input.value === '') {
                            // keep empty
                        }
                    }
                };

                this.recognition.onresult = (event) => {
                    let finalTranscript = '';
                    let interimTranscript = '';

                    for (let i = event.resultIndex; i < event.results.length; ++i) {
                        if (event.results[i].isFinal) {
                            finalTranscript += event.results[i][0].transcript;
                        } else {
                            interimTranscript += event.results[i][0].transcript;
                        }
                    }

                    const input = this.container.querySelector('.mobilolite-new-input');
                    if (input) {
                        // "Instantly types": Update input with what we have
                        if (finalTranscript) {
                            input.value = finalTranscript;
                            this.updateCharCounter();
                            console.log('Final result, auto-sending:', finalTranscript);
                            this.sendMessage();
                            // Note: recognition stops automatically when continuous=false
                        } else if (interimTranscript) {
                            input.value = interimTranscript;
                            this.updateCharCounter();
                        }
                    }
                };

                this.recognition.onerror = (event) => {
                    console.error('Voice recognition error', event.error);
                    this.isListening = false;
                    const allMicBtns = this.container.querySelectorAll('.mobilolite-new-mic-btn');
                    allMicBtns.forEach(btn => btn.classList.remove('listening'));

                    if (event.error === 'not-allowed') {
                        this.addBotMessage('Microphone access denied. Please allow microphone access to use voice typing.');
                    }
                };

                this.recognition.onend = () => {
                    console.log('Voice recognition ended');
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
            // Map 2-letter language codes to full locales
            const langMap = {
                'en': 'en-US',
                'bn': 'bn-IN',
                'ta': 'ta-IN',
                'mr': 'mr-IN',
                'gu': 'gu-IN',
                'hi': 'hi-IN'
            };
            this.recognition.lang = langMap[this.currentLanguage] || 'en-US';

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
                const response = await fetch('http://127.0.0.1:8000/api/v1/helpdesk/employee/tickets', {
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

                const response = await fetch(`${this.config.apiEndpoint.baseUrl}${this.config.apiEndpoint.chatMessage}`, {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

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

        async sendMessage() {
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

            // Remove all option containers when user sends a message
            const allOptions = this.container.querySelectorAll('.mobilolite-new-options');
            allOptions.forEach(opt => opt.remove());

            // Check if user is trying to login (keyword detection) - BEFORE processing
            const lowerMessage = message.toLowerCase();
            const loginKeywords = ['login', 'log in', 'sign in', 'signin'];
            const isLoginRequest = loginKeywords.some(keyword => lowerMessage.includes(keyword));

            if (isLoginRequest && !localStorage.getItem('mobilolite_auth_token')) {
                // Clear input
                input.value = '';
                this.updateCharCounter();

                // Add user message
                this.addUserMessage(message);

                // Open login modal directly
                setTimeout(() => {
                    this.openLoginModal();
                }, 300);

                return;
            }

            // Check if user wants to contact sales
            const contactSalesKeywords = ['contact sales', 'contact to sale', 'contact to sales', 'contact us', 'i want to contact', 'talk to sales', 'speak to sales', 'get in touch', 'reach out', 'contact sale', 'contact'];
            const isContactSalesRequest = contactSalesKeywords.some(keyword => lowerMessage.includes(keyword));

            if (isContactSalesRequest) {
                // Clear input
                input.value = '';
                this.updateCharCounter();

                // Add user message
                this.addUserMessage(message);

                // Show contact us form
                setTimeout(() => {
                    this.showContactUsFormInChat();
                }, 300);

                return;
            }

            // Check if user wants to book a meeting
            const bookMeetingKeywords = ['book a meeting', 'book meeting', 'i want to book a meeting'];
            const isBookMeetingRequest = bookMeetingKeywords.some(keyword => lowerMessage.includes(keyword));

            if (isBookMeetingRequest) {
                // Clear input
                input.value = '';
                this.updateCharCounter();

                // openBookMeetingModal handles adding user message and sending to /conversation
                this.openBookMeetingModal();

                return;
            }

            // Check if user wants to apply for a job
            const jobApplicationKeywords = ['apply for', 'job application', 'apply job', 'i want to apply', 'apply to'];
            const isJobApplicationRequest = jobApplicationKeywords.some(keyword => lowerMessage.includes(keyword));

            if (isJobApplicationRequest) {
                // Clear input
                input.value = '';
                this.updateCharCounter();

                // Add user message
                this.addUserMessage(message);

                // Extract job title if mentioned
                let jobTitle = null;
                const jobTitleMatch = message.match(/apply (?:for|to) (.+?)(?:\s|$)/i);
                if (jobTitleMatch) {
                    jobTitle = jobTitleMatch[1].trim();
                }

                // Open job application form directly
                setTimeout(() => {
                    this.openJobApplicationForm(null, jobTitle);
                }, 300);

                return;
            }

            // Check if user wants to see the general services list
            // These exact phrases should show service cards (without specific service names)
            const generalServicePhrases = [
                'tell me about your services',
                'what services do you offer',
                'show me your services',
                'list your services',
                'what are your services',
                'show services',
                'services list',
                'our services'
            ];

            // Check if it's a general services request (exact match or starts with these phrases)
            const isGeneralServiceRequest = generalServicePhrases.some(phrase => {
                return lowerMessage === phrase ||
                    lowerMessage.startsWith(phrase + ' ') ||
                    lowerMessage.startsWith(phrase + '.') ||
                    lowerMessage.startsWith(phrase + '?');
            });

            // Check if it's a specific service query (should go to backend for FAQ/RAG/LLM)
            // Look for specific service names in the message
            const specificServiceKeywords = [
                'ai/ml', 'ai & ml', 'artificial intelligence', 'machine learning',
                'blockchain', 'cloud', 'devops', 'cybersecurity',
                'iot', 'internet of things', 'ar/vr', 'augmented reality', 'virtual reality',
                'metaverse', 'game development', 'web and mobile', 'app development'
            ];

            // Check if message contains specific service keywords
            const hasSpecificService = specificServiceKeywords.some(keyword => lowerMessage.includes(keyword));

            // Show service cards ONLY for general requests WITHOUT specific service names
            // If it mentions a specific service, it should go to backend
            if (isGeneralServiceRequest && !hasSpecificService) {
                // Clear input
                input.value = '';
                this.updateCharCounter();

                // Ensure input is enabled and processing state is reset
                input.disabled = false;
                this.isProcessing = false;
                if (sendBtn) sendBtn.disabled = false;

                // Add user message
                this.addUserMessage(message);

                // Show service options in chat
                setTimeout(() => {
                    this.showServiceOptionsInChat();
                    // Ensure input is focused and ready after showing service options
                    const inputAfter = this.container.querySelector('.mobilolite-new-input');
                    if (inputAfter) {
                        inputAfter.disabled = false;
                        inputAfter.focus();
                    }
                }, 300);

                return;
            }
            // If it's a specific service query, continue to backend processing below

            // Reset inactivity timer when user sends a message
            this.resetInactivityTimer();

            this.isProcessing = true;
            // input.disabled = true; // Allow typing but prevent sending
            if (sendBtn) sendBtn.disabled = true;

            // 🟢 Handle Handoff Mode - send via WebSocket instead of REST
            if (this.isHandoffMode) {
                this.sendHandoffMessage(message);
                input.value = '';
                this.updateCharCounter();
                this.isProcessing = false;
                if (sendBtn) sendBtn.disabled = false;
                return;
            }

            // 🟢 Handle Handoff Confirmation Response
            if (this.handoffPending) {
                // Add user message first so it shows in the chat
                this.addUserMessage(message);
                input.value = '';
                this.updateCharCounter();

                const lowerMsg = message.toLowerCase();
                if (lowerMsg.includes('yes') || lowerMsg.includes('connect') || message === 'Yes, connect me to an agent') {
                    this.handleHandoffConfirmation(true);
                } else {
                    this.handleHandoffConfirmation(false);
                }
                this.isProcessing = false;
                if (sendBtn) sendBtn.disabled = false;
                return;
            }

            // Add user message to chat (display clean message to user)
            this.addUserMessage(message);
            input.value = '';
            this.updateCharCounter();

            // Prepare message for API - include job_id if present
            let apiMessage = message;
            if (this.pendingJobId) {
                apiMessage = `${message} (job_id: ${this.pendingJobId})`;
            }

            // Intercept Helpdesk Flow
            if (this.helpdeskOptions) {
                // Check if we're waiting for message input
                if (this.waitingForHelpdeskMessage) {
                    this.helpdeskMessage = message;
                    // Submit ticket with the message
                    this.submitHelpdeskTicket(this.selectedHelpdeskCategory, this.selectedHelpdeskSubCategory, message);
                    return;
                }

                // Check if message matches a category
                const selectedCategory = this.helpdeskOptions.find(opt => opt.label === message);

                if (selectedCategory) {
                    this.selectedHelpdeskCategory = message;

                    if (selectedCategory.children && selectedCategory.children.length > 0) {
                        // Normalize children to ensure they're in the right format for display
                        const normalizedChildren = selectedCategory.children.map(child => {
                            if (typeof child === 'string') {
                                return child;
                            } else if (child && typeof child === 'object') {
                                return child.label || child.value || child;
                            }
                            return child;
                        });


                        setTimeout(() => {
                            this.addBotMessage(`Please select a specific issue type for ${message}: `, normalizedChildren);
                            this.isProcessing = false;
                            if (input) input.focus();
                            if (sendBtn) sendBtn.disabled = false;
                        }, 500);
                        return;
                    } else {
                        // No sub-options, ask for message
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

                // Check if message matches a sub-category of the selected category
                if (this.selectedHelpdeskCategory) {
                    const parentCategory = this.helpdeskOptions.find(opt => opt.label === this.selectedHelpdeskCategory);


                    if (parentCategory && parentCategory.children && parentCategory.children.length > 0) {
                        // Check if message matches any child (handle both string and object children)
                        const matchedChild = parentCategory.children.find(child => {
                            if (typeof child === 'string') {
                                return child === message;
                            } else if (child && typeof child === 'object') {
                                return child.label === message || child.value === message;
                            }
                            return false;
                        });

                        if (matchedChild) {
                            // Handle both string and object children
                            const subCategoryLabel = typeof matchedChild === 'string' ? matchedChild : (matchedChild.label || matchedChild.value || message);
                            this.selectedHelpdeskSubCategory = subCategoryLabel;

                            // Ask for message instead of auto-submitting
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


            // Show typing indicator
            this.showTyping();
            const startTime = Date.now();

            // Ensure session ID exists before sending
            if (!this.conversationId) {
                this.conversationId = this.generateSessionId();
                console.log('Generated new session ID:', this.conversationId);
            }

            // Prepare request payload
            // Use different tenant_id based on user type
            const isAuthenticated = !!localStorage.getItem('mobilolite_auth_token');
            const userType = localStorage.getItem('mobilolite_user_type');

            let tenantId = 'hair_salon'; // Default for non-authenticated
            if (isAuthenticated) {
                if (userType === 'employee') {
                    tenantId = 'tech_employee';
                } else if (userType === 'customer') {
                    tenantId = 'tech_customer';
                }
            }

            const payload = {
                message: apiMessage,  // Use apiMessage which includes job_id if present
                session_id: this.conversationId, // Use the pre-generated session ID
                metadata: {
                    channel: "web",
                    user_id: "guest",
                    tenant_id: tenantId,
                    locale: this.currentLanguage || "en",
                    extra: {
                        ...(this.pendingJobId && { job_id: this.pendingJobId }),
                        additionalProp1: {}
                    }
                }
            };

            // Clear pending job_id after adding to payload
            if (this.pendingJobId) {
                console.log('Including job_id in metadata:', this.pendingJobId);
                this.pendingJobId = null;
            }

            console.log('Sending payload:', payload);

            try {
                const response = await fetch(`${this.config.apiEndpoint.baseUrl}${this.config.apiEndpoint.chatMessage} `, {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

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

                    // Add bot response
                    // The new API returns the message in 'response' field
                    let botMessage = data.response || data.message;
                    const options = data.options || null;
                    const questionType = data.question_type || null;  // Extract question type from API

                    // Check for RAG chunks and append sources
                    let sourcesHtml = null;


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

                    // If handoff is active, switch to WebSocket mode
                    if (data.handoff_mode && data.websocket_url) {
                        this.switchToWebSocket(data.websocket_url);
                    }
                } else {
                    this.updateConnectionStatus(false);
                    this.addBotMessage('Sorry, I encountered an error. Please try again.');
                    console.error('API Error:', response.status, response.statusText);
                }
            } catch (error) {
                this.hideTyping();
                this.updateConnectionStatus(false);
                this.addBotMessage('I\'m getting a quick update right now. I\'ll be back shortly!');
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
                    this.addBotMessage("Sorry, I couldn't connect you to an agent right now. Please try again later.");
                }
            } catch (error) {
                console.error('Handoff confirmation error:', error);
                this.addBotMessage("Sorry, there was an error connecting you to an agent. Please try again.");
            } finally {
                this.isProcessing = false;
            }
        }


        handleTeaserSubmit(value) {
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
            
                "Looking for Hair & Spa"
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
            const wsBaseUrl = this.config.apiEndpoint.baseUrl.replace('http://', 'ws://').replace('https://', 'wss://');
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
                        <h4 class="job-card-title">${job.title || 'Untitled Position'}</h4>
                        <p class="job-card-company">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                            </svg>
                            ${job.location || 'Location not specified'}
                        </p>
                    </div>
                    <div class="job-card-meta">
                        ${job.job_type ? `<span class="job-card-tag">${job.job_type}</span>` : ''}
                        ${job.experience_level ? `<span class="job-card-tag">${job.experience_level}</span>` : ''}
                        ${job.salary_range ? `<span class="job-card-tag salary">💰 ${job.salary_range}</span>` : ''}
                    </div>
                    <p class="job-card-description">${job.short_description || job.description || 'No description available'}</p>
                    <div class="job-card-actions">
                        <button class="job-card-btn view" onclick="window.mobiloliteWidgetNew.handleJobAction('details', '${job.job_id}', decodeURIComponent('${encodeURIComponent(job.title || '').replace(/'/g, "%27")}'))">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                            </svg>
                            Details
                        </button>
                        <button class="job-card-btn apply" onclick="window.mobiloliteWidgetNew.handleJobAction('apply', '${job.job_id}', decodeURIComponent('${encodeURIComponent(job.title || '').replace(/'/g, "%27")}'))">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                            </svg>
                            Apply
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
                    input.value = `Tell me more details about the ${jobTitle} position`;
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
            // Check auth
            const token = localStorage.getItem('mobilolite_auth_token');
            if (!token) {
                this.addBotMessage('Please login first to apply for leave.');
                this.openLoginModal();
                return;
            }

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

                const response = await fetch('http://127.0.0.1:8000/api/v1/ess-portal/leave-applications', {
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
        changeLanguage(lang) {
            if (TRANSLATIONS[lang]) {
                this.currentLanguage = lang;
                localStorage.setItem('mobilolite_language', lang);
                this.updateUILanguage();
                this.closeLanguageMenu();
            }
        }

        t(key) {
            const lang = this.currentLanguage || 'en';
            return TRANSLATIONS[lang][key] || TRANSLATIONS['en'][key] || key;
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

            // Update active language indicator
            const options = this.container.querySelectorAll('.language-option');
            options.forEach(opt => {
                opt.classList.toggle('active', opt.dataset.lang === this.currentLanguage);
            });
        }

        toggleServiceMenu() {
            const serviceMenu = this.container.querySelector('#mobilolite-service-menu');
            if (serviceMenu) {
                serviceMenu.classList.toggle('show');
            }
        }

        sendQuickAction(message) {
            // Check if it's a book meeting request
            const lowerMessage = message.toLowerCase();
            if (lowerMessage.includes('book a meeting') || lowerMessage.includes('book meeting') || lowerMessage === 'i want to book a meeting') {
                this.openBookMeetingModal();
                return;
            }

            const input = this.container.querySelector('.mobilolite-new-input');
            if (input) {
                input.value = message;
                this.sendMessage();
            }
        }

        handleContactUs() {
            this.closeDropdown();
            const input = this.container.querySelector('.mobilolite-new-input');
            if (input) {
                input.value = 'I want to talk to a human agent';
                this.sendMessage();
            }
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

    // Initialize widget
    window.MobiloliteWidgetNew = MobiloliteWidgetNew;

    // Auto-initialize with default config
    window.mobiloliteWidgetNew = new MobiloliteWidgetNew(window.MobiloliteConfigNew || {});

})();


