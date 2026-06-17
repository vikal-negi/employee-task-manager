"use client";

import React, { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import TextArea from "@/components/form/input/TextArea";
import { ArrowLeft, MessageCircleMore, Ticket } from "lucide-react";

interface TimelineEvent {
  title: string;
  timestamp: string;
  description: string;
}

interface AgentReply {
  id: string;
  author: string;
  role: string;
  timestamp: string;
  message: string;
}

interface TicketDetail {
  id: string;
  service: string;
  status: string;
  date: string;
  stylist: string;
  timeline: TimelineEvent[];
  replies: AgentReply[];
  attachments: string[];
}

const ticketDetails: Record<string, TicketDetail> = {
  "TIC-2041": {
    id: "TIC-2041",
    service: "Keratin Therapy",
    status: "In Progress",
    date: "12 Nov 2025",
    stylist: "Ryan Dsouza",
    timeline: [
      {
        title: "Complaint submitted",
        timestamp: "12 Nov · 09:12 AM",
        description: "Customer shared frizz reappearance within 24 hours and uploaded photos.",
      },
      {
        title: "Agent assigned",
        timestamp: "12 Nov · 10:05 AM",
        description: "Helpdesk agent (Anika) reviewing formulation log and product batch.",
      },
      {
        title: "Awaiting stylist report",
        timestamp: "13 Nov · 11:30 AM",
        description: "Salon team validating ironing temperature documented on station tablet.",
      },
    ],
    replies: [
      {
        id: "r1",
        author: "Anika Rao",
        role: "Helpdesk Lead",
        timestamp: "12 Nov · 10:07 AM",
        message:
          "Thanks for flagging this, Rhea. I've notified the salon lead and requested the product photos. Expect an update in 24 hrs.",
      },
      {
        id: "r2",
        author: "Ryan Dsouza",
        role: "Senior Stylist",
        timestamp: "12 Nov · 06:35 PM",
        message:
          "I have reviewed the log and will redo the sealing step if needed. Could you confirm if you washed hair within 48 hrs?",
      },
    ],
    attachments: ["/images/dashboard/ticket-1.png", "/images/dashboard/ticket-2.png"],
  },
  "TIC-2033": {
    id: "TIC-2033",
    service: "Balayage Refresh",
    status: "Waiting for Customer",
    date: "28 Oct 2025",
    stylist: "Priya Sen",
    timeline: [
      {
        title: "Complaint submitted",
        timestamp: "29 Oct · 02:14 PM",
        description: "Customer noticed warmer tone near the crown compared to brief.",
      },
      {
        title: "Color correction offered",
        timestamp: "30 Oct · 11:00 AM",
        description: "Salon proposed no-cost tone adjustment. Awaiting customer slot confirmation.",
      },
    ],
    replies: [
      {
        id: "r1",
        author: "Priya Sen",
        role: "Master Colorist",
        timestamp: "30 Oct · 10:55 AM",
        message:
          "Hi! I can neutralize the warmth within 30 mins. Please pick a slot so I can block the balayage bay.",
      },
    ],
    attachments: ["/images/dashboard/ticket-3.png"],
  },
};

export default function TicketDetailPage() {
  const router = useRouter();
  const params = useParams<{ ticketId: string }>();
  const ticketId = Array.isArray(params?.ticketId) ? params?.ticketId[0] : params?.ticketId ?? "TIC-2041";
  const ticket = useMemo(() => ticketDetails[ticketId] ?? ticketDetails["TIC-2041"], [ticketId]);
  const [reply, setReply] = useState("");

  const headerActions = (
    <Button
      variant="outline"
      size="sm"
      startIcon={<ArrowLeft className="h-4 w-4" />}
      onClick={() => router.push("/customer-self-service/tickets")}
    >
      Back to tickets
    </Button>
  );

  return (
    <div className="space-y-8">
      <DashboardHeader
        title={`Ticket ${ticket.id}`}
        subtitle={`${ticket.service} • ${ticket.status}`}
        icon={Ticket}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Tickets", href: "/customer-self-service/tickets" },
          { label: ticket.id },
        ]}
        actions={headerActions}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Card className="border border-gray-200/80 dark:border-gray-800">
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
            <p className="text-sm text-gray-500">Structured using the existing stepper style.</p>
          </CardHeader>
          <CardContent>
            <ol className="relative border-l border-gray-200 dark:border-gray-700 pl-6 space-y-6">
              {ticket.timeline.map((event, index) => (
                <li key={event.title} className="space-y-1">
                  <span
                    className={`absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-xs font-semibold ${
                      index === 0
                        ? "bg-brand-600 text-white"
                        : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-200"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{event.title}</p>
                  <p className="text-xs uppercase tracking-wide text-gray-400">{event.timestamp}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{event.description}</p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border border-gray-200/80 dark:border-gray-800">
            <CardHeader className="flex items-center justify-between">
              <div>
                <CardTitle>Ticket status</CardTitle>
                <p className="text-sm text-gray-500">Linked stylist · {ticket.stylist}</p>
              </div>
              <span className="px-4 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                {ticket.status}
              </span>
            </CardHeader>
            <CardContent className="space-y-4">
              {ticket.replies.map((replyMessage) => (
                <div key={replyMessage.id} className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-gray-900 dark:text-white">{replyMessage.author}</p>
                    <span className="text-xs text-gray-400">{replyMessage.timestamp}</span>
                  </div>
                  <p className="text-xs uppercase tracking-wide text-gray-400">{replyMessage.role}</p>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{replyMessage.message}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border border-gray-200/80 dark:border-gray-800">
            <CardHeader>
              <CardTitle>Uploaded media</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {ticket.attachments.map((image) => (
                  <div key={image} className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt="Ticket attachment" className="w-full h-40 object-cover" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200/80 dark:border-gray-800">
            <CardHeader>
              <CardTitle>Add reply</CardTitle>
              <p className="text-sm text-gray-500">Optional response recorded inside the ticket trail.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <TextArea rows={3} placeholder="Share updates or confirm resolutions" value={reply} onChange={setReply} />
              <div className="flex justify-end">
                <Button startIcon={<MessageCircleMore className="h-4 w-4" />} disabled={!reply.trim()}>
                  Post reply
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
