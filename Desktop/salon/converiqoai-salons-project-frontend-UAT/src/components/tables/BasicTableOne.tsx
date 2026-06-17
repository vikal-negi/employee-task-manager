"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

import Badge from "../ui/badge/Badge";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { getGlassCard, getGlamourColors, getMutedText, getLabelText } from "@/utils/glamourTheme";

// Import dummy data from centralized location
import { tableData } from '@/dummy-data/tables/basic-table-data';

export default function BasicTableOne() {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  const cardStyle = getGlassCard(theme, "soft");
  
  return (
    <div className="overflow-hidden rounded-xl" style={cardStyle}>
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
            {/* Table Header */}
            <TableHeader 
              className="border-b"
              style={{
                borderBottomWidth: "1px",
                borderBottomStyle: "solid",
                borderBottomColor: colors.border,
              }}
            >
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-start text-theme-xs"
                  style={getLabelText(theme)}
                >
                  User
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-start text-theme-xs"
                  style={getLabelText(theme)}
                >
                  Project Name
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-start text-theme-xs"
                  style={getLabelText(theme)}
                >
                  Team
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-start text-theme-xs"
                  style={getLabelText(theme)}
                >
                  Status
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-start text-theme-xs"
                  style={getLabelText(theme)}
                >
                  Budget
                </TableCell>
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody 
              className="divide-y"
              style={{
                borderColor: colors.border,
              }}
            >
              {tableData.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 overflow-hidden rounded-full">
                        <Image
                          width={40}
                          height={40}
                          src={order.user.image}
                          alt={order.user.name}
                        />
                      </div>
                      <div>
                        <span className="block font-medium text-theme-sm" style={{ color: colors.text }}>
                          {order.user.name}
                        </span>
                        <span className="block text-theme-xs" style={getMutedText(theme)}>
                          {order.user.role}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-start text-theme-sm" style={getMutedText(theme)}>
                    {order.projectName}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-start text-theme-sm" style={getMutedText(theme)}>
                    <div className="flex -space-x-2">
                      {order.team.images.map((teamImage, index) => (
                        <div
                          key={index}
                          className="w-6 h-6 overflow-hidden border-2 rounded-full"
                          style={{
                            borderColor: theme === "dark" ? colors.panel : "rgba(255,255,255,0.85)",
                          }}
                        >
                          <Image
                            width={24}
                            height={24}
                            src={teamImage}
                            alt={`Team member ${index + 1}`}
                            className="w-full"
                          />
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-start text-theme-sm" style={getMutedText(theme)}>
                    <Badge
                      size="sm"
                      color={
                        order.status === "Active"
                          ? "success"
                          : order.status === "Pending"
                          ? "warning"
                          : "error"
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-theme-sm" style={getMutedText(theme)}>
                    {order.budget}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
