"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Phone, Mail, MapPin, Clock } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { getGlassCard, getCardTitle, getMutedText, getGlamourColors, hoverCard } from "@/utils/glamourTheme";
import ProcurementRAGBadge, { ProcurementRAGClassification } from "../procurement/RAGBadge";

export interface Vendor {
  id: string;
  name: string;
  category: "Products" | "Consumables" | "Equipment";
  rating: number;
  lastDelivery: string;
  contact: {
    person: string;
    phone: string;
    email: string;
    address: string;
  };
  status: "Active" | "On Hold";
  gstNo?: string;
  classification?: ProcurementRAGClassification;
}

interface VendorCardProps {
  vendor: Vendor;
  onClick?: () => void;
}

const VendorCard: React.FC<VendorCardProps> = ({ vendor, onClick }) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);

  const cardStyle = getGlassCard(theme, "default");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <div
        style={cardStyle}
        className="p-6 space-y-4 transition-all duration-300"
        onMouseEnter={(e) => {
          Object.assign(e.currentTarget.style, hoverCard(theme));
        }}
        onMouseLeave={(e) => {
          Object.assign(e.currentTarget.style, cardStyle);
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 style={getCardTitle(theme)} className="text-lg font-semibold mb-1">
              {vendor.name}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  background: theme === "dark" 
                    ? "rgba(212,175,55,0.15)" 
                    : "rgba(212,175,55,0.2)",
                  border: `1px solid ${colors.borderGold}`,
                  color: colors.text,
                }}
              >
                {vendor.category}
              </span>
              {vendor.classification && (
                <ProcurementRAGBadge classification={vendor.classification} />
              )}
            </div>
          </div>
          <div
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{
              background: vendor.status === "Active"
                ? theme === "dark" ? "rgba(34,197,94,0.2)" : "rgba(34,197,94,0.1)"
                : theme === "dark" ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.1)",
              border: `1px solid ${vendor.status === "Active" ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
              color: vendor.status === "Active" 
                ? theme === "dark" ? "#4ade80" : "#16a34a"
                : theme === "dark" ? "#f87171" : "#dc2626",
            }}
          >
            {vendor.status}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.floor(vendor.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-400"}
              />
            ))}
          </div>
          <span style={getMutedText(theme)} className="text-sm">
            {vendor.rating.toFixed(1)}
          </span>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 pt-2 border-t" style={{ borderColor: colors.border }}>
          <div className="flex items-center gap-2">
            <Phone size={14} style={{ color: colors.textMuted }} />
            <span style={getMutedText(theme)} className="text-sm">
              {vendor.contact.phone}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={14} style={{ color: colors.textMuted }} />
            <span style={getMutedText(theme)} className="text-sm truncate">
              {vendor.contact.email}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} style={{ color: colors.textMuted }} />
            <span style={getMutedText(theme)} className="text-sm truncate">
              {vendor.contact.address}
            </span>
          </div>
        </div>

        {/* Last Delivery */}
        <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: colors.border }}>
          <Clock size={14} style={{ color: colors.textMuted }} />
          <span style={getMutedText(theme)} className="text-sm">
            Last delivery: {vendor.lastDelivery}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default VendorCard;

