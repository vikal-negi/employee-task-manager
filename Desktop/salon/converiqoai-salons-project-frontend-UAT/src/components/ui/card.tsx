"use client";
import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { getGlassCard, getGlamourColors, getCardTitle } from '@/utils/glamourTheme';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  const { theme } = useTheme();
  const cardStyle = getGlassCard(theme, "soft");
  
  return (
    <div className={`rounded-lg ${className}`} style={cardStyle}>
      {children}
    </div>
  );
};

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '' }) => {
  const { theme } = useTheme();
  const colors = getGlamourColors(theme);
  
  return (
    <div 
      className={`px-6 py-4 border-b ${className}`}
      style={{
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
        borderBottomColor: colors.border,
      }}
    >
      {children}
    </div>
  );
};

export const CardContent: React.FC<CardContentProps> = ({ children, className = '' }) => {
  return (
    <div className={`px-6 py-4 ${className}`}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<CardTitleProps> = ({ children, className = '' }) => {
  const { theme } = useTheme();
  
  return (
    <h3 className={`text-lg font-semibold ${className}`} style={getCardTitle(theme)}>
      {children}
    </h3>
  );
};