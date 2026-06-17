"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface AccordionSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  isExpanded?: boolean;
  onToggle?: (id: string) => void;
}

export const AccordionSection: React.FC<AccordionSectionProps> = ({
  id,
  title,
  children,
  isExpanded = false,
  onToggle
}) => {
  const [internalExpanded, setInternalExpanded] = useState(isExpanded);

  const handleToggle = () => {
    if (onToggle) {
      onToggle(id);
    } else {
      setInternalExpanded(!internalExpanded);
    }
  };

  const expanded = onToggle ? isExpanded : internalExpanded;

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg mb-4">
      <button
        type="button"
        onClick={handleToggle}
        className="w-full flex items-center justify-between p-4 text-left bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors rounded-t-lg"
      >
        <span className="font-medium text-gray-900 dark:text-white">{title}</span>
        {expanded ? (
          <FaChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <FaChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      {expanded && (
        <div className="p-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};

interface ServiceFormAccordionProps {
  sections: Array<{
    id: string;
    title: string;
    content: React.ReactNode;
  }>;
  defaultExpanded?: string[];
  className?: string;
}

export const ServiceFormAccordion: React.FC<ServiceFormAccordionProps> = ({
  sections,
  defaultExpanded = [],
  className = ""
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(defaultExpanded)
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  return (
    <div className={className}>
      {sections.map(section => (
        <AccordionSection
          key={section.id}
          id={section.id}
          title={section.title}
          isExpanded={expandedSections.has(section.id)}
          onToggle={toggleSection}
        >
          {section.content}
        </AccordionSection>
      ))}
    </div>
  );
};



