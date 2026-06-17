"use client";

import React, { useMemo, useState } from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import { Card, CardContent } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import { Modal } from "@/components/ui/modal";
import Select from "@/components/form/Select";
import Input from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import { CalendarDays, Clock, PenSquare, XCircle } from "lucide-react";

const serviceOptions = [
  { value: "balayage", label: "Balayage Refresh" },
  { value: "keratin", label: "Keratin Therapy" },
  { value: "spa", label: "Hydration Hair Spa" },
  { value: "cut", label: "Precision Haircut" },
];

const stylistOptions = [
  { value: "priya", label: "Priya Sen" },
  { value: "alicia", label: "Alicia Gomez" },
  { value: "mira", label: "Mira Kapoor" },
  { value: "ryan", label: "Ryan Dsouza" },
];

const timeSlots = [
  "10:00 AM",
  "11:30 AM",
  "12:45 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM",
];

type AppointmentStatus = "upcoming" | "completed" | "cancelled";

type Appointment = {
  id: string;
  service: string;
  stylist: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  notes?: string;
};

const appointmentBuckets: Record<AppointmentStatus, Appointment[]> = {
  upcoming: [
    {
      id: "APT-1093",
      service: "Balayage Refresh",
      stylist: "Priya Sen",
      date: "24 Nov 2025",
      time: "03:30 PM",
      status: "upcoming",
      notes: "Include gloss toner",
    },
    {
      id: "APT-1107",
      service: "Hydration Hair Spa",
      stylist: "Ryan Dsouza",
      date: "02 Dec 2025",
      time: "11:30 AM",
      status: "upcoming",
      notes: "Add scalp detox",
    },
  ],
  completed: [
    {
      id: "APT-1044",
      service: "Keratin Therapy",
      stylist: "Alicia Gomez",
      date: "03 Oct 2025",
      time: "10:00 AM",
      status: "completed",
    },
    {
      id: "APT-1023",
      service: "Precision Haircut",
      stylist: "Mira Kapoor",
      date: "11 Sep 2025",
      time: "05:00 PM",
      status: "completed",
    },
  ],
  cancelled: [
    {
      id: "APT-980",
      service: "Restorative Facial",
      stylist: "Priya Sen",
      date: "30 Aug 2025",
      time: "12:45 PM",
      status: "cancelled",
      notes: "Cancelled via portal",
    },
  ],
};

const statusChipClasses: Record<AppointmentStatus, string> = {
  upcoming: "bg-brand-50 text-brand-600 border border-brand-100",
  completed: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  cancelled: "bg-rose-50 text-rose-600 border border-rose-100",
};

export default function CustomerAppointmentsPage() {
  const [activeTab, setActiveTab] = useState<AppointmentStatus>("upcoming");
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const [bookingForm, setBookingForm] = useState({
    service: "",
    stylist: "",
    date: "",
    time: "",
    notes: "",
  });

  const [rescheduleForm, setRescheduleForm] = useState({
    date: "",
    time: "",
  });

  const [cancelReason, setCancelReason] = useState("");

  const currentAppointments = useMemo(() => appointmentBuckets[activeTab], [activeTab]);

  const handleTimeSelection = (time: string, target: "booking" | "reschedule") => {
    if (target === "booking") {
      setBookingForm((prev) => ({ ...prev, time }));
    } else {
      setRescheduleForm((prev) => ({ ...prev, time }));
    }
  };

  const openReschedule = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setRescheduleForm({ date: "", time: "" });
    setIsRescheduleModalOpen(true);
  };

  const openCancel = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setCancelReason("");
    setIsCancelModalOpen(true);
  };

  const headerActions = (
    <Button
      onClick={() => setIsBookModalOpen(true)}
      startIcon={<CalendarDays className="h-4 w-4" />}
      className="rounded-full px-6 py-2.5 text-sm font-bold bg-brand-500 hover:bg-brand-600 shadow-lg shadow-brand-500/20"
    >
      Book appointment
    </Button>
  );

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Appointments"
        subtitle="Book new visits or adjust upcoming journeys using the same polished flows as Lead Studio."
        icon={CalendarDays}
        size="md"
        breadcrumbs={[
          { label: "Customer Self-Service", href: "/customer-self-service" },
          { label: "Appointments" },
        ]}
        actions={headerActions}
      />

      <section className="rounded-[28px] border border-slate-100 bg-white p-6 shadow-[0_40px_90px_-60px_rgba(15,23,42,0.45)] md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Pipeline</p>
            <h2 className="text-xl font-semibold text-slate-900">Upcoming journeys</h2>
          </div>
          <div className="w-full overflow-x-auto md:w-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-100 bg-slate-50 p-1">
              {(["upcoming", "completed", "cancelled"] as AppointmentStatus[]).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    className={`inline-flex items-center rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 ${isActive ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30 active:scale-95" : "text-brand-600 hover:text-brand-700"
                      }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    <span
                      className={`ml-2 inline-flex h-6 min-w-[2.5rem] items-center justify-center rounded-full text-xs font-bold ${isActive ? "bg-white/20 text-white" : "bg-brand-100 text-brand-700"
                        }`}
                    >
                      {appointmentBuckets[tab].length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {currentAppointments.map((appointment) => (
            <Card key={appointment.id} className="border-none shadow-none">
              <CardContent className="flex flex-col gap-4 rounded-[22px] border border-slate-100 px-6 py-5 shadow-[0_25px_70px_-50px_rgba(15,23,42,0.55)] lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-lg font-semibold text-slate-900">{appointment.service}</p>
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusChipClasses[appointment.status]}`}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">with {appointment.stylist}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-brand-700 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4 text-brand-500" /> {appointment.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-brand-500" /> {appointment.time}
                    </span>
                  </div>
                  {appointment.notes && <p className="text-xs text-slate-500">Notes: {appointment.notes}</p>}
                </div>
                <div className="flex flex-wrap gap-3">
                  {appointment.status === "upcoming" ? (
                    <>
                      <Button
                        variant="outline"
                        startIcon={<PenSquare className="h-4 w-4" />}
                        onClick={() => openReschedule(appointment)}
                        className="rounded-full border border-brand-200 px-5 py-2.5 text-sm font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
                      >
                        Reschedule
                      </Button>
                      <Button
                        variant="outline"
                        startIcon={<XCircle className="h-4 w-4" />}
                        onClick={() => openCancel(appointment)}
                        className="rounded-full border border-rose-100 px-5 py-2.5 text-sm font-bold text-rose-500 hover:border-rose-400 hover:text-rose-600 hover:bg-rose-50"
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="outline"
                      className="rounded-full border border-brand-200 px-5 py-2.5 text-sm font-bold text-brand-600 hover:border-brand-500 hover:text-brand-700"
                    >
                      View Summary
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {currentAppointments.length === 0 && (
            <div className="rounded-[22px] border border-dashed border-slate-200 px-6 py-10 text-center text-sm text-slate-500">
              No appointments in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* Book Modal */}
      <Modal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)}>
        <div className="space-y-6 p-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Book appointment</h3>
            <p className="text-sm text-gray-500">Complete the quick form to confirm your slot.</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Service</label>
              <Select
                options={serviceOptions}
                placeholder="Choose a service"
                onChange={(value) => setBookingForm((prev) => ({ ...prev, service: value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Stylist</label>
              <Select
                options={stylistOptions}
                placeholder="Choose a stylist"
                onChange={(value) => setBookingForm((prev) => ({ ...prev, stylist: value }))}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
                <Input type="date" onChange={(e) => setBookingForm((prev) => ({ ...prev, date: e.target.value }))} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Time Slot</p>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${bookingForm.time === slot
                          ? "border-brand-500 bg-brand-50 text-brand-600"
                          : "border-gray-200 text-gray-600 hover:border-brand-200"
                        }`}
                      onClick={() => handleTimeSelection(slot, "booking")}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Notes</label>
              <TextArea rows={3} onChange={(value) => setBookingForm((prev) => ({ ...prev, notes: value }))} placeholder="Add styling notes or requests" />
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsBookModalOpen(false)}>
              Cancel
            </Button>
            <Button>Submit Request</Button>
          </div>
        </div>
      </Modal>

      {/* Reschedule Modal */}
      <Modal isOpen={isRescheduleModalOpen} onClose={() => setIsRescheduleModalOpen(false)}>
        <div className="space-y-6 p-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reschedule appointment</h3>
            <p className="text-sm text-gray-500">
              {selectedAppointment?.service} with {selectedAppointment?.stylist}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">New Date</label>
              <Input type="date" onChange={(e) => setRescheduleForm((prev) => ({ ...prev, date: e.target.value }))} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">New Time Slot</p>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${rescheduleForm.time === slot
                        ? "border-brand-500 bg-brand-50 text-brand-600"
                        : "border-gray-200 text-gray-600 hover:border-brand-200"
                      }`}
                    onClick={() => handleTimeSelection(slot, "reschedule")}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsRescheduleModalOpen(false)}>
              Close
            </Button>
            <Button>Confirm Change</Button>
          </div>
        </div>
      </Modal>

      {/* Cancel Modal */}
      <Modal isOpen={isCancelModalOpen} onClose={() => setIsCancelModalOpen(false)}>
        <div className="space-y-6 p-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Cancel appointment</h3>
            <p className="text-sm text-gray-500">
              {selectedAppointment?.service} on {selectedAppointment?.date}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Reason</label>
            <Select
              options={[
                { value: "schedule", label: "Scheduling conflict" },
                { value: "health", label: "Health reasons" },
                { value: "travel", label: "Traveling" },
                { value: "other", label: "Other" },
              ]}
              placeholder="Select a reason"
              onChange={(value) => setCancelReason(value)}
            />
          </div>
          <div className="flex flex-wrap gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsCancelModalOpen(false)}>
              Keep Appointment
            </Button>
            <Button variant="danger" disabled={!cancelReason}>
              Confirm Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
