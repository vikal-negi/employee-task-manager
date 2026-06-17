const fs = require('fs');

const bundlePath = 'public/chatbot.bundle.js';
let content = fs.readFileSync(bundlePath, 'utf-8');

// 1. Rename overridden keys in TRANSLATIONS.en definitions block 
content = content.replace(/formNameLabel: "Name",/, 'loc_formNameLabel: "Name",');
content = content.replace(/formNamePlaceholder: "Enter your full name",/, 'loc_formNamePlaceholder: "Enter your full name",');
content = content.replace(/formEmailLabel: "Email",/, 'loc_formEmailLabel: "Email",');
content = content.replace(/formEmailPlaceholder: "your\.email\@example\.com",/, 'loc_formEmailPlaceholder: "your.email@example.com",');
content = content.replace(/formPhoneLabel: "Phone Number",/, 'loc_formPhoneLabel: "Phone Number",');
content = content.replace(/formPhonePlaceholder: "\\(555\\) 000-0000",/, 'Phone Number: "(555) 000-0000",');

// Also inject the new keys for Appointment Form into TRANSLATIONS.en
const insertIdx = content.indexOf('loc_formNameLabel: "Name",');
const newKeys = `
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
`;
content = content.slice(0, insertIdx) + newKeys + content.slice(insertIdx);

// 2. Fix Bridal Form usage
content = content.replace(/this\.t\('formNameLabel'\)/g, "this.t('loc_formNameLabel')");
content = content.replace(/data-i18n="formNameLabel"/g, 'data-i18n="loc_formNameLabel"');
content = content.replace(/this\.t\('formNamePlaceholder'\)/g, "this.t('loc_formNamePlaceholder')");
content = content.replace(/data-i18n-placeholder="formNamePlaceholder"/g, 'data-i18n-placeholder="loc_formNamePlaceholder"');
content = content.replace(/this\.t\('formPhonePlaceholder'\)/g, "this.t('Phone Number')");
content = content.replace(/data-i18n-placeholder="formPhonePlaceholder"/g, 'data-i18n-placeholder="Phone Number"');
content = content.replace(/this\.t\('formEmailPlaceholder'\)/g, "this.t('loc_formEmailPlaceholder')");
content = content.replace(/data-i18n-placeholder="formEmailPlaceholder"/g, 'data-i18n-placeholder="loc_formEmailPlaceholder"');

// 3. Fix Book Appointment Form Hardcoded Text
// Find "Select a service..."
content = content.replace(/'<option value="">Select a service...<\/option>'/, "`<option value=\"\" data-i18n=\"selectServiceOption\">${this.t('selectServiceOption')}</option>`");

// Replace Title
content = content.replace(/<h3[^>]*data-i18n="bookMeeting"[^>]*>.*<\/h3>/, `<h3 style="margin: 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.3px; line-height: 1.3;" data-i18n="loc_bookMeetingTitle">\${this.t('loc_bookMeetingTitle')}</h3>`);

// Step 1
content = content.replace(/<p[^>]*>Step 1 • Service Type<\/p>/g, `<p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;" data-i18n="step1Label">\${this.t('step1Label')}</p>`);
content = content.replace(/<label[^>]*>Service Type <span[^>]*>\*<\/span><\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="serviceTypeLabel">\${this.t('serviceTypeLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>`);

// Step 2
content = content.replace(/<p[^>]*>Step 2 • Preferred Stylist <span[^>]*>\(optional\)<\/span><\/p>/g, `<p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;"><span data-i18n="step2Label">\${this.t('step2Label')}</span> <span style="font-size: 11px; color: #64748b;" data-i18n="optionalTextStr">\${this.t('optionalTextStr')}</span></p>`);
content = content.replace(/<label[^>]*>Preferred Stylist<\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;" data-i18n="preferredStylistLabel">\${this.t('preferredStylistLabel')}</label>`);
content = content.replace(/<option value="No Preference">No Preference<\/option>/g, `<option value="No Preference" data-i18n="noPreferenceOption">\${this.t('noPreferenceOption')}</option>`);

// Step 3
content = content.replace(/<p[^>]*>Step 3 • Date & Time<\/p>/g, `<p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;" data-i18n="step3Label">\${this.t('step3Label')}</p>`);
content = content.replace(/<label[^>]*>Preferred Date <span[^>]*>\*<\/span><\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="preferredDateLabel">\${this.t('preferredDateLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>`);
content = content.replace(/<label[^>]*>Preferred Time <span[^>]*>\*<\/span><\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="preferredTimeLabel">\${this.t('preferredTimeLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>`);
content = content.replace(/<option value="">Select date first...<\/option>/g, `<option value="" data-i18n="selectDateFirstOption">\${this.t('selectDateFirstOption')}</option>`);
content = content.replace(/<div[^>]*>Preferred date & time \(future only\)<\/div>/g, `<div style="font-size: 10px; color: #64748b; margin-top: 5px;" data-i18n="futureDateNote">\${this.t('futureDateNote')}</div>`);

// Step 4
content = content.replace(/<p[^>]*>Step 4 • Your Details<\/p>/g, `<p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8;" data-i18n="step4Label">\${this.t('step4Label')}</p>`);
content = content.replace(/<label[^>]*>Name <span[^>]*>\*<\/span><\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="loc_formNameLabel">\${this.t('loc_formNameLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span></label>`);

// Mobile & Email
content = content.replace(/<label[^>]*>Mobile <span[^>]*>\*<\/span> <span[^>]*>\(OTP Verification\)<\/span><\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="mobileLabel">\${this.t('mobileLabel')}</span> <span style="color: #ef4444; font-weight: 700;">*</span> <span style="color: #64748b; font-weight: 400; font-size: 11px;" data-i18n="otpVerifyNote">\${this.t('otpVerifyNote')}</span></label>`);
content = content.replace(/<div[^>]*>We'll only use your number to confirm your booking\.<\/div>/g, `<div style="font-size: 11px; color: #64748b; margin-top: 6px;" data-i18n="privacyNote">\${this.t('privacyNote')}</div>`);

content = content.replace(/<label[^>]*>Email <span[^>]*>\(Optional\)<\/span><\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="loc_formEmailLabel">\${this.t('loc_formEmailLabel')}</span> <span style="font-size: 11px; color: #64748b;" data-i18n="optionalTextStr">\${this.t('optionalTextStr')}</span></label>`);

// Notes
content = content.replace(/<label[^>]*>Notes \/ Special Requests <span[^>]*>\(Optional\)<\/span><\/label>/g, `<label style="display: block; font-size: 12px; font-weight: 600; color: #1e293b; margin-bottom: 4px;"><span data-i18n="notesLabel">\${this.t('notesLabel')}</span> <span style="font-size: 11px; color: #64748b;" data-i18n="optionalTextStr">\${this.t('optionalTextStr')}</span></label>`);
content = content.replace(/placeholder="Share preferences, allergies, or access info"/g, `placeholder="\${this.t('notesPlaceholder')}" data-i18n-placeholder="notesPlaceholder"`);

// Submit Button
content = content.replace(/<button type="submit"[^>]*>Book Appointment<\/button>/g, `<button type="submit" style="width: 100%; padding: 14px 18px; background: linear-gradient(135deg, #d4af37 0%, #b8860b 100%); color: white; border: none; border-radius: 12px; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.3s; box-shadow: 0 6px 18px rgba(37, 99, 235, 0.3);" data-i18n="submitApptButton">\${this.t('submitApptButton')}</button>`);

fs.writeFileSync(bundlePath, content);
console.log('chatbot.bundle.js updated successfully!');
