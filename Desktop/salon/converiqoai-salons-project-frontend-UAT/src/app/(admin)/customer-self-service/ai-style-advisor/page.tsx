"use client";

import React, { useRef, useState } from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import TextArea from "@/components/form/input/TextArea";
import { UploadCloud, Send, Sparkles, Image as ImageIcon } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "advisor";
  text: string;
}

const initialMessages: Message[] = [
  { id: "1", sender: "advisor", text: "Hi Rhea! Ready for a festive refresh? Tell me what vibe you have in mind." },
  { id: "2", sender: "user", text: "Need something sleek for the annual gala. Open to caramel ribbons." },
  { id: "3", sender: "advisor", text: "Great! Upload a reference if you have one. Meanwhile I'll curate blends that suit your skin tone and last through humid evenings." },
];

const styleSuggestions = [
  {
    title: "Caramel Dimension Lob",
    palette: "#6B3E2E, #C98A5B, #F1D3B4",
    finish: "Gloss + soft waves",
    description: "Face-framing ribbons placed to highlight cheekbones; pairs with slick low bun for events.",
  },
  {
    title: "Molten Brunette Melt",
    palette: "#3C2A21, #7A4E32, #E5B996",
    finish: "Glass hair",
    description: "High-shine melt with invisible layers. Recommended if you prefer zero-bleed styling.",
  },
  {
    title: "Sunlit Balayage",
    palette: "#4B2F2F, #B07C55, #F4CFA5",
    finish: "Airy bends",
    description: "Painted mids with brighter ends for travel-friendly upkeep. Adds movement without heavy styling.",
  },
];

export default function AIStyleAdvisorPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [prompt, setPrompt] = useState("");
  const [uploadLabel, setUploadLabel] = useState("Upload inspiration");
  const uploadRef = useRef<HTMLInputElement | null>(null);

  const handleSend = () => {
    if (!prompt.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: prompt.trim(),
    };
    setMessages((prev) => [
      ...prev,
      newMessage,
      {
        id: `${Date.now()}-advisor`,
        sender: "advisor",
        text: "Got it! I'm crafting a moodboard preview you can review in a moment.",
      },
    ]);
    setPrompt("");
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadLabel(file.name);
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-upload`,
          sender: "user",
          text: `Uploaded reference: ${file.name}`,
        },
        {
          id: `${Date.now()}-ack`,
          sender: "advisor",
          text: "Reference received. I'll align the palette to maintain undertones and screening requirements.",
        },
      ]);
    }
  };

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="AI Style Advisor"
        subtitle="Share references, drop constraints, and review curated looks in a familiar chat-first layout."
        icon={Sparkles}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "AI Style Advisor" },
        ]}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
        <Card className="border border-gray-200/80 dark:border-gray-800">
          <CardHeader className="flex flex-col gap-2">
            <CardTitle>Advisor conversation</CardTitle>
            <p className="text-sm text-gray-500">Secure session · synced with your stylist notes</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-[380px] overflow-y-auto rounded-2xl bg-gray-50 dark:bg-gray-900/40 p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "advisor" ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                      message.sender === "advisor"
                        ? "bg-white text-gray-800 dark:bg-gray-800 dark:text-gray-100"
                        : "bg-brand-600 text-white"
                    }`}
                  >
                    <p className="font-medium capitalize mb-1 text-xs tracking-wide opacity-80">
                      {message.sender}
                    </p>
                    <p>{message.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <input
                ref={uploadRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
              <Button
                variant="outline"
                startIcon={<UploadCloud className="h-4 w-4" />}
                onClick={() => uploadRef.current?.click()}
              >
                {uploadLabel}
              </Button>
              <Button variant="outline" startIcon={<ImageIcon className="h-4 w-4" />}>
                Open lookbook
              </Button>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-4 space-y-3">
              <TextArea
                rows={3}
                placeholder="Describe occassion, outfit, or maintenance goals"
                value={prompt}
                onChange={setPrompt}
              />
              <div className="flex justify-end">
                <Button startIcon={<Send className="h-4 w-4" />} onClick={handleSend}>
                  Send Brief
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card className="border border-gray-200/80 dark:border-gray-800">
            <CardHeader>
              <CardTitle>Recommended looks</CardTitle>
              <p className="text-sm text-gray-500">
                Generated from your previous color history + uploaded inspiration.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {styleSuggestions.map((suggestion) => (
                <div key={suggestion.title} className="rounded-2xl border border-gray-100 dark:border-gray-700 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-900 dark:text-white">{suggestion.title}</p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
                      <Sparkles className="h-3.5 w-3.5" /> Trend fit
                    </span>
                  </div>
                  <p className="text-xs uppercase tracking-wide text-gray-400">Palette</p>
                  <p className="font-mono text-sm text-gray-600 dark:text-gray-300">{suggestion.palette}</p>
                  <p className="text-xs uppercase tracking-wide text-gray-400">Finish</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{suggestion.finish}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{suggestion.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
