"use client";

import React from "react";
import { useRouter } from "next/navigation";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import Button from "@/components/ui/button/Button";
import { ArrowUpRight, Ticket } from "lucide-react";

const tickets = [
  {
    id: "TIC-2041",
    service: "Keratin Therapy",
    date: "12 Nov 2025",
    status: "In Progress",
  },
  {
    id: "TIC-2033",
    service: "Balayage Refresh",
    date: "28 Oct 2025",
    status: "Waiting for Customer",
  },
  {
    id: "TIC-1988",
    service: "Hydration Hair Spa",
    date: "09 Oct 2025",
    status: "Resolved",
  },
];

const statusClasses: Record<string, string> = {
  "In Progress": "bg-amber-50 text-amber-700",
  Resolved: "bg-emerald-50 text-emerald-700",
  "Waiting for Customer": "bg-indigo-50 text-indigo-700",
};

export default function TicketTrackingPage() {
  const router = useRouter();

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Ticket Tracking"
        subtitle="Monitor complaint progress, review timelines, and jump into detail threads."
        icon={Ticket}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Tickets" },
        ]}
        actions={
          <Button
            variant="outline"
            className="rounded-full border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600"
            onClick={() => router.push("/customer-self-service/complaints")}
          >
            Raise complaint
          </Button>
        }
      />

      <Card className="border border-gray-200/80 dark:border-gray-800">
        <CardHeader className="flex flex-col gap-2">
          <CardTitle>Open tickets</CardTitle>
          <p className="text-sm text-gray-500">Click a row to open the detailed timeline.</p>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                <TableCell isHeader className="py-3">Ticket ID</TableCell>
                <TableCell isHeader>Service</TableCell>
                <TableCell isHeader>Date</TableCell>
                <TableCell isHeader>Status</TableCell>
                <TableCell isHeader className="text-right">Action</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow
                  key={ticket.id}
                  className="cursor-pointer border-b border-gray-100 text-sm hover:bg-gray-50 dark:hover:bg-gray-900/40"
                  onClick={() => router.push(`/customer-self-service/tickets/${ticket.id}`)}
                >
                  <TableCell className="py-4 font-semibold text-gray-900 dark:text-white">{ticket.id}</TableCell>
                  <TableCell>{ticket.service}</TableCell>
                  <TableCell>{ticket.date}</TableCell>
                  <TableCell>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses[ticket.status]}`}>
                      {ticket.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" endIcon={<ArrowUpRight className="h-4 w-4" />}>
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
