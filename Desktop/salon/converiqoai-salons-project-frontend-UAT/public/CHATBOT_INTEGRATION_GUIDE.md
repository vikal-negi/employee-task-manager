# 🤖 Chatbot Integration Guide

## Complete Guide to Embedding Your Salon Chatbot on Any Website

---

## 📋 Quick Start (1-Minute Setup)

Add this single line of code before the `</body>` tag on your website:

```html
<script src="https://YOUR_DOMAIN.com/chatbot.bundle.js"></script>
```

**Example for local development:**
```html
<script src="http://localhost:3000/chatbot.bundle.js"></script>
```

---

## 🎯 Integration Methods

### Method 1: Simple Script Tag (Recommended for Most Websites)

```html
<!DOCTYPE html>
<html>
<head>
    <title>Your Salon Website</title>
</head>
<body>
    <!-- Your website content here -->
    
    <!-- Add chatbot just before </body> -->
    <script src="https://YOUR_DOMAIN.com/chatbot.bundle.js" async></script>
</body>
</html>
```

### Method 2: WordPress Integration

**Option A: Using Theme Editor**
1. Go to **Appearance → Theme Editor**
2. Open `footer.php`
3. Add before `</body>`:
```php
<script src="https://YOUR_DOMAIN.com/chatbot.bundle.js" async></script>
```

**Option B: Using a Plugin (Recommended)**
1. Install "Insert Headers and Footers" plugin
2. Go to **Settings → Insert Headers and Footers**
3. In the "Scripts in Footer" section, add:
```html
<script src="https://YOUR_DOMAIN.com/chatbot.bundle.js" async></script>
```

### Method 3: Shopify Integration

1. Go to **Online Store → Themes → Edit Code**
2. Open `theme.liquid`
3. Add before `</body>`:
```liquid
<script src="https://YOUR_DOMAIN.com/chatbot.bundle.js" async></script>
```

### Method 4: Wix Integration

1. Go to **Settings → Custom Code**
2. Click **+ Add Custom Code**
3. Paste the script:
```html
<script src="https://YOUR_DOMAIN.com/chatbot.bundle.js" async></script>
```
4. Set placement: **Body - end**
5. Apply to: **All pages**

### Method 5: Squarespace Integration

1. Go to **Settings → Advanced → Code Injection**
2. In the **Footer** section, add:
```html
<script src="https://YOUR_DOMAIN.com/chatbot.bundle.js" async></script>
```

### Method 6: React/Next.js Integration

**For Next.js (your current setup):**
```tsx
// In your layout.tsx or page.tsx
import Script from 'next/script';

export default function Layout({ children }) {
  return (
    <>
      {children}
      <Script src="/chatbot.bundle.js" strategy="lazyOnload" />
    </>
  );
}
```

**For React (Create React App):**
```jsx
// In public/index.html, add before </body>:
<script src="%PUBLIC_URL%/chatbot.bundle.js" async></script>
```

### Method 7: Plain HTML Website

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Glamour Unisex Salon</title>
</head>
<body>
    <header>
        <h1>Welcome to Our Salon</h1>
    </header>
    
    <main>
        <!-- Your content -->
    </main>
    
    <footer>
        <!-- Footer content -->
    </footer>
    
    <!-- Chatbot Widget -->
    <script src="https://YOUR_DOMAIN.com/chatbot.bundle.js" async></script>
</body>
</html>
```

---

## ⚙️ Configuration Options

The chatbot reads its configuration from the script. Here are the default settings you can customize in `chatbot.bundle.js`:

```javascript
const DEFAULT_CONFIG = {
    position: 'bottom-right',           // 'bottom-right' or 'bottom-left'
    theme: 'default',
    userName: 'Glamour Luxury Salon',   // Bot name shown in header
    userStatus: 'Online',               // Status text
    autoOpen: false,                    // Auto-open on page load
    minimizable: true,                  // Allow minimizing
    title: 'Chat Assistant',
    subtitle: 'How can I help you today?',
    welcomeMessage: 'Hi, I am Sara, Glamour Luxury Salon\'s virtual agent.\nHow Can I help you today?',
    apiEndpoint: {
        baseUrl: 'http://127.0.0.1:8000',  // Your backend URL
        chatMessage: '/conversation'
    }
};
```

---

## 🔧 Backend Configuration

### Required Backend URL
Update the `apiEndpoint.baseUrl` in the chatbot bundle to point to your production backend:

**For Local Development:**
```javascript
apiEndpoint: {
    baseUrl: 'http://127.0.0.1:8000',
    chatMessage: '/conversation'
}
```

**For Production:**
```javascript
apiEndpoint: {
    baseUrl: 'https://api.yoursalon.com',
    chatMessage: '/conversation'
}
```

### CORS Configuration (Backend)
Ensure your FastAPI backend allows requests from your website domain. In `main.py`:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://yoursalon.com",
        "https://www.yoursalon.com",
        "http://localhost:3000",  # Development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 🌐 Deploying for Production

### Step 1: Host the Chatbot Bundle
Upload `chatbot.bundle.js` to your CDN or static hosting:
- **Vercel**: Automatic from `/public` folder
- **Netlify**: Upload to assets
- **AWS S3/CloudFront**: Upload and get CDN URL
- **Your Server**: Place in web-accessible folder

### Step 2: Update Backend URL
Edit `chatbot.bundle.js` and update:
```javascript
baseUrl: 'https://your-production-api.com'
```

### Step 3: Update CORS on Backend
Add your production domain to allowed origins.

### Step 4: Test the Integration
1. Open your website
2. Look for the chat bubble in the bottom-right corner
3. Click to open and test:
   - Send a message
   - Try "Book an appointment"
   - Test "Our Services"

---

## 🎨 Customization

### Change Colors
In `chatbot.bundle.js`, find and modify:
```css
/* Header gradient */
background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%);

/* User message bubble */
background: #0052cc;

/* Primary buttons */
background: linear-gradient(135deg, #0052cc 0%, #00a3ff 100%);
```

### Change Bot Avatar
Replace the default avatar in the bundle or add a custom image:
```html
<img src="https://yoursalon.com/bot-avatar.png" alt="Bot" />
```

### Change Position
```javascript
position: 'bottom-left',  // Move to left side
```

---

## 📱 Features Available to Users

When integrated, your chatbot provides:

| Feature | Command/Trigger |
|---------|----------------|
| **Book Appointment** | "Book an appointment", "Schedule meeting" |
| **View Services** | "Our Services", "What services do you offer?" |
| **Career Opportunities** | "Career Opportunities", "Jobs" |
| **Talk to Human** | "Talk to Human", "Connect with agent" |
| **Multilingual** | Supports EN, HI, BN, TA, MR, GU |

---

## 🔗 Data Flow

```
User Website → Chatbot Widget → Backend API → MongoDB
                                    ↓
                            Email Notifications
                                    ↓
                            Admin Dashboard
```

### Where Data Goes:
1. **Conversations** → `conversations` collection
2. **Appointments** → `appointment_appointments` collection
3. **Leads** → `leads` collection (for contact submissions)

---

## 🛠️ Troubleshooting

### Chatbot Not Appearing
1. Check browser console for errors
2. Verify script URL is accessible
3. Ensure no JavaScript blockers

### CORS Errors
```
Access to fetch at 'http://...' has been blocked by CORS policy
```
**Solution:** Add your domain to backend CORS origins.

### Connection Failed
```
Failed to fetch
```
**Solution:** 
- Verify backend is running
- Check `apiEndpoint.baseUrl` is correct
- Ensure HTTPS in production

### Widget Styling Issues
Some websites have aggressive CSS that affects the widget.
**Solution:** The widget uses `!important` declarations but you may need to increase specificity.

---

## 📞 Support

For technical support or customization requests:
- Email: support@glamourunisexsalon.com
- Check Admin Dashboard: `/appointment` for appointment issues

---

## 📊 Verification Checklist

- [ ] Chatbot bubble appears on website
- [ ] Clicking opens the chat window
- [ ] Messages send and receive correctly
- [ ] "Book an appointment" flow works
- [ ] Appointments appear in Admin Dashboard
- [ ] Email notifications are received
- [ ] Mobile responsive layout works

---

*Last Updated: January 2026*
