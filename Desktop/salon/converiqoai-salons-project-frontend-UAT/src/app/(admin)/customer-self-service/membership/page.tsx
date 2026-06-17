"use client";

import React from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import { Progress } from "@/components/ui/progress";
import { Crown, Gift, RefreshCw } from "lucide-react";

const membership = {
  plan: "Luxe Diamond",
  renewalDate: "15 Jan 2026",
  amount: "$449",
  usage: 7,
  total: 12,
  benefits: [
    "Priority weekend slots",
    "Complimentary add-on every quarter",
    "Exclusive member events",
    "20% retail discount",
  ],
};

const renewalReminders = [
  {
    title: "Renewal window",
    description: "Auto-renew happens 7 days before the due date.",
    icon: RefreshCw,
  },
  {
    title: "Bring-a-friend credits",
    description: "Gift a service once per quarter and earn 500 points.",
    icon: Gift,
  },
];

export default function MembershipPage() {
  const progressValue = (membership.usage / membership.total) * 100;

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Membership Overview"
        subtitle="Track usage, renewal timelines, and exclusive perks in one responsive view."
        icon={Crown}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Membership" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Card className="border border-gray-200/80 dark:border-gray-800">
          <CardHeader className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active plan</p>
              <CardTitle>{membership.plan}</CardTitle>
              <p className="text-sm text-gray-500">Renews on {membership.renewalDate}</p>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Crown className="h-5 w-5" />
            </span>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Usage</span>
                <span>
                  {membership.usage}/{membership.total} visits
                </span>
              </div>
              <Progress value={progressValue} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-gray-100 dark:border-gray-700 p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">Total paid</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{membership.amount}</p>
                <p className="text-sm text-gray-500">Annual</p>
              </div>
              <div className="rounded-2xl border border-gray-100 dark:border-gray-700 p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">Next benefit unlock</p>
                <p className="text-xl font-semibold text-gray-900 dark:text-white">Spa add-on</p>
                <p className="text-sm text-gray-500">Available from 01 Dec</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Benefits</p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {membership.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-500" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button>Upgrade Plan</Button>
              <Button variant="outline">Download Contract</Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {renewalReminders.map((item) => (
            <Card key={item.title} className="border border-gray-200/80 dark:border-gray-800">
              <CardContent className="p-5 flex gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
