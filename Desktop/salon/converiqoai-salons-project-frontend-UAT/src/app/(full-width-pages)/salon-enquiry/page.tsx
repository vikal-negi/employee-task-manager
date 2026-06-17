"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Sparkles, UploadCloud, ShieldAlert, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

type ServiceType =
  | "Haircut"
  | "Hair Color"
  | "Beard Grooming"
  | "Facial"
  | "Makeup"
  | "Bridal"
  | "Body Grooming"
  | "Spa";

type GenderPreference = "Female" | "Male" | "Any";

interface EnquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  preferredService: ServiceType;
  preferredStylist: string;
  genderPreference: GenderPreference;
  sessionType: "In-Salon" | "At Home";
  budgetRange: number;
  notes: string;
  whatsappOptIn: boolean;
}

const DEFAULT_FORM: EnquiryFormState = {
  fullName: "",
  email: "",
  phone: "",
  preferredService: "Haircut",
  preferredStylist: "",
  genderPreference: "Any",
  sessionType: "In-Salon",
  budgetRange: 80,
  notes: "",
  whatsappOptIn: true,
};

const SERVICE_OPTIONS: ServiceType[] = [
  "Haircut",
  "Hair Color",
  "Beard Grooming",
  "Facial",
  "Makeup",
  "Bridal",
  "Body Grooming",
  "Spa",
];

const RAG_CARDS = [
  {
    tone: "🟩",
    title: "General Style Guidance",
    copy: "Share inspirations, preferred textures, and budget expectations. Our stylists curate a personalised menu with transparent pricing.",
  },
  {
    tone: "🟧",
    title: "Availability & Timing",
    copy: "Talk to us about preferred stylists, festival rush, or bridal slots. We will confirm wait-times and trial schedules instantly.",
  },
  {
    tone: "🟥",
    title: "Medical/Skin Concerns",
    copy: "For allergies, scalp conditions or burns please consult a dermatologist. We can only log the concern and loop in our care desk.",
  },
];

const uploadReferenceImage = async (file: File): Promise<string | null> => {
  try {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  } catch (error) {
    console.error("Image upload failed:", error);
    return null;
  }
};

const SalonEnquiryPage = () => {
  const [formState, setFormState] = useState<EnquiryFormState>(DEFAULT_FORM);
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const budgetLabel = useMemo(() => {
    if (formState.budgetRange <= 50) return "₹1.5K - ₹3K";
    if (formState.budgetRange <= 75) return "₹3K - ₹6K";
    if (formState.budgetRange <= 90) return "₹6K - ₹12K";
    return "₹12K+ Signature";
  }, [formState.budgetRange]);

  const handleInputChange = (field: keyof EnquiryFormState, value: EnquiryFormState[typeof field]) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileDrop = (files: FileList | null) => {
    if (!files || !files[0]) return;
    const file = files[0];
    if (!file.type.startsWith("image/")) {
      setToast({ type: "error", message: "Please upload an image file (jpg/png/webp)." });
      return;
    }
    setReferenceFile(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setToast(null);

    try {
      let referenceImageData: string | null = null;
      if (referenceFile) {
        referenceImageData = await uploadReferenceImage(referenceFile);
      }

      const payload = {
        name: formState.fullName,
        email: formState.email,
        phone: formState.phone,
        source: "Salon Enquiry Widget",
        interest: formState.preferredService,
        message: formState.notes || "Salon service enquiry",
        lead_metadata: {
          preferredService: formState.preferredService,
          preferredStylist: formState.preferredStylist || "Open",
          genderPreference: formState.genderPreference,
          sessionType: formState.sessionType,
          budgetEstimate: budgetLabel,
          whatsappOptIn: formState.whatsappOptIn,
          referenceImageData,
          ragLabel: formState.notes.toLowerCase().includes("allergy") ? "🟥" : "🟩",
          submittedAt: new Date().toISOString(),
        },
      };

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(text || "Unable to submit enquiry");
      }

      setToast({ type: "success", message: "Salon concierge has your request! They’ll call you back shortly." });
      setFormState(DEFAULT_FORM);
      setReferenceFile(null);
    } catch (error) {
      console.error(error);
      setToast({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-amber-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-600 via-pink-500 to-amber-400 text-white shadow-xl"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_rgba(255,255,255,0.35)_1px,_transparent_1px)] [background-size:22px_22px]" />
          <div className="relative z-10 grid gap-8 p-8 lg:grid-cols-2">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest">
                <Sparkles className="h-4 w-4" />
                Salon Concierge
              </span>
              <h1 className="text-4xl font-bold leading-tight">
                Tell us the look. We orchestrate stylists, slots and after-care for you.
              </h1>
              <p className="text-white/85 text-sm sm:text-base">
                Choose your service, flag allergies, add inspo photos and opt into WhatsApp. The lead drops straight into CRM
                with stylist routing, so no enquiry is missed.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-white/90">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">Patch tests & trials</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">Bridal pods</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">Home visits</span>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <Image
                src="/banner.png"
                alt="Salon concierge illustration"
                fill
                className="object-cover rounded-2xl opacity-90"
                priority={false}
              />
            </div>
          </div>
        </motion.section>

        <div className="grid gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 rounded-3xl bg-white shadow-lg border border-rose-100"
          >
            <form onSubmit={handleSubmit} className="space-y-8 p-6 sm:p-10">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-gray-900">Salon Enquiry Widget</h2>
                <p className="text-sm text-gray-500">Please share guest details and we’ll reach out in 15 minutes.</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-1 text-sm font-medium text-gray-700">
                  Full name
                  <input
                    required
                    className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                    value={formState.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-sm font-medium text-gray-700">
                  Email
                  <input
                    required
                    type="email"
                    className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                    value={formState.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-sm font-medium text-gray-700">
                  Phone
                  <input
                    required
                    type="tel"
                    className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                    value={formState.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-sm font-medium text-gray-700">
                  Preferred service
                  <select
                    className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                    value={formState.preferredService}
                    onChange={(e) => handleInputChange("preferredService", e.target.value as ServiceType)}
                  >
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service}>{service}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1 text-sm font-medium text-gray-700">
                  Preferred stylist (optional)
                  <input
                    placeholder="Any, or name of stylist"
                    className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                    value={formState.preferredStylist}
                    onChange={(e) => handleInputChange("preferredStylist", e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-sm font-medium text-gray-700">
                  Gender preference
                  <select
                    className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                    value={formState.genderPreference}
                    onChange={(e) => handleInputChange("genderPreference", e.target.value as GenderPreference)}
                  >
                    <option value="Any">Any</option>
                    <option value="Female">Female Stylist</option>
                    <option value="Male">Male Stylist</option>
                  </select>
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
                  <p className="text-sm font-semibold text-gray-700">Session type</p>
                  <div className="grid grid-cols-2 gap-3">
                    {["In-Salon", "At Home"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleInputChange("sessionType", type as EnquiryFormState["sessionType"])}
                        className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                          formState.sessionType === type
                            ? "border-rose-400 bg-rose-50 text-rose-600"
                            : "border-gray-200 bg-white text-gray-600"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 rounded-2xl border border-gray-100 bg-gray-50/60 p-4">
                  <div className="flex items-center justify-between text-sm font-semibold text-gray-700">
                    <span>Budget range</span>
                    <span className="text-rose-500">{budgetLabel}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={formState.budgetRange}
                    onChange={(e) => handleInputChange("budgetRange", Number(e.target.value))}
                    className="w-full accent-rose-500"
                  />
                </div>
              </div>

              <label className="space-y-2 text-sm font-medium text-gray-700">
                Additional notes (festival looks, allergies, past stylist, etc.)
                <textarea
                  rows={4}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                  value={formState.notes}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                />
              </label>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Upload reference image (optional)</p>
                <label
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFileDrop(e.dataTransfer.files);
                  }}
                  className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/30 px-6 py-10 text-center text-sm text-gray-500 transition hover:border-rose-400 hover:bg-rose-50/70"
                >
                  <UploadCloud className="h-8 w-8 text-rose-400" />
                  {referenceFile ? (
                    <>
                      <span className="font-medium text-gray-900">{referenceFile.name}</span>
                      <button
                        type="button"
                        className="text-xs text-rose-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          setReferenceFile(null);
                        }}
                      >
                        Remove
                      </button>
                    </>
                  ) : (
                    <>
                      <span>Drag & drop inspiration, or click to browse</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileDrop(e.target.files)}
                      />
                    </>
                  )}
                </label>
              </div>

              <label className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={formState.whatsappOptIn}
                  onChange={(e) => handleInputChange("whatsappOptIn", e.target.checked)}
                  className="mt-1 rounded border-gray-300 text-rose-500 focus:ring-rose-400"
                />
                <span className="flex-1">
                  I agree to receive booking updates & curated offers on WhatsApp.
                </span>
                <MessageCircle className="text-green-500" size={18} />
              </label>

              {toast && (
                <div
                  className={`rounded-2xl border px-4 py-3 text-sm ${
                    toast.type === "success"
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {toast.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-2xl bg-gradient-to-r from-rose-600 to-pink-500 py-3 text-base font-semibold text-white shadow-lg transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 rounded-3xl border border-rose-100 bg-white p-6 shadow-lg"
          >
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-900">RAG guardrails</h3>
              <p className="text-sm text-gray-500">
                We classify every enquiry to keep service info accessible and medical guidance protected.
              </p>
            </div>
            <div className="space-y-4">
              {RAG_CARDS.map((card) => (
                <div key={card.title} className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4">
                  <p className="text-sm font-semibold text-gray-800">
                    {card.tone} {card.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{card.copy}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50/80 p-4 text-sm text-amber-800 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 mt-0.5" />
              <p>
                For burns, severe reactions or ongoing medical treatment we only log the incident and escalate to the customer
                care team. No medical advice is provided on chat.
              </p>
            </div>

            <div className="rounded-2xl border border-green-100 bg-green-50 p-4 text-sm text-green-800">
              <p className="font-semibold">Turnaround promise</p>
              <p className="mt-1 text-gray-600">
                Leads auto-sync into CRM, tagged by branch, stylist and rag label. Salon admins get instant Slack/WhatsApp alerts
                so high-value bridal enquiries are prioritised.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SalonEnquiryPage;

