"use client";

import React from "react";
import { FaChevronRight, FaChevronDown, FaFolder, FaFolderOpen } from "react-icons/fa";
import { ServiceCategory } from "@/services/servicesApi";

interface ServiceCategoryTreeProps {
  categories: ServiceCategory[];
  selectedCategory?: ServiceCategory | null;
  onSelectCategory: (category: ServiceCategory) => void;
  expandedCategories: Set<number>;
  onToggleExpansion: (categoryId: number) => void;
  className?: string;
}

export const ServiceCategoryTree: React.FC<ServiceCategoryTreeProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  expandedCategories,
  onToggleExpansion,
  className = ""
}) => {
  const renderCategoryNode = (category: ServiceCategory, level: number = 0): React.ReactElement => {
    const isExpanded = expandedCategories.has(category.id);
    const hasChildren = category.children && category.children.length > 0;
    const isSelected = selectedCategory?.id === category.id;
    const indentation = level * 20; // 20px per level

    return (
      <React.Fragment key={category.id}>
        <div
          className={`flex items-center gap-2 py-2 px-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer rounded-md transition-colors ${
            isSelected ? 'bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-600' : ''
          }`}
          style={{ paddingLeft: `${indentation + 12}px` }}
          onClick={() => onSelectCategory(category)}
        >
          {hasChildren ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleExpansion(category.id);
              }}
              className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              {isExpanded ? <FaChevronDown className="w-3 h-3" /> : <FaChevronRight className="w-3 h-3" />}
            </button>
          ) : (
            <div className="w-5" /> // Spacer for alignment
          )}

          {hasChildren ? (
            isExpanded ? (
              <FaFolderOpen className="text-blue-500 w-4 h-4 flex-shrink-0" />
            ) : (
              <FaFolder className="text-blue-500 w-4 h-4 flex-shrink-0" />
            )
          ) : (
            <div className="w-4 h-4 bg-gray-400 rounded-full flex-shrink-0" />
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className={`font-medium truncate ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-gray-900 dark:text-white'}`}>
                {category.name}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ml-2 flex-shrink-0 ${
                category.status === 'active'
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                  : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
              }`}>
                {category.status}
              </span>
            </div>
            {category.description && (
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-1">
                {category.description}
              </p>
            )}
          </div>
        </div>

        {/* Render children if expanded */}
        {isExpanded && category.children && category.children.map(child =>
          renderCategoryNode(child, level + 1)
        )}
      </React.Fragment>
    );
  };

  return (
    <div className={`space-y-1 ${className}`}>
      {categories.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <FaFolder className="mx-auto mb-2 w-8 h-8" />
          <p>No categories found</p>
        </div>
      ) : (
        categories.map(category => renderCategoryNode(category))
      )}
    </div>
  );
};

