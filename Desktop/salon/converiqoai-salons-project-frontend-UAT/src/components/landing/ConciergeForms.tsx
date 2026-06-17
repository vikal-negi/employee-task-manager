"use client";

import { useEffect, useMemo, useState } from "react";
import { useTenant } from "@/context/TenantContext";

const todayIso = new Date().toISOString().split("T")[0];

type DynamicStylistOption = {
  id: string;
  name: string;
  specialty: string;
};

function AppointmentForm() {
  const { tenant } = useTenant();
  const serviceOptions = useMemo(
    () =>
      tenant.serviceCategories
        .flatMap((category) => category.services)
        .filter((service) => service.enabled)
        .map((service) => ({
          value: service.id,
          label: service.name,
          detail: service.description,
          duration: service.duration,
          price: service.price,
        })),
    [tenant],
  );

  // Fetch stylists dynamically from the backend API (managed via CRM Settings dashboard)
  const [dynamicStylists, setDynamicStylists] = useState<DynamicStylistOption[]>([]);
  const [stylistsLoaded, setStylistsLoaded] = useState(false);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    const fetchUrl = `${apiUrl}/api/v1/leads/form-fields`;
    
    fetch(fetchUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const stylistConfig = data?.preferredStylist;
        if (stylistConfig?.enabled && Array.isArray(stylistConfig.options) && stylistConfig.options.length > 0) {
          const mapped = stylistConfig.options.map((opt: string, idx: number) => {
            // Support both "Name — Specialty" and "Name - Specialty" formats
            const separator = opt.includes('—') ? '—' : opt.includes(' - ') ? ' - ' : null;
            if (separator) {
              const parts = opt.split(separator).map((s: string) => s.trim());
              return {
                id: `api-stylist-${idx}`,
                name: parts[0] || opt,
                specialty: parts[1] || '',
              };
            }
            return {
              id: `api-stylist-${idx}`,
              name: opt.trim(),
              specialty: '',
            };
          });
          setDynamicStylists(mapped);
        }
        setStylistsLoaded(true);
      })
      .catch((err) => {
        console.warn('[ConciergeForms] Failed to fetch stylists from API, using fallback:', err);
        setStylistsLoaded(true);
      });
  }, []);

  // Use API-managed stylists if available, fall back to TenantContext stylists
  const stylistOptions: DynamicStylistOption[] = dynamicStylists.length > 0
    ? dynamicStylists
    : (tenant.stylists || []).map((s) => ({ id: s.id, name: s.name, specialty: s.specialty }));

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    serviceType: serviceOptions[0]?.value ?? "",
    stylist: "",
    sessionDate: "",
    sessionTime: "",
    notes: "",
    contactMethod: "phone",
    name: "",
    mobile: "",
    otp: "",
  });
  const [status, setStatus] = useState<string | null>(null);
  const totalSteps = 4;

  const currentService = serviceOptions.find((s) => s.value === form.serviceType);

  const handleNext = () => {
    setStep((prev) => Math.min(totalSteps - 1, prev + 1));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(0, prev - 1));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setStatus(
      "Great! Our concierge received your request and will confirm availability shortly.",
    );
  };

  const isOtpStep = step === totalSteps - 1;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold font-heading">Appointment Booking</h3>
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">
          Step {step + 1}/{totalSteps}
        </span>
      </div>

      {step === 0 && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Service Type</label>
          <select
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
            className="glamour-input"
          >
            {serviceOptions.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
          {currentService && (
            <p className="text-xs text-gray-500">
              Duration: {currentService.duration ?? "45+ min"} • {currentService.price ?? "From ₹1,200"}
            </p>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            Preferred Stylist (optional)
            <span className="text-xs text-gray-500">(We match you if unavailable)</span>
          </label>
          {!stylistsLoaded ? (
            <p className="text-sm text-gray-400 animate-pulse">Loading stylists...</p>
          ) : stylistOptions.length > 0 ? (
            <select
              value={form.stylist}
              onChange={(e) => setForm({ ...form, stylist: e.target.value })}
              className="glamour-input"
            >
              <option value="">No preference</option>
              {stylistOptions.map((stylist) => (
                <option key={stylist.id} value={stylist.id}>
                  {stylist.name}{stylist.specialty ? ` — ${stylist.specialty}` : ''}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-gray-600">
              We will pair you with the next available stylist.
            </p>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Preferred Date</label>
            <input
              type="date"
              min={todayIso}
              value={form.sessionDate}
              onChange={(e) => setForm({ ...form, sessionDate: e.target.value })}
              className="glamour-input"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Preferred Time</label>
            <input
              type="time"
              value={form.sessionTime}
              onChange={(e) => setForm({ ...form, sessionTime: e.target.value })}
              className="glamour-input"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Notes / Special Requests</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
              className="glamour-input min-h-[90px]"
              placeholder="Mention allergies, preferred contact window, or styling inspiration."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Preferred Contact Method</label>
            <select
              value={form.contactMethod}
              onChange={(e) => setForm({ ...form, contactMethod: e.target.value })}
              className="glamour-input"
            >
              <option value="phone">Phone</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
            </select>
          </div>
        </div>
      )}

      {isOtpStep && (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              type="text"
              className="glamour-input"
              placeholder="Anya Patel"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Mobile (OTP)</label>
            <input
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              type="tel"
              className="glamour-input"
              placeholder="+91 98765 43210"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              We’ll only use your number to confirm your booking.
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">OTP Code</label>
            <input
              value={form.otp}
              onChange={(e) => setForm({ ...form, otp: e.target.value })}
              type="text"
              className="glamour-input"
              placeholder="Enter OTP"
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={handleBack}
            className="glamour-button-ghost text-xs"
          >
            Back
          </button>
        ) : (
          <div />
        )}

        <button
          type={isOtpStep ? "submit" : "button"}
          onClick={isOtpStep ? undefined : handleNext}
          className="glamour-button-primary text-xs"
        >
          {isOtpStep ? "Submit Request" : "Next Step"}
        </button>
      </div>

      {status && (
        <div className="glamour-panel text-sm text-emerald-600">
          {status}
        </div>
      )}
    </form>
  );
}

function PackageForm() {
  const { tenant } = useTenant();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ packageId: tenant.modules[0]?.id ?? "", name: "", mobile: "", otp: "" });
  const [status, setStatus] = useState<string | null>(null);
  const totalSteps = 2;

  const handleNext = () => setStep((prev) => Math.min(totalSteps - 1, prev + 1));
  const handleBack = () => setStep((prev) => Math.max(0, prev - 1));
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("Thanks — our membership concierge will share package details.");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold font-heading">Package & Membership</h3>
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Step {step + 1}/2</span>
      </div>

      {step === 0 && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Package Interested</label>
          <select
            value={form.packageId}
            onChange={(e) => setForm({ ...form, packageId: e.target.value })}
            className="glamour-input"
          >
            {tenant.modules.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-700">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="glamour-input"
              placeholder="Mira Shah"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Mobile (OTP)</label>
            <input
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="glamour-input"
              placeholder="+91 90000 12345"
            />
            <p className="text-xs text-gray-500 mt-1">
              We’ll only use your number to share package confirmations.
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">OTP</label>
            <input
              value={form.otp}
              onChange={(e) => setForm({ ...form, otp: e.target.value })}
              className="glamour-input"
              placeholder="Enter OTP"
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        {step > 0 ? (
          <button type="button" onClick={handleBack} className="glamour-button-ghost text-xs">
            Back
          </button>
        ) : (
          <div />
        )}
        <button
          type={step === totalSteps - 1 ? "submit" : "button"}
          onClick={step === totalSteps - 1 ? undefined : handleNext}
          className="glamour-button-primary text-xs"
        >
          {step === totalSteps - 1 ? "Submit" : "Next"}
        </button>
      </div>

      {status && <p className="text-sm text-emerald-600">{status}</p>}
    </form>
  );
}

function BridalForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    occasion: "Bridal",
    eventDate: "",
    name: "",
    mobile: "",
    otp: "",
  });
  const [status, setStatus] = useState<string | null>(null);
  const occasions = ["Bridal", "Sangeet", "Reception", "Event Styling", "Editorial Shoot"];

  const handleNext = () => setStep((prev) => Math.min(2, prev + 1));
  const handleBack = () => setStep((prev) => Math.max(0, prev - 1));
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("Our bridal concierge will follow up with a dedicated stylist.");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold font-heading">Bridal & Event Services</h3>
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Step {step + 1}/3</span>
      </div>

      {step === 0 && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Occasion</label>
          <select
            value={form.occasion}
            onChange={(e) => setForm({ ...form, occasion: e.target.value })}
            className="glamour-input"
          >
            {occasions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Event Date</label>
          <input
            type="date"
            min={todayIso}
            value={form.eventDate}
            onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            className="glamour-input"
          />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="glamour-input"
              placeholder="Sanya Kapoor"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Mobile (OTP)</label>
            <input
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="glamour-input"
              placeholder="+91 91234 56789"
            />
            <p className="text-xs text-gray-500 mt-1">
              We’ll only use your number to secure your bridal slot.
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">OTP</label>
            <input
              value={form.otp}
              onChange={(e) => setForm({ ...form, otp: e.target.value })}
              className="glamour-input"
              placeholder="Enter OTP"
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        {step > 0 ? (
          <button type="button" onClick={handleBack} className="glamour-button-ghost text-xs">
            Back
          </button>
        ) : (
          <div />
        )}

        <button
          type={step === 2 ? "submit" : "button"}
          onClick={step === 2 ? undefined : handleNext}
          className="glamour-button-primary text-xs"
        >
          {step === 2 ? "Submit" : "Next"}
        </button>
      </div>

      {status && (
        <p className="text-sm text-emerald-600">
          {status}
        </p>
      )}
    </form>
  );
}

export function ConciergeForms() {
  return (
    <section className="px-4 py-16">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">Concierge Forms</p>
          <h2 className="text-3xl font-semibold font-heading">Short, multi-step bookings</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Each form asks the high-intent questions first and saves the OTP confirmation for last.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="glamour-card p-6">
            <AppointmentForm />
          </div>
          <div className="glamour-card p-6">
            <PackageForm />
          </div>
          <div className="glamour-card p-6">
            <BridalForm />
          </div>
        </div>
        <div className="glamour-panel px-4 py-3 text-sm text-gray-600">
          <strong>Appointment Policy:</strong> Please confirm or reschedule 12–24 hours before service.
          We keep your slot warm until we hear from you.
        </div>
      </div>
    </section>
  );
}
