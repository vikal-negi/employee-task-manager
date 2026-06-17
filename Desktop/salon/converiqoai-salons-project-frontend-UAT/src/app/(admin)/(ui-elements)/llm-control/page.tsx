'use client';
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import React, { useState} from "react";
import Button from "@/components/ui/button/Button";
import Alert from "@/components/ui/alert/Alert";
import { RAGApprovalService } from '@/services/approvalServices';
import toast from 'react-hot-toast';

const DEFAULT_NUM_RESULTS = 15;
const DEFAULT_SIMILARITY_THRESHOLD = 0.5;

export default function LLMControl() {
  const [numResults, setNumResults] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      return Number(localStorage.getItem('numResults')) || DEFAULT_NUM_RESULTS;
    }
    return DEFAULT_NUM_RESULTS;
  });
  
  const [similarityThreshold, setSimilarityThreshold] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      return Number(localStorage.getItem('similarityThreshold')) || DEFAULT_SIMILARITY_THRESHOLD;
    }
    return DEFAULT_SIMILARITY_THRESHOLD;
  });

  const [alertMessage, setAlertMessage] = useState<string>("");
  const [alertType, setAlertType] = useState<"success" | "error">("success");

  const handleSave = () => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('numResults', numResults.toString());
        localStorage.setItem('similarityThreshold', similarityThreshold.toString());
        
        // Dispatch custom event to notify chat UI of settings change
        const event = new CustomEvent('llmSettingsChanged', {
          detail: {
            numResults,
            similarityThreshold
          }
        });
        window.dispatchEvent(event);

        setAlertMessage("Settings saved successfully");
        setAlertType("success");
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      setAlertMessage("Error saving settings");
      setAlertType("error");
    }

    // Clear alert after 3 seconds
    setTimeout(() => {
      setAlertMessage("");
    }, 3000);
  };

  const handleReset = () => {
    setNumResults(DEFAULT_NUM_RESULTS);
    setSimilarityThreshold(DEFAULT_SIMILARITY_THRESHOLD);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('numResults', DEFAULT_NUM_RESULTS.toString());
      localStorage.setItem('similarityThreshold', DEFAULT_SIMILARITY_THRESHOLD.toString());
      
      // Dispatch custom event to notify chat UI of settings change
      const event = new CustomEvent('llmSettingsChanged', {
        detail: {
          numResults: DEFAULT_NUM_RESULTS,
          similarityThreshold: DEFAULT_SIMILARITY_THRESHOLD
        }
      });
      window.dispatchEvent(event);

      setAlertMessage("Settings reset to default values");
      setAlertType("success");
    }

    // Clear alert after 3 seconds
    setTimeout(() => {
      setAlertMessage("");
    }, 3000);
  };

  return (
    <div>
      <PageBreadcrumb pageTitle="LLM Control" />
      {alertMessage && (
        <div className="mb-4">
          <Alert
            variant={alertType}
            title={alertType === "success" ? "Success" : "Error"}
            message={alertMessage}
            showLink={false}
          />
        </div>
      )}
      <div className="space-y-5 sm:space-y-6">
        <ComponentCard title="API Settings">
          <div className="space-y-6">
            {/* Number of Results */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Number of Results: {numResults}
              </label>
              <input
                type="range"
                min="10"
                max="50"
                value={numResults}
                onChange={(e) => setNumResults(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>10</span>
                <span>50</span>
              </div>
            </div>

            {/* Similarity Threshold */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Similarity Threshold: {similarityThreshold.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.01"
                value={similarityThreshold}
                onChange={(e) => setSimilarityThreshold(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>0.0</span>
                <span>5.0</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-2">
              <Button 
                size="md" 
                variant="outline" 
                onClick={handleReset}
              >
                Reset to Default
              </Button>
              <Button 
                size="md" 
                variant="primary" 
                onClick={handleSave}
              >
                Save Settings
              </Button>
            </div>
          </div>
        </ComponentCard>

        {/* Demo: Submit RAG/AI Approval Requests */}
        <ComponentCard title="Demo: Submit AI Safety Approval Requests">
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Click these buttons to submit different types of AI/RAG approval requests to the centralized Admin Approval Center
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <button
                onClick={() => {
                  RAGApprovalService.submitMedicalResponse(
                    'What treatments are safe during pregnancy?',
                    'Based on medical guidelines, the following treatments are generally safe...',
                    0.85,
                    'Pregnancy-related treatments'
                  );
                  toast.success('Medical response submitted to Admin Approval Center');
                }}
                className="p-4 rounded-xl border-2 border-dashed border-red-300 hover:border-solid hover:shadow-md transition-all bg-red-50 dark:bg-red-900/20"
              >
                <span className="text-2xl mb-2 block">🏥</span>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Medical Response</p>
              </button>

              <button
                onClick={() => {
                  RAGApprovalService.submitAftercareBroadcast(
                    'Remember to apply sunscreen daily after your facial treatment.',
                    'Post-facial customers',
                    'treatment_completion'
                  );
                  toast.success('Aftercare broadcast submitted to Admin Approval Center');
                }}
                className="p-4 rounded-xl border-2 border-dashed border-blue-300 hover:border-solid hover:shadow-md transition-all bg-blue-50 dark:bg-blue-900/20"
              >
                <span className="text-2xl mb-2 block">📢</span>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Aftercare Broadcast</p>
              </button>

              <button
                onClick={() => {
                  RAGApprovalService.submitSensitiveAnswerBlock(
                    'How to treat severe burns at home?',
                    'Response contained potentially harmful medical advice',
                    'high'
                  );
                  toast.success('Sensitive answer block submitted to Admin Approval Center');
                }}
                className="p-4 rounded-xl border-2 border-dashed border-orange-300 hover:border-solid hover:shadow-md transition-all bg-orange-50 dark:bg-orange-900/20"
              >
                <span className="text-2xl mb-2 block">🚫</span>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Sensitive Block</p>
              </button>

              <button
                onClick={() => {
                  RAGApprovalService.submitDoctorEscalation(
                    'Patient experiencing allergic reaction after treatment',
                    'Severe allergic reaction',
                    'urgent',
                    'Patient info: Age 28, treatment: Chemical peel, symptoms: swelling and hives'
                  );
                  toast.success('Doctor escalation submitted to Admin Approval Center');
                }}
                className="p-4 rounded-xl border-2 border-dashed border-purple-300 hover:border-solid hover:shadow-md transition-all bg-purple-50 dark:bg-purple-900/20"
              >
                <span className="text-2xl mb-2 block">🚨</span>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Submit Doctor Escalation</p>
              </button>
            </div>
            <p className="text-xs mt-4 text-center text-gray-500 dark:text-gray-400">
              All AI/RAG requests go to the centralized Admin Approval Center for unified control
            </p>
          </div>
        </ComponentCard>
      </div>
    </div>
  );
}
