export const CHAT_UI_CONFIG = {
    en: {
        ctas: {
            share_details: "Share Your Details",
            book_appointment: "Book Appointment",
            book_demo: "Book a Demo",
            create_ticket: "Create a Ticket",
            talk_to_support: "Talk to Support",
            talk_to_human: "Talk to a Human",
            contact_support: "Contact Support",
        },
        menu: {
            book_demo: "Book Demo",
            talk_human: "Talk to Human",
            support: "Support",
        },
        actions: {
            login: "Login",
            logout: "Logout",
            employee_login: "Employee Login",
            customer_login: "Customer Login",
            test_ticket: "Test Ticket Form",
            view_recent: "View Recent Chats",
            close: "Close",
            start_chat: "Let's Chat!",
            customer_support: "Customer Support"
        },
        forms: {
            titles: {
                contact_us: "Contact Us",
                login_employee: "Login as Employee",
                login_customer: "Login as Customer",
                create_ticket: "Create Ticket",
                job_application: "Job Application",
                intern_application: "Intern & Trainee Application",
                recent_chats: "Recent Chats",
            },
            labels: {
                name: "Name",
                email: "Email",
                password: "Password",
                phone: "Phone",
                message: "Message",
                interest: "Interest",
                source: "Source",
                issue: "Issue",
                issue_type: "Issue Type",
            },
            placeholders: {
                name: "Name",
                email: "Email",
                password: "Password",
                phone: "Phone",
                message: "Message",
                select_interest: "Select Interest",
                select_source: "Select Source",
                select_issue: "Select Issue",
                select_issue_type: "Select Issue Type",
                chat_input: "Message",
            },
            buttons: {
                submit: "Submit",
                submitting: "Submitting...",
                login: "Login",
                logging_in: "Logging in...",
            },
            messages: {
                success_submission: "Submitted successfully!",
                success_ticket: "Ticket submitted successfully!",
                error_generic: "Submission failed. Server error.",
                error_ticket: "Failed to submit ticket. Please try again.",
                no_recent_chats: "No recent chats found.",
                job_submitted: "Application submitted!",
                upload_resume_error: "Please upload resume",
                file_type_error: "Unsupported file type. Upload PDF, DOC, or DOCX.",
                file_size_error: "File too large. Max 5MB.",
            },

            job_app: {
                title_description: "Tell us about yourself and upload your resume. Fields marked with * are required.",
                email_privacy: "We’ll never share your email.",
                resume_label: "Upload Resume",
                resume_instruction: "Upload Resume",
                resume_hint: "PDF, DOC, DOCX • Max 5MB",
                consent: "By submitting, you agree to our processing of your data.",
                submit_button: "Submit Application",
                labels: {
                    full_name: "Full Name",
                    mobile: "Mobile",
                    category: "Category",
                    experience: "Experience"
                },
                placeholders: {
                    select_category: "Select Category",
                    select_experience: "Select Experience"
                }
            }
        },
        policy: {
            gibberish: {
                attempt_1: "I’m sorry, I couldn’t understand that. Could you please rephrase your message or tell me what you’re looking for?",
                attempt_2_3: "I’m still unable to understand your message. You can type a short sentence like ‘book an appointment’, ‘talk to support’, or ‘get information’.",
                attempt_4: "It looks like we’re not able to communicate clearly. I’ll pause this conversation now. You can restart anytime with a clear question or request."
            },
            greetings: {
                hello: "Hello! How can I help you today?",
                namaste: "Namaste 🙏 How may I assist you today?"
            },
            abuse: {
                attempt_1: "I’m here to help, but I can’t engage with abusive language. Please let me know how I can assist you.",
                attempt_repeated: "I’m unable to continue this conversation due to repeated abusive language. If you’d like help, please restart the chat using respectful wording.",
                attempt_unclear: "I want to help, but the language being used prevents me from doing so. Please share your request clearly and respectfully."
            }
        },
        bot: {
            default_name: "Mobi.AI",
            default_welcome: "How can I help you?",
            typing: "Typing...",
            transfer_message: "Transferring you to a customer support representative...",
            handoff_connect: "Connecting you to a human agent...",
            handoff_confirm: "Our support team has been notified. Someone will be with you shortly.",
            cta_schedule_prompt: "Great! Let's get that scheduled. Please provide your contact details.",
            login_required_ticket: "To create a ticket, please login first.",
        }
    },
    // Future languages (e.g., hi) can be added here following the same structure
};

export type SupportedLanguage = keyof typeof CHAT_UI_CONFIG;
export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

export const getUIConfig = (lang: string = DEFAULT_LANGUAGE) => {
    return CHAT_UI_CONFIG[lang as SupportedLanguage] || CHAT_UI_CONFIG[DEFAULT_LANGUAGE];
};
