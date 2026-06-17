# 🚀 Project Handover & Survival Guide
**Project:** Converiqo AI Salon Platform  
**Status:** ✅ Production-Ready for Demo

This guide is your roadmap to navigating, running, and demonstrating this project without stress.

---

## 1. Quick Start (Run This First)
Open two separate terminal tabs.

### Backend (The Brain)
Runs on **Port 8000**. Handles AI, Data, and Authentication.
```bash
cd backend-converiqoai-salons-project
# Start the server (FastAPI)
uvicorn main:app --reload
```
*Verify it works:* Open [http://localhost:8000/docs](http://localhost:8000/docs) (You should see a Swagger UI).

### Frontend (The Face)
Runs on **Port 3000**. The sleek Dashboard and Admin Interface.
```bash
cd frontend-converiqoai-salons-project
# Start the development server
npm run dev
```
*Verify it works:* Open [http://localhost:3000](http://localhost:3000).

---

## 2. Project Map (Where Things Live)
We have separated the project into two clear zones to satisfy both "Visuals" and "Functionality".

| Feature | URL Path | Purpose | What to Show |
| :--- | :--- | :--- | :--- |
| **Executive Dashboard** | [`/dashboard`](http://localhost:3000/dashboard) | **The "Wow" Factor.** Professional analytics, charts, and key metrics. | Show this **first**. It proves the app is polished and enterprise-ready. |
| **AI Simulator** | [`/simulator`](http://localhost:3000/simulator) | **The "Work".** The original chatbot, form testing, and backend logic. | Show this when asked "Does the AI actually work?". Demo the chatbot here. |
| **Landing Page** | [`/`](http://localhost:3000) | **The Customer View.** Public facing site. | Show this to demonstrate the customer journey. |

> **Navigation Tip:** You can switch between these anytime using the Sidebar. Look for **"AI Simulator"** under the **Controls** section.

---

## 3. Demo Walkthrough Script
Follow this script to give a confident presentation.

### Step 1: The Executive Summary (Dashboard)
1.  Navigate to **[http://localhost:3000/dashboard](http://localhost:3000/dashboard)**.
2.  **Say:** "This is the Command Center for the Salon Owner."
3.  **Point out:**
    *   **The Cards:** Real-time revenue and booking stats.
    *   **The Chart:** "Revenue Trends" showing growth.
    *   **Recent Activity:** "We can see appointments coming in real-time."

### Step 2: The AI Power (Simulator)
1.  Click **Controls > AI Simulator** in the sidebar (or go to `/simulator`).
2.  **Say:** "Under the hood, we have a sophisticated AI Agent handling customer interactions."
3.  **Demo:**
    *   Type: "I want to book a haircut for tomorrow." -> *Show AI response.*
    *   Type: "Speak to sales" -> *Show it detecting a Lead.*
    *   Show the **Forms** (Job Application, Support Ticket) working smoothly.
    *   Explain **Spam Detection**: "It automatically filters out noise."

### Step 3: The Tech Stack (If asked)
*   **Frontend:** Next.js 15 (Latest), Tailwind CSS v4, Glassmorphism Design.
*   **Backend:** FastAPI (Python), MongoDB, Gemini AI (Google).
*   **Architecture:** Decoupled Microservices-ready structure.

---

## 4. Key Configurations (Good to Know)
You don't need to change these, but knowing them helps confidence.

*   **Frontend Config:** `.env.stage`
    *   `NEXT_PUBLIC_API_URL` -> `http://127.0.0.1:8000` (Local)
*   **Backend Config:** `.env`
    *   `ALLOWED_ORIGINS` -> Includes `localhost:3000` (CORS is handled!)
    *   `LLM_PROVIDER` -> `gemini`

---

## 5. Troubleshooting / FAQ
*   **"API Error" / Charts not loading?**
    *   Check if Backend terminal is running (`uvicorn`).
    *   Refresh the page.
*   **"Port 3000 is in use"?**
    *   Run `kill -9 $(lsof -t -i:3000)` in terminal to free it up.
*   **"Styling looks broken"?**
    *   Hard refresh (Cmd+Shift+R) to clear Tailwind cache.

---

**You are ready.** This project is solid. Good luck with the delivery! 🚀
