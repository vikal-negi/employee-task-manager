"use client";

import React from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import Button from "@/components/ui/button/Button";
import { Download, CreditCard } from "lucide-react";

const payments = [
  {
    id: "PAY-8841",
    date: "12 Nov 2025",
    service: "Keratin Therapy",
    amount: "$289",
    status: "Paid",
  },
  {
    id: "PAY-8702",
    date: "28 Oct 2025",
    service: "Balayage Refresh",
    amount: "$349",
    status: "Refunded",
  },
  {
    id: "PAY-8610",
    date: "09 Oct 2025",
    service: "Hydration Hair Spa",
    amount: "$149",
    status: "Paid",
  },
];

const statusStyles: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Refunded: "bg-amber-50 text-amber-700",
  Pending: "bg-gray-100 text-gray-600",
};

export default function PaymentHistoryPage() {
  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Payment History"
        subtitle="Review invoices, verify statuses, and export receipts directly from the customer lane."
        icon={CreditCard}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Payments" },
        ]}
      />

      <Card className="border border-gray-200/80 dark:border-gray-800">
        <CardHeader className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle>Transactions</CardTitle>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Filter</Button>
            <Button startIcon={<Download className="h-4 w-4" />}>Export CSV</Button>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full text-sm">
            <TableHeader>
              <TableRow className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                <TableCell isHeader className="py-3">Invoice</TableCell>
                <TableCell isHeader>Date</TableCell>
                <TableCell isHeader>Service</TableCell>
                <TableCell isHeader>Amount</TableCell>
                <TableCell isHeader>Status</TableCell>
                <TableCell isHeader className="text-right">Download</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id} className="border-b border-gray-100 dark:border-gray-800">
                  <TableCell className="py-4 font-semibold text-gray-900 dark:text-white">{payment.id}</TableCell>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell>{payment.service}</TableCell>
                  <TableCell>{payment.amount}</TableCell>
                  <TableCell>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[payment.status]}`}>
                      {payment.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Download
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
