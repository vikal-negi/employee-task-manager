"use client";

import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { submitSurveyFeedback } from "@/utils/api";

type SurveyType = 'nps' | 'csat' | 'ces';

export default function PublicSurveyPage() {
  const params = useParams();
  const surveyId = Array.isArray(params?.id) ? params.id[0] : (params?.id as string);

  // Form state
  const [rating, setRating] = useState<number | null>(null);
  const [comments, setComments] = useState("");
  const [likeMost, setLikeMost] = useState("");
  const [improveBetter, setImproveBetter] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [emailFromUrl, setEmailFromUrl] = useState<string>("");
  const [emailInput, setEmailInput] = useState<string>("");
  const [error, setError] = useState("");
  const [surveyType, setSurveyType] = useState<SurveyType>('nps');

  // Capture email and survey type from query string
  const searchParams = useSearchParams();
  useEffect(() => {
    try {
      const email = searchParams?.get("email")?.trim() || "";
      const type = searchParams?.get("type")?.toLowerCase() as SurveyType;
      setEmailFromUrl(email);
      if (type && ['nps', 'csat', 'ces'].includes(type)) {
        setSurveyType(type);
      }
    } catch { }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const effectiveEmail = (emailFromUrl || emailInput).trim();
      if (!effectiveEmail) {
        throw new Error("Please enter your email to submit.");
      }

      if (rating === null) {
        throw new Error("Please select a rating before submitting.");
      }

      // Build comment including default question answers
      const combinedCommentParts: string[] = [];
      if (comments.trim()) combinedCommentParts.push(`General Comment: ${comments.trim()}`);
      if (likeMost.trim()) combinedCommentParts.push(`Liked Most: ${likeMost.trim()}`);
      if (improveBetter.trim()) combinedCommentParts.push(`Improve Suggestion: ${improveBetter.trim()}`);

      // Submit feedback to backend
      const feedbackData = {
        email: effectiveEmail,
        rating: rating,
        comment: combinedCommentParts.join(" | "),
      };

      console.log('📝 Submitting survey feedback:', {
        surveyId,
        surveyType,
        ...feedbackData,
      });

      const response = await submitSurveyFeedback(surveyId, feedbackData);

      console.log('✅ Feedback submitted successfully:', response);
      setSubmitted(true);
    } catch (err) {
      console.error('❌ Submit survey error:', err);
      setError(err instanceof Error ? err.message : "Failed to submit feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Success state
  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-50 dark:bg-gray-950 flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-[32px] shadow-[0_30px_100px_-40px_rgba(0,0,0,0.1)] border border-brand-100 dark:border-gray-800 p-12 text-center">
          <div className="text-5xl mb-6">✨</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 font-heading">Thank you!</h1>
          <p className="text-brand-600 dark:text-brand-400 font-medium">Your feedback has been recorded. We appreciate your journey with us.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-50 dark:bg-gray-950 flex items-center justify-center p-6 md:p-8">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-[32px] shadow-[0_40px_120px_-60px_rgba(0,0,0,0.15)] border border-brand-100 dark:border-gray-800 p-8 md:p-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">Salon Feedback</h1>
          <p className="text-base text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">Your experience helps us curate the ultimate minimalist luxury.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Email input fallback */}
          {!emailFromUrl && (
            <section>
              <label className="block text-xs font-bold uppercase tracking-widest text-brand-500 mb-2">
                Your email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full p-4 border border-brand-100 dark:border-gray-700 rounded-2xl bg-brand-50/30 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-medium"
                placeholder="name@example.com"
                required
              />
            </section>
          )}

          {/* Rating Section */}
          <section>
            {surveyType === 'nps' && (
              <>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-500 mb-4">
                  How likely are you to recommend us?
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {Array.from({ length: 11 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i)}
                      className={`w-11 h-11 rounded-full border text-sm font-bold transition-all duration-300 ${rating === i
                          ? "bg-brand-500 text-white border-brand-500 shadow-lg shadow-brand-500/30 scale-110"
                          : "bg-white dark:bg-gray-800 text-brand-600 dark:text-brand-400 border-brand-100 dark:border-gray-700 hover:border-brand-500 hover:bg-brand-50"
                        }`}
                      aria-label={`Score ${i}`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </>
            )}

            {surveyType === 'csat' && (
              <>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-500 mb-4">
                  How satisfied are you with your visit?
                </label>
                <div className="flex items-center gap-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i + 1)}
                      aria-label={`Rate ${i + 1}`}
                      className="text-5xl transition-all duration-300 hover:scale-125 filter drop-shadow-sm"
                    >
                      <span className={`${(rating || 0) > i ? 'text-brand-500' : 'text-brand-100 dark:text-gray-700'}`}>★</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {surveyType === 'ces' && (
              <>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-500 mb-4">
                  How easy was your experience today?
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i + 1)}
                      className={`w-11 h-11 rounded-2xl border text-sm font-bold transition-all duration-300 ${rating === i + 1
                          ? "bg-brand-600 text-white border-brand-600 shadow-lg shadow-brand-600/30 scale-110"
                          : "bg-white dark:bg-gray-800 text-brand-700 dark:text-brand-400 border-brand-100 dark:border-gray-700 hover:border-brand-500 hover:bg-brand-50"
                        }`}
                      aria-label={`Score ${i + 1}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>

          {/* Description Section */}
          <section>
            <label className="block text-xs font-bold uppercase tracking-widest text-brand-500 mb-2">
              Tell us more about your journey
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={4}
              className="w-full p-4 border border-brand-100 dark:border-gray-700 rounded-2xl bg-brand-50/30 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-medium resize-none"
              placeholder="Your thoughts help us refine our service..."
            />
          </section>

          {/* Default Questions */}
          <section className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-brand-500 mb-2">
                What did you like the most?
              </label>
              <textarea
                value={likeMost}
                onChange={(e) => setLikeMost(e.target.value)}
                rows={3}
                className="w-full p-4 border border-brand-100 dark:border-gray-700 rounded-2xl bg-brand-50/30 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-medium resize-none"
                placeholder="Share what stood out to you..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-brand-500 mb-2">
                What could we improve?
              </label>
              <textarea
                value={improveBetter}
                onChange={(e) => setImproveBetter(e.target.value)}
                rows={3}
                className="w-full p-4 border border-brand-100 dark:border-gray-700 rounded-2xl bg-brand-50/30 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-medium resize-none"
                placeholder="Your suggestions help us improve..."
              />
            </div>
          </section>

          <div className="flex items-center justify-center pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="w-full md:w-auto px-10 py-4 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-bold shadow-lg shadow-brand-500/30 transition-all active:scale-95 disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


