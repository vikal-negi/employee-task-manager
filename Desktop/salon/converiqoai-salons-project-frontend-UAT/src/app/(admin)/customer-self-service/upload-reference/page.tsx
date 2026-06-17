"use client";

import React, { useEffect, useState } from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import FileInput from "@/components/form/input/FileInput";
import TextArea from "@/components/form/input/TextArea";
import { UploadCloud, ImagePlus } from "lucide-react";

const defaultPreview = "/images/dashboard/style-board.png";

export default function UploadReferencePage() {
  const [preview, setPreview] = useState<string>(defaultPreview);
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState("No file chosen");

  useEffect(() => {
    return () => {
      if (preview && preview !== defaultPreview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const url = URL.createObjectURL(file);
      if (preview && preview !== defaultPreview) {
        URL.revokeObjectURL(preview);
      }
      setPreview(url);
    }
  };

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Upload Reference Style"
        subtitle="Drop moodboards and backstage shots so stylists can prep palettes before you arrive."
        icon={UploadCloud}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Upload Reference" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Card className="border border-gray-200/80 dark:border-gray-800">
          <CardHeader>
            <CardTitle>Upload inspiration</CardTitle>
            <p className="text-sm text-gray-500">Use the standard upload UI to stay on-brand.</p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/40 p-6 text-center">
              <UploadCloud className="h-10 w-10 mx-auto text-brand-500" />
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                Drop files or click to browse high-resolution references (PNG, JPG, HEIC)
              </p>
              <div className="mt-4">
                <FileInput onChange={handleFileChange} />
                <p className="text-xs text-gray-500 mt-2">{fileName}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Notes for stylist</label>
              <TextArea
                rows={4}
                value={notes}
                onChange={setNotes}
                placeholder="Call out must-have elements, tone preferences, or timelines"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <Button variant="outline">Reset</Button>
              <Button disabled={!preview}>Save Reference</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200/80 dark:border-gray-800">
          <CardHeader className="flex items-center justify-between">
            <div>
              <CardTitle>Preview board</CardTitle>
              <p className="text-sm text-gray-500">Mobile friendly frame matches other media cards.</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
              <ImagePlus className="h-4 w-4" /> 4:5 ratio
            </span>
          </CardHeader>
          <CardContent>
            <div className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Reference preview" className="w-full h-80 object-cover" />
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-500">
              <li>• Stylists see annotations alongside your appointment</li>
              <li>• Supports up to 20MB per upload</li>
              <li>• Originals stored for 90 days for repeat looks</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
