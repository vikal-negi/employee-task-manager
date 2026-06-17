"use client";

import React, { useEffect, useState } from "react";
import DashboardHeader from "@/components/header/DashboardHeader";
import toast from "react-hot-toast";
import { FaInfoCircle, FaPlus, FaSave, FaSpinner, FaTrash, FaUserTag } from "react-icons/fa";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

interface StylistRecord {
  name: string;
  specialty: string;
  photo: string;
  experience: string;
  availability: string;
  designation?: string;
  specialization?: string;
  experience_years?: string;
}

interface FormFieldConfig {
  enabled: boolean;
  required: boolean;
  label: string;
  placeholder: string;
  options: Array<string | StylistRecord>;
}

interface FormFieldsData {
  preferredBranch: FormFieldConfig;
  preferredStylist: FormFieldConfig;
}

const emptyStylist: StylistRecord = {
  name: "",
  specialty: "",
  photo: "",
  experience: "",
  availability: "",
};

const normalizeStylist = (entry: string | StylistRecord): StylistRecord | null => {
  if (typeof entry === "string") {
    const option = entry.trim();
    if (!option) return null;
    const parts = option.split("—").map((part) => part.trim()).filter(Boolean);
    return {
      name: parts[0] || "",
      specialty: parts[1] || "",
      photo: "",
      experience: "",
      availability: "",
    };
  }

  if (!entry || typeof entry !== "object") return null;

  const name = String(entry.name || "").trim();
  if (!name) return null;

  return {
    name,
    specialty: String(entry.specialty || entry.designation || entry.specialization || "").trim(),
    photo: String(entry.photo || "").trim(),
    experience: String(entry.experience || entry.experience_years || "").trim(),
    availability: String(entry.availability || "").trim(),
  };
};

const formatStylistForSave = (stylist: StylistRecord): StylistRecord => ({
  name: stylist.name.trim(),
  specialty: stylist.specialty.trim(),
  photo: stylist.photo.trim(),
  experience: stylist.experience.trim(),
  availability: stylist.availability.trim(),
});

export default function ManageStylistsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formFields, setFormFields] = useState<FormFieldsData>({
    preferredBranch: {
      enabled: true,
      required: true,
      label: "Preferred Salon / Branch",
      placeholder: "Select your preferred salon location",
      options: [],
    },
    preferredStylist: {
      enabled: true,
      required: false,
      label: "Preferred Stylist",
      placeholder: "Select your preferred stylist (optional)",
      options: [],
    },
  });
  const [stylists, setStylists] = useState<StylistRecord[]>([]);
  const [newStylist, setNewStylist] = useState<StylistRecord>(emptyStylist);

  useEffect(() => {
    fetchFormFields();
  }, []);

  const fetchFormFields = async () => {
    try {
      const res = await fetch(`${API_URL}/api/v1/leads/form-fields`);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === "object") {
          const normalizedStylists = Array.isArray(data.preferredStylist?.options)
            ? data.preferredStylist.options.map(normalizeStylist).filter(Boolean) as StylistRecord[]
            : [];

          setStylists(normalizedStylists);
          setFormFields((prev) => ({
            preferredBranch: {
              ...prev.preferredBranch,
              ...data.preferredBranch,
              options: Array.isArray(data.preferredBranch?.options)
                ? data.preferredBranch.options
                : prev.preferredBranch.options,
            },
            preferredStylist: {
              ...prev.preferredStylist,
              ...data.preferredStylist,
              options: normalizedStylists,
            },
          }));
        }
      }
    } catch (err) {
      console.error("Failed to load stylist config:", err);
      toast.error("Failed to load stylist configuration");
    } finally {
      setLoading(false);
    }
  };

  const updateNewStylist = (field: keyof StylistRecord, value: string) => {
    setNewStylist((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddStylist = () => {
    const candidate = formatStylistForSave(newStylist);
    if (!candidate.name) {
      toast.error("Please enter a stylist name");
      return;
    }

    const alreadyExists = stylists.some(
      (stylist) => stylist.name.toLowerCase() === candidate.name.toLowerCase()
    );
    if (alreadyExists) {
      toast.error("This stylist already exists");
      return;
    }

    const updatedStylists = [...stylists, candidate];
    setStylists(updatedStylists);
    setFormFields((prev) => ({
      ...prev,
      preferredStylist: {
        ...prev.preferredStylist,
        options: updatedStylists,
      },
    }));
    setNewStylist(emptyStylist);
    toast.success(`Added "${candidate.name}"`);
  };

  const handleRemoveStylist = (index: number) => {
    const removed = stylists[index];
    const updatedStylists = stylists.filter((_, idx) => idx !== index);
    setStylists(updatedStylists);
    setFormFields((prev) => ({
      ...prev,
      preferredStylist: {
        ...prev.preferredStylist,
        options: updatedStylists,
      },
    }));
    toast.success(`Removed "${removed.name}"`);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        ...formFields,
        preferredStylist: {
          ...formFields.preferredStylist,
          options: stylists.map(formatStylistForSave),
        },
      };

      const res = await fetch(`${API_URL}/api/v1/leads/form-fields`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success("Stylist configuration saved. Chatbot and booking forms will use this data.");
      } else {
        toast.error("Failed to save configuration");
      }
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Failed to save configuration");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-transparent">
        <DashboardHeader title="Manage Stylists" subtitle="Loading..." icon={FaUserTag} />
        <div className="flex flex-1 items-center justify-center">
          <FaSpinner className="h-8 w-8 animate-spin text-brand-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-transparent">
      <DashboardHeader
        title="Manage Stylists"
        subtitle="Add stylist details for booking forms and chatbot cards"
        icon={FaUserTag}
      />

      <div className="mx-auto w-full max-w-[1080px] space-y-8 p-4 sm:p-6 lg:p-8">
        <div className="flex items-start gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-5">
          <FaInfoCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-blue-600" />
          <div className="space-y-1 text-sm text-blue-800">
            <p className="font-semibold">How Stylist Management Works</p>
            <ul className="list-disc space-y-0.5 pl-4 text-blue-700">
              <li>Stylists saved here appear in booking forms and chatbot stylist cards.</li>
              <li>Add a photo URL to replace the default "No Photo" placeholder.</li>
              <li>Existing old text-only entries are still supported and will be upgraded here.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-400" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Stylist Field Configuration</h3>
            </div>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={formFields.preferredStylist.enabled}
                onChange={(e) =>
                  setFormFields((prev) => ({
                    ...prev,
                    preferredStylist: { ...prev.preferredStylist, enabled: e.target.checked },
                  }))
                }
                className="h-4 w-4 rounded text-green-600 focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Enable Field</span>
            </label>
          </div>

          <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
            When enabled, customers can choose a preferred stylist during booking.
          </p>

          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">Field Label</label>
              <input
                type="text"
                value={formFields.preferredStylist.label}
                onChange={(e) =>
                  setFormFields((prev) => ({
                    ...prev,
                    preferredStylist: { ...prev.preferredStylist, label: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:ring-2 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">Placeholder</label>
              <input
                type="text"
                value={formFields.preferredStylist.placeholder}
                onChange={(e) =>
                  setFormFields((prev) => ({
                    ...prev,
                    preferredStylist: { ...prev.preferredStylist, placeholder: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:ring-2 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={formFields.preferredStylist.required}
              onChange={(e) =>
                setFormFields((prev) => ({
                  ...prev,
                  preferredStylist: { ...prev.preferredStylist, required: e.target.checked },
                }))
              }
              className="h-4 w-4 rounded text-green-600 focus:ring-green-500"
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Required Field</span>
          </label>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
              <FaUserTag className="h-5 w-5 text-brand-600" />
              Available Stylists
            </h3>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-400 dark:bg-gray-700">
              {stylists.length} stylist{stylists.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              type="text"
              value={newStylist.name}
              onChange={(e) => updateNewStylist("name", e.target.value)}
              placeholder="Stylist name"
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:ring-2 focus:ring-green-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              value={newStylist.specialty}
              onChange={(e) => updateNewStylist("specialty", e.target.value)}
              placeholder="Specialty or designation"
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:ring-2 focus:ring-green-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              value={newStylist.photo}
              onChange={(e) => updateNewStylist("photo", e.target.value)}
              placeholder="Photo URL"
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:ring-2 focus:ring-green-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              value={newStylist.experience}
              onChange={(e) => updateNewStylist("experience", e.target.value)}
              placeholder="Experience, e.g. 8 years"
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:ring-2 focus:ring-green-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              value={newStylist.availability}
              onChange={(e) => updateNewStylist("availability", e.target.value)}
              placeholder="Availability, e.g. Mon-Sat • 10am-7pm"
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:ring-2 focus:ring-green-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white md:col-span-2"
            />
          </div>

          <div className="mb-6 flex justify-end">
            <button
              type="button"
              onClick={handleAddStylist}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-green-700 hover:to-emerald-700"
            >
              <FaPlus className="h-3.5 w-3.5" />
              Add Stylist
            </button>
          </div>

          {stylists.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 py-12 text-center text-gray-400 dark:border-gray-700 dark:text-gray-500">
              <FaUserTag className="mx-auto mb-3 h-10 w-10 opacity-40" />
              <p className="text-sm font-medium">No stylists added yet</p>
              <p className="mt-1 text-xs">Add stylists above to populate booking forms and chatbot cards</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {stylists.map((stylist, index) => (
                <div
                  key={`${stylist.name}-${index}`}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 transition-all hover:border-brand-300 dark:border-gray-600 dark:bg-gray-700/50 dark:hover:border-brand-600"
                >
                  <div className="flex items-start gap-4 p-4">
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                      {stylist.photo ? (
                        <img src={stylist.photo} alt={stylist.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-lg font-bold">
                          {stylist.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">{stylist.name}</p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {stylist.specialty || "Stylist"}
                      </p>
                      {stylist.experience && (
                        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Experience: {stylist.experience}</p>
                      )}
                      {stylist.availability && (
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Availability: {stylist.availability}</p>
                      )}
                    </div>

                    <button
                      onClick={() => handleRemoveStylist(index)}
                      className="rounded-lg p-2 text-red-500 opacity-0 transition-all hover:bg-red-100 group-hover:opacity-100 dark:hover:bg-red-900/20"
                      title="Remove stylist"
                    >
                      <FaTrash className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-500/20 transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? (
              <>
                <FaSpinner className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <FaSave className="h-4 w-4" />
                Save Stylist Configuration
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
