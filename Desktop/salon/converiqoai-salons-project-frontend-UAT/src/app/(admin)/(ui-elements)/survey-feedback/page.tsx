"use client";

import React, { useEffect, useState } from "react";
import { EnvelopeIcon, ChatIcon } from "@/icons";
import Link from "next/link";
import { SurveyIcons } from "@/components/icons/SurveyIcons";
import { createSurvey, getSurveyPublicLink } from "@/utils/api";
import { salonPulseHighlights, salonTouchpointMoments } from "@/data/salonSurveySamples";
import { CreateSurveyRequest, CreateSurveyResponse } from "@/types";
import EmailConfigModal from "@/components/EmailConfigModal";
import DashboardHeader from "@/components/header/DashboardHeader";
import { useTheme } from "@/context/ThemeContext";
import { getGlamourColors, getGoldButton, GLAMOUR_COLORS } from "@/utils/glamourTheme";
import { ClipboardList } from "lucide-react";

const SurveyFeedbackHome: React.FC = () => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"creation" | "distribution">("creation");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [createdSurvey, setCreatedSurvey] = useState<CreateSurveyResponse | null>(null);
  
  // Email modal state
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  
  // Toast notification state
  const [showToast, setShowToast] = useState(false);
  // type QuestionType = "text" | "textarea" | "rating-0-10" | "rating-1-5" | "rating-1-7";
  // legacy type kept commented to avoid unused-var lint
  // type Question = {
  //   text: string;
  //   type: QuestionType;
  //   locked?: boolean;
  //   showIf?: { dependsOnIndex: number; operator: "<" | "<=" | ">" | ">="; value: number } | null;
  // };

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  // Removed branding/template legacy state

  // Inline per-card survey states
  // const [npsScore, setNpsScore] = useState<number | null>(null); // 0-10
  // const [csatStars, setCsatStars] = useState<number | null>(null); // 1-5
  // const [cesScore, setCesScore] = useState<number | null>(null); // 1-7
  // const [activeSurvey, setActiveSurvey] = useState<"nps" | "csat" | "ces" | null>(null);

  // Simple builder: default text questions + ability to add text/MCQ
  type CustomQuestion = { id: number; text: string; type: "text" | "mcq"; options?: string[] };
  const defaultQuestions: CustomQuestion[] = [
    { id: 1, text: "What did you like the most about our product/service?", type: "text" },
    { id: 2, text: "What could we improve to serve you better?", type: "text" },
  ];
  const [customQuestions, setCustomQuestions] = useState<CustomQuestion[]>(defaultQuestions);
  const addCustomQuestion = (questionType: "text" | "mcq") => {
    const newId = Date.now();
    setCustomQuestions(prev => [
      ...prev,
      {
        id: newId,
        text: "",
        type: questionType,
        options: questionType === "mcq" ? ["Option 1", "Option 2"] : undefined,
      },
    ]);
  };
  const updateCustomQuestion = (id: number, patch: Partial<CustomQuestion>) => {
    setCustomQuestions(prev => prev.map(q => (q.id === id ? { ...q, ...patch } : q)));
  };
  const removeCustomQuestion = (id: number) => {
    setCustomQuestions(prev => prev.filter(q => q.id !== id));
  };

  // const templates = [
  //   {
  //     id: "nps" as const,
  //     title: "Net Promoter Score (NPS)",
  //     subtitle: "Measure customer loyalty and satisfaction",
  //     samples: [
  //       "On a scale of 0 to 10, how likely are you to recommend our company to a friend or colleague?",
  //       "What is the primary reason for your score?",
  //     ],
  //     accent: "bg-blue-500",
  //   },
  //   {
  //     id: "csat" as const,
  //     title: "Customer Satisfaction (CSAT)",
  //     subtitle: "Measure satisfaction with specific interactions",
  //     samples: [
  //       "On a scale of 1–5, how satisfied are you with your recent experience with our service?",
  //       "What did you like the most about your experience?",
  //     ],
  //     accent: "bg-green-500",
  //   },
  //   {
  //     id: "ces" as const,
  //     title: "Customer Effort Score (CES)",
  //     subtitle: "Measure how easy it is to interact with your company",
  //     samples: [
  //       "On a scale of 1–7, how easy was it to resolve your issue with us?",
  //       "What was the biggest challenge you faced while resolving your issue?",
  //     ],
  //     accent: "bg-purple-500",
  //   },
  // ];

  const distributionChannels = [
    {
      id: "email",
      title: "Email",
      subtitle: "Send surveys via email campaigns",
      icon: <EnvelopeIcon />,
      features: [
        "Automated scheduling",
        "Response tracking",
        "Unique tokens",
      ],
      cta: "Configure Email",
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      subtitle: "Distribute through WhatsApp messaging",
      icon: <ChatIcon />,
      features: [
        "Direct messaging",
        "Rich media support",
        "Real-time delivery",
      ],
      cta: "Configure WhatsApp",
    },
    {
      id: "chat-widget",
      title: "Chat Widget",
      subtitle: "Embed surveys in your website",
      icon: <ChatIcon />,
      features: [
        "Contextual triggers",
        "Seamless integration",
        "Custom styling",
      ],
      cta: "Configure Chat Widget",
    },
    {
      id: "ivr",
      title: "IVR",
      subtitle: "Voice-based survey collection",
      icon: <ChatIcon />,
      features: [
        "Phone surveys",
        "Voice recognition",
        "Multi-language support",
      ],
      cta: "Configure IVR",
    },
  ];

  const quickActions = [
    {
      title: "View Responses",
      description: "Analyze and manage survey responses in real-time",
      icon: <SurveyIcons.TableIcon />,
      href: "/survey-feedback/responses",
      color: "bg-green-500",
    },
  ];

  const salonExperiencePlaybooks = [
    {
      title: "Velvet Blush Loyalty Pulse",
      studio: "Bandra Flagship",
      insight: "4.8 ⭐ CSAT",
      detail: "Pair keratin gloss + hydration ampoule for 2.3x rebookings",
      pill: "Keratin Ritual",
    },
    {
      title: "Powai Texture Therapy",
      studio: "Waterside Lab",
      insight: "62% same-day rebook",
      detail: "Scalp spa add-on lifts ticket size by ₹1,950 on avg",
      pill: "Scalp Spa",
    },
    {
      title: "Bridal Concierge Board",
      studio: "Punjabi Bagh Atelier",
      insight: "92 NPS",
      detail: "Live WhatsApp look-books shorten bridal sales cycle by 8 days",
      pill: "Bridal Lab",
    },
  ];

  const openCreateModal = () => { 
    setIsCreateOpen(true); 
    setActiveTab("creation"); 
    // setActiveSurvey('nps'); 
    setErrorMessage("");
    setCreatedSurvey(null);
    setTitle("");
    setDescription("");
    // Reset to defaults on open
    setCustomQuestions(defaultQuestions);
  };
  const closeCreateModal = () => { 
    setIsCreateOpen(false); 
    // setActiveSurvey(null); 
    setErrorMessage("");
    setCreatedSurvey(null);
    setTitle("");
    setDescription("");
  };

  const openEmailModal = () => {
    if (!createdSurvey) {
      setErrorMessage("Please create a survey first before sending emails");
      return;
    }
    console.log('Opening email modal with survey:', createdSurvey);
    setIsEmailModalOpen(true);
  };

  const closeEmailModal = () => {
    setIsEmailModalOpen(false);
    // Also close the create modal to go back to main page
    setIsCreateOpen(false);
    setActiveTab("creation");
    // setActiveSurvey(null);
    setCreatedSurvey(null);
    setTitle("");
    setDescription("");
  };

  // Lock background scroll when modal is open
  useEffect(() => {
    if (isCreateOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev || "";
      };
    }
  }, [isCreateOpen]);

  // Removed legacy builder helpers

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    
    try {
      // Validate required fields
      if (!title.trim()) {
        setErrorMessage("Survey title is required");
        setIsSubmitting(false);
        return;
      }

      // Validate character length
      const titleLength = title.trim().length;
      if (titleLength < 3) {
        setErrorMessage("Survey title must be at least 3 characters long");
        setIsSubmitting(false);
        return;
      }
      if (titleLength > 50) {
        setErrorMessage("Survey title must not exceed 50 characters");
        setIsSubmitting(false);
        return;
      }

      // Prepare survey data - backend only accepts title and description
      const surveyData: CreateSurveyRequest = {
        title: title.trim(),
        description: description.trim() || undefined,
      };

      // Call the API
      const response = await createSurvey(surveyData);
      console.log('Survey created successfully:', response);
      
      // Construct public link from environment variable instead of using hardcoded URL from API
      const publicLink = getSurveyPublicLink(response.survey_id);
      
      // Store the created survey data with constructed public link
      setCreatedSurvey({
        ...response,
        public_link: publicLink,
      });
      
      // Show toast notification
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 1000);
      
      // After publishing, jump to Distribution tab and keep modal open
      // setActiveSurvey(null);
      setActiveTab("distribution");
      
    } catch (error) {
      console.error("Error creating survey:", error);
      setErrorMessage(error instanceof Error ? error.message : "Failed to create survey. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const recentSurveys = [
    {
      id: 1,
      title: "Bandra Keratin Ritual Pulse",
      responses: 124,
      status: "Active",
      createdDate: "2025-01-07",
      studio: "Velvet Blush Flagship",
    },
    {
      id: 2,
      title: "Powai Texture Therapy Check-in",
      responses: 98,
      status: "Active",
      createdDate: "2025-01-05",
      studio: "Waterside Lab",
    },
    {
      id: 3,
      title: "Bridal Concierge CSAT",
      responses: 46,
      status: "Completed",
      createdDate: "2025-01-04",
      studio: "Punjabi Bagh Atelier",
    },
  ];

  return (
    <div className="space-y-8 pt-20">
      {/* Dashboard Header */}
      <div className="mb-8">
        <DashboardHeader
          title="Survey & Feedback"
          subtitle="Create, manage, and analyze surveys to gather valuable feedback from your audience"
          icon={ClipboardList}
          variant="hero"
          size="lg"
          breadcrumbs={[
            { label: 'Home', href: '/Home' },
            { label: 'Survey & Feedback' }
          ]}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Create Survey - embedded card (no sidebar route) */}
        <button
          onClick={openCreateModal}
          className="text-left group bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-all ease-in-out border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg text-white" style={{ background: GLAMOUR_COLORS.gold }}>
              <SurveyIcons.PlusIcon />
            </div>
            <SurveyIcons.ArrowRightIcon className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Create New Survey
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Start building your survey with our easy-to-use form builder
          </p>
        </button>
        {quickActions.map((action, index) => (
          <Link
            key={index}
            href={action.href}
            className="group bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-all ease-in-out border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${action.color} text-white`}>
                {action.icon}
              </div>
              <SurveyIcons.ArrowRightIcon className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {action.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {action.description}
            </p>
          </Link>
        ))}
      </div>

      {/* Salon Playbooks */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {salonExperiencePlaybooks.map((playbook) => (
          <div key={playbook.title} className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{playbook.studio}</p>
              <span className="text-xs font-semibold" style={{ color: colors.iconGold }}>{playbook.insight}</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">{playbook.title}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{playbook.detail}</p>
            <span 
              className="mt-3 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                background: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.2)",
                color: colors.iconGold,
              }}
            >{playbook.pill}</span>
          </div>
        ))}
      </div>

      {/* Salon Pulse Highlights */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {salonPulseHighlights.map((highlight) => (
          <div 
            key={highlight.id} 
            className="rounded-2xl border p-5 shadow-sm"
            style={{
              borderColor: colors.borderGold,
              background: theme === "dark" 
                ? "linear-gradient(to bottom right, rgba(18,18,20,0.65), rgba(18,18,20,0.65), rgba(212,175,55,0.05))"
                : "linear-gradient(to bottom right, rgba(255,255,255,0.85), rgba(255,255,255,0.85), rgba(212,175,55,0.08))",
            }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold" style={{ color: colors.text }}>{highlight.salon}</h3>
              <span className="text-xs font-semibold" style={{ color: colors.iconGold }}>{highlight.metric}</span>
            </div>
            <p className="mt-2 text-sm" style={{ color: colors.textMuted }}>{highlight.detail}</p>
            <div className="mt-3 flex items-center justify-between text-xs" style={{ color: colors.textMuted }}>
              <span>{highlight.trend}</span>
              <span className="font-semibold" style={{ color: colors.iconGold }}>{highlight.focusService}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Survey Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeCreateModal}
          />
          <div className="relative z-[10000] w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Create Survey</h3>
              <button onClick={closeCreateModal} className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200" aria-label="Close">
                <span className="block text-xl leading-none">&times;</span>
              </button>
            </div>
            {/* Tabs */}
            <div className="mb-4 flex items-center gap-2">
              <button type="button" onClick={() => setActiveTab("creation")} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === "creation" ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-300"}`}>Survey Creation</button>
              <button type="button" onClick={() => setActiveTab("distribution")} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === "distribution" ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-300"}`}>Distribution</button>
            </div>

            {/* Error Messages */}

            {errorMessage && (
              <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-red-800 dark:text-red-200">{errorMessage}</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Simplified Survey Creation Form */}
              {activeTab === "creation" && (
                <div className="space-y-6">
                  {/* Survey Details */}
                  <section className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 bg-white dark:bg-gray-800">
                    <h5 className="font-semibold text-gray-900 dark:text-white mb-4">Survey Details</h5>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Survey Title *</label>
                        <input 
                          value={title} 
                          onChange={(e)=>setTitle(e.target.value)} 
                          placeholder="Enter survey title..." 
                          maxLength={50}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white" 
                        />
                        {title.length < 3 && title.length > 0 && (
                          <p className="mt-1 text-xs text-red-500">Minimum 3 characters required</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                        <textarea 
                          value={description} 
                          onChange={(e)=>setDescription(e.target.value)} 
                          placeholder="Enter survey description..." 
                          rows={4} 
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white" 
                        />
                      </div>
                    </div>
                    <div 
                      className="mt-4 p-3 rounded-lg"
                      style={{
                        background: theme === "dark" ? "rgba(212,175,55,0.15)" : "rgba(212,175,55,0.2)",
                      }}
                    >
                      <p className="text-sm" style={{ color: colors.iconGold }}>
                        <strong>Note:</strong> This will create a simple feedback survey. Users will be able to rate their experience (0-10) and provide comments.
                      </p>
                    </div>
                  </section>

                  {/* Questions Builder (client-only, not sent to backend yet) */}
                  <section className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 bg-white dark:bg-gray-800">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="font-semibold text-gray-900 dark:text-white">Questions</h5>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => addCustomQuestion("text")} className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">Add Text</button>
                        <button type="button" onClick={() => addCustomQuestion("mcq")} className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">Add MCQ</button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {customQuestions.map((q, idx) => (
                        <div key={q.id} className="rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                          <div className="flex items-start gap-3">
                            <span className="mt-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-300">{idx + 1}</span>
                            <div className="flex-1 space-y-2">
                              <input
                                value={q.text}
                                onChange={e => updateCustomQuestion(q.id, { text: e.target.value })}
                                placeholder={q.type === "text" ? "Enter question (text)" : "Enter question (MCQ)"}
                                className="w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />

                              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">{q.type.toUpperCase()}</span>
                                {q.type === "mcq" && (
                                  <button type="button" onClick={() => updateCustomQuestion(q.id, { options: [...(q.options || []), `Option ${((q.options||[]).length)+1}`] })} className="px-2 py-1 rounded border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700">Add Option</button>
                                )}
                              </div>

                              {q.type === "mcq" && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {(q.options || []).map((opt, oi) => (
                                    <input
                                      key={oi}
                                      value={opt}
                                      onChange={e => {
                                        const next = [...(q.options || [])];
                                        next[oi] = e.target.value;
                                        updateCustomQuestion(q.id, { options: next });
                                      }}
                                      className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                            <button type="button" onClick={() => removeCustomQuestion(q.id)} className="p-2 text-gray-400 hover:text-red-600" aria-label="Remove question">×</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {activeTab === "distribution" && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Survey Distribution</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Choose how to reach your audience across multiple channels</p>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {distributionChannels.map((ch) => (
                      <div key={ch.id} className="rounded-xl border border-gray-200 dark:border-gray-700 p-5">
                        <div className="flex items-start gap-3 mb-3">
                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-white">
                            {ch.icon}
                          </span>
                          <div>
                            <div className="text-base font-semibold text-gray-900 dark:text-white">{ch.title}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">{ch.subtitle}</div>
                          </div>
                        </div>
                        <div className="mb-4">
                          <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Features:</div>
                          <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-400 space-y-1">
                            {ch.features.map((f, i) => (
                              <li key={i}>{f}</li>
                            ))}
                          </ul>
                        </div>
                        <button 
                          type="button" 
                          onClick={ch.id === "email" ? openEmailModal : undefined}
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          {ch.cta}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Removed old builder entirely per new layout */}
              {activeTab === "creation" && (
                <div className="flex items-center justify-end pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="px-4 py-2 rounded-lg text-white disabled:opacity-60"
                    style={getGoldButton(theme, "primary")}
                  >{isSubmitting ? 'Publishing...' : 'Publish Survey'}</button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Salon Journey Moments */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Salon Journey Moments</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Map feedback touchpoints across concierge, clinic, floor, and rebooking pods</p>
          </div>
          <span className="text-xs font-semibold" style={{ color: colors.iconGold }}>Powered by Salon AI playbooks</span>
        </div>
        <div className="space-y-4">
          {salonTouchpointMoments.map((moment) => (
            <div key={moment.stage} className="rounded-2xl border border-gray-200 dark:border-gray-700 p-4 flex flex-col gap-2 bg-gray-50/70 dark:bg-gray-900/50">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">{moment.stage}</h3>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-300">{moment.owner}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">{moment.description}</p>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                <p className="font-semibold text-gray-700 dark:text-gray-200">Cue:</p>
                <p>{moment.sampleQuestion}</p>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400"><span className="font-semibold text-gray-700 dark:text-gray-200">Automation:</span> {moment.automation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Surveys */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Recent Surveys
          </h2>
          <Link
            href="/survey-feedback/dashboard"
            style={{ color: colors.iconGold }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = GLAMOUR_COLORS.gold;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = colors.iconGold;
            }}
            className="font-medium"
          >
            View All
          </Link>
        </div>
        
        <div className="space-y-4">
          {recentSurveys.map((survey) => (
            <div
              key={survey.id}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {survey.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-600 dark:text-gray-400">
                  <span>{survey.responses} responses</span>
                  <span>Created: {survey.createdDate}</span>
                  {survey.studio && <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: colors.iconGold }}>Studio: {survey.studio}</span>}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    survey.status === "Active"
                      ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                      : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                  }`}
                >
                  {survey.status}
                </span>
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <SurveyIcons.ArrowRightIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Email Configuration Modal */}
      {createdSurvey && (
        <EmailConfigModal
          isOpen={isEmailModalOpen}
          onClose={closeEmailModal}
          surveyId={createdSurvey.survey_id}
          surveyTitle={title}
          publicLink={createdSurvey.public_link || getSurveyPublicLink(createdSurvey.survey_id)}
        />
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-[10001] animate-fade-in">
          <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">Survey created successfully!</span>
          </div>
        </div>
      )}

    </div>
  );
};

export default SurveyFeedbackHome;
