
"use client";
import { useState, useRef, useEffect } from "react";
import { CheckCircle, Save, MessageSquare, Eye, EyeOff, Info, MessageCircle } from "lucide-react";
import Alert from "@/components/ui/alert/Alert";
import Button from "@/components/ui/button/Button";
import Label from "@/components/form/Label";
import { useRouter } from "next/navigation";
import TelegramFeedbackModule from "./feedback/feedback";

const BASE_API_URL = "https://telegram-aiagent.mobiloitte.io";
const API_PREFIX = `${BASE_API_URL}/api/telegram`;

type AlertInfo = {
  show: boolean;
  variant: 'success' | 'error';
  title: string;
  message: string;
};

type TabType = 'setup' | 'feedback';

export default function TelegramIntegrationPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<TabType>('setup');
  const [credentials, setCredentials] = useState({
    botToken: "",
  });
  const [loading, setLoading] = useState(false);
  const [alertInfo, setAlertInfo] = useState<AlertInfo | null>(null);
  const [isCredentialsEditable, setIsCredentialsEditable] = useState(true);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [showBotToken, setShowBotToken] = useState(false);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string | null>(null);
  const [showQuickTips, setShowQuickTips] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  // Fetch user ID and load credentials from API
  useEffect(() => {
    const fetchCredentials = async () => {
      try {
        // Get user ID from AuthService
        const { user } = (await import('@/services/AuthService')).default.getInstance().getState();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const currentUserId = (user as any)?.user_id || (user as any)?._id || (user as any)?.id;
        console.log("User object:", user);
        console.log("Extracted user_id:", currentUserId);
        
        
        if (currentUserId) {
          setUserId(currentUserId);
          
          // Try to fetch existing configuration
          try {
            const response = await fetch(`${API_PREFIX}/config/${currentUserId}`, {
              method: 'GET',
              headers: {
                'accept': 'application/json'
              }
            });

            if (response.ok) {
              const result = await response.json();
              if (result.success && result.data) {
                setCredentials({
                  botToken: result.data.bot_token || "",
                });
                setLastUpdatedAt(result.data.updated_at || null);
                setIsCredentialsEditable(false);
              }
            } else if (response.status === 404) {
              // No existing config found, that's okay
              console.log("No existing configuration found");
            }
          } catch (fetchError) {
            // API might not be available, continue with empty form
            console.warn("Could not fetch existing configuration:", fetchError);
          }
        }
      } catch (error) {
        console.error("Error in fetchCredentials:", error);
      }
    };

    fetchCredentials();
  }, []);

  // Save credentials to localStorage on every change
  useEffect(() => {
    localStorage.setItem("telegramCredentials", JSON.stringify(credentials));
  }, [credentials]);

  // Load audit trail metadata
  useEffect(() => {
    try {
      const meta = localStorage.getItem("telegramCredentialsMeta");
      if (meta) {
        const parsed = JSON.parse(meta);
        setLastUpdatedAt(parsed.lastUpdatedAt || null);
      }
    } catch {/* ignore */}
  }, []);

  useEffect(() => {
    if (isCredentialsEditable && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [isCredentialsEditable]);

  const handleCredentialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };


  const handleSave = async () => {
    setLoading(true);
    setAlertInfo(null);

    if (!userId) {
      setAlertInfo({
        show: true,
        variant: 'error',
        title: 'Error',
        message: 'User ID not found. Please login again.'
      });
      setLoading(false);
      setTimeout(() => setAlertInfo(null), 4000);
      return;
    }

    const configData = {
      user_id: userId,
      bot_token: credentials.botToken,
      bot_username: "", // Send empty string as backend may require this field
    };

    // Validation: check for empty fields
    if (!credentials.botToken) {
      setAlertInfo({
        show: true,
        variant: 'error',
        title: 'Validation Error',
        message: 'Please fill in all required fields.'
      });
      setLoading(false);
      setTimeout(() => setAlertInfo(null), 4000);
      return;
    }

    console.log("Sending configData:", configData);

    try {
      // Check if updating existing config
      const isUpdate = lastUpdatedAt !== null;
      const url = isUpdate
        ? `${API_PREFIX}/config/${userId}`
        : `${API_PREFIX}/config`;

      const method = isUpdate ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "accept": "application/json"
        },
        body: JSON.stringify(configData),
      });

      const result = await response.json();
      console.log("API Response:", { status: response.status, result });
      
      if (response.ok && result.success) {
        setAlertInfo({
          show: true,
          variant: 'success',
          title: 'Success!',
          message: result.message || "Configuration saved successfully."
        });
        
        if (result.data) {
          setLastUpdatedAt(result.data.updated_at || null);
        }
        setIsCredentialsEditable(false);

        // Update audit trail
        try {
          const { user } = (await import('@/services/AuthService')).default.getInstance().getState();
          const by = user?.full_name || user?.email || 'Unknown user';
          localStorage.setItem("telegramCredentialsMeta", JSON.stringify({ lastUpdatedBy: by, lastUpdatedAt: result.data?.updated_at }));
        } catch {/* ignore */}
      } else {
        const errorDetail = result.detail || result.message || "Failed to save configuration.";
        console.error("API Error:", errorDetail);
        throw new Error(errorDetail);
      }
    } catch (error: unknown) {
      console.error("Save error:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setAlertInfo({
        show: true,
        variant: 'error',
        title: 'Error',
        message: errorMessage
      });
    } finally {
      setLoading(false);
      setTimeout(() => setAlertInfo(null), 5000);
    }
  };

  // Derived validation state for enabling Save/Test buttons
  const isFormValid = credentials.botToken;

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Professional Hero Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 dark:from-gray-900 dark:via-slate-800 dark:to-blue-900 rounded-2xl shadow-2xl mb-8 mx-6 mt-6">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-20 dark:opacity-10 rounded-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-blue-500/20"></div>
          <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 100 100">
            <defs>
              <pattern id="pattern-telegram" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="40" height="40" fill="rgba(255,255,255,0.02)"></rect>
                <circle cx="20" cy="20" r="1.5" fill="rgba(255,255,255,0.1)"></circle>
                <circle cx="10" cy="10" r="0.5" fill="rgba(255,255,255,0.05)"></circle>
                <circle cx="30" cy="30" r="0.5" fill="rgba(255,255,255,0.05)"></circle>
                <circle cx="10" cy="30" r="0.5" fill="rgba(255,255,255,0.03)"></circle>
                <circle cx="30" cy="10" r="0.5" fill="rgba(255,255,255,0.03)"></circle>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern-telegram)"></rect>
          </svg>
        </div>

        <div className="relative z-10 p-8 lg:p-12">
          {/* Enhanced Breadcrumb */}
          <div className="flex items-center text-sm text-white/80 flex-shrink-0 mb-8">
            <button
              onClick={() => router.push("/")}
              className="hover:text-white cursor-pointer transition-colors duration-300 font-medium"
            >
              Home
            </button>
            <svg className="w-4 h-4 mx-3 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white font-semibold">Telegram Integration</span>
          </div>

          {/* Main Header Content */}
          <div className="flex items-start sm:items-center gap-4">
            {/* Enhanced Icon with Animation */}
            <div className="relative">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-xl">
                <MessageSquare className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              {/* Animated Ring */}
              <div className="absolute inset-0 rounded-2xl border-2 border-white/30 animate-ping"></div>
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 flex items-center gap-3">
                Telegram Integration
                <button
                  onClick={() => setShowQuickTips(!showQuickTips)}
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    showQuickTips 
                      ? "bg-white/20 text-white shadow-lg" 
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                  title="Quick Tips"
                  aria-label="Quick Tips"
                >
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </button>
              </h1>
              <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
                Integrate your Telegram bot with the platform to enable seamless communication and automation
              </p>
            </div>
          </div>

          {/* Enhanced Help Panel */}
          {showQuickTips && (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl mt-8">
              <div className="text-white">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Quick Tips
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/90">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 mt-2 flex-shrink-0"></div>
                    <p>Configure Bot Token from BotFather for Telegram Bot API</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 mt-2 flex-shrink-0"></div>
                    <p>Track user interactions and engagement metrics</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 mt-2 flex-shrink-0"></div>
                    <p>Set up webhook URL for real-time message handling</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 mt-2 flex-shrink-0"></div>
                    <p>Customize bot commands and automated responses</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 mt-2 flex-shrink-0"></div>
                    <p>Manage message templates and notification settings</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 mt-2 flex-shrink-0"></div>
                    <p>Monitor integration health and performance</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 mx-6 flex gap-3">
        <button
          onClick={() => setActiveTab('setup')}
          className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
            activeTab === 'setup'
              ? 'bg-blue-500 text-white shadow-md'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <Save className="w-4 h-4" />
          SetUp
        </button>
        <button
          onClick={() => setActiveTab('feedback')}
          className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
            activeTab === 'feedback'
              ? 'bg-blue-500 text-white shadow-md'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Feedback
        </button>
      </div>

      {/* Setup Tab Content */}
      {activeTab === 'setup' && (
      <>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200/60 dark:border-gray-700/60 p-8 mb-8 mx-6">
        {/* Credentials Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Credentials</h2>
          </div>
          {!isCredentialsEditable && (
            <Button
              onClick={() => setIsCredentialsEditable(true)}
              variant="outline"
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/30"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </Button>
          )}
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
          {/* Form Fields */}
          <div className="grid grid-cols-1 gap-6">
            {/* Bot Token */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                Bot Token
                <span className="text-red-500">*</span>
                <button type="button" className="text-blue-500 hover:text-blue-600">
                  <Info className="w-4 h-4" />
                </button>
              </Label>
              <div className="relative">
                <input
                  id="botToken"
                  name="botToken"
                  type={showBotToken ? "text" : "password"}
                  placeholder="Enter Bot Token"
                  value={credentials.botToken}
                  onChange={handleCredentialChange}
                  disabled={!isCredentialsEditable}
                  ref={firstInputRef}
                  className="w-full pr-10 px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed"
                />
                <button
                  type="button"
                  onClick={() => setShowBotToken(!showBotToken)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                >
                  {showBotToken ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Alert Message */}
          {alertInfo && alertInfo.show && (
            <Alert
              variant={alertInfo.variant}
              title={alertInfo.title}
              message={alertInfo.message}
            />
          )}

          {/* Save & Connect Button */}
          <div className="mt-6">
            <Button
              onClick={handleSave}
              disabled={loading || !isFormValid || !isCredentialsEditable}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              startIcon={loading ? undefined : <Save className="w-5 h-5" />}
            >
              {loading ? 'Saving...' : 'Save & Connect'}
            </Button>
          </div>
        </form>
      </div>

      {/* Integration Guide */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mx-6 mb-8">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Integration Guide</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
              Follow the official Telegram Bot documentation to complete your Telegram Bot integration.
            </p>
            <a
              href="https://core.telegram.org/bots/webhooks"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
            >
              View Telegram Integration Guide
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      </>
      )}

      {/* Feedback Tab Content */}
      {activeTab === 'feedback' && (
        <div className="mx-6 mb-8">
          <TelegramFeedbackModule />
        </div>
      )}
    </div>
  );
}