"use client";

import React, { useState } from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import Select from "@/components/form/Select";
import TextArea from "@/components/form/input/TextArea";
import FileInput from "@/components/form/input/FileInput";
import { AlertTriangle, CheckCircle2, CalendarDays } from "lucide-react";

const pastAppointments = [
  {
    id: "APT-980",
    date: "12 Nov 2025",
    service: "Keratin Therapy",
    stylist: "Ryan Dsouza",
  },
  {
    id: "APT-973",
    date: "28 Oct 2025",
    service: "Balayage Refresh",
    stylist: "Priya Sen",
  },
  {
    id: "APT-961",
    date: "09 Oct 2025",
    service: "Hydration Hair Spa",
    stylist: "Mira Kapoor",
  },
];

const complaintReasons = [
  { value: "service-quality", label: "Service quality" },
  { value: "product-concern", label: "Product reaction" },
  { value: "billing", label: "Billing clarification" },
  { value: "other", label: "Other" },
];

export default function ComplaintSubmissionPage() {
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);
  const [issueType, setIssueType] = useState("");
  const [description, setDescription] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);

  const handleAttachment = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;
    const fileNames = Array.from(files).map((file) => file.name);
    setAttachments((prev) => [...prev, ...fileNames]);
  };

  const isFormReady = Boolean(selectedAppointment && issueType && description.trim());

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Complaint Submission"
        subtitle="Link issues to past appointments and upload media so the support pod can respond faster."
        icon={AlertTriangle}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Complaints" },
        ]}
      />

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Past appointments</h2>
          <p className="text-xs uppercase tracking-wide text-gray-500">Select one</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {pastAppointments.map((appointment) => (
            <button
              key={appointment.id}
              type="button"
              onClick={() => setSelectedAppointment(appointment.id)}
              className={`text-left rounded-2xl border p-4 transition shadow-sm focus:outline-hidden focus:ring-2 focus:ring-brand-200 ${
                selectedAppointment === appointment.id
                  ? "border-brand-500 bg-brand-50"
                  : "border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800"
              }`}
            >
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{appointment.service}</p>
              <p className="text-xs text-gray-500">with {appointment.stylist}</p>
              <div className="mt-3 inline-flex items-center gap-2 text-xs text-gray-500">
                <CalendarDays className="h-3.5 w-3.5" /> {appointment.date}
              </div>
              <p className="mt-4 text-xs font-medium text-gray-400">#{appointment.id}</p>
            </button>
          ))}
        </div>
      </section>

      <Card className="border border-gray-200/80 dark:border-gray-800">
        <CardHeader>
          <CardTitle>Complaint details</CardTitle>
          <p className="text-sm text-gray-500">Form appears only once an appointment is selected.</p>
        </CardHeader>
        <CardContent className="space-y-5">
          {!selectedAppointment && (
            <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 p-6 text-center">
              <AlertTriangle className="h-8 w-8 mx-auto text-amber-500" />
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                Select an appointment above to continue.
              </p>
            </div>
          )}

          {selectedAppointment && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Issue type</label>
                <Select options={complaintReasons} placeholder="Select issue" onChange={setIssueType} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                <TextArea
                  rows={4}
                  placeholder="Describe what happened. Include stylist notes, timings, or reactions."
                  value={description}
                  onChange={setDescription}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload media</label>
                <FileInput onChange={handleAttachment} />
                <p className="text-xs text-gray-500">You can upload up to 5 images/videos (25MB each).</p>
                {attachments.length > 0 && (
                  <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 p-3 text-sm text-gray-600 dark:text-gray-300">
                    {attachments.map((file) => (
                      <p key={file}>• {file}</p>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-wrap justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button disabled={!isFormReady} startIcon={<CheckCircle2 className="h-4 w-4" />}>
                  Submit Complaint
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
