"use client";

import { ReactNode } from "react";

interface DeepDiveProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "featured" | "compact";
}

export function DeepDive({ 
  title, 
  description, 
  children, 
  className = "",
  variant = "default"
}: DeepDiveProps) {
  const variantStyles = {
    default: "bg-white rounded-xl p-8 shadow-sm",
    featured: "bg-gradient-to-br from-[#FAF8F5] to-white rounded-xl p-10 shadow-lg border border-[#E8E5E0]",
    compact: "bg-white rounded-lg p-6 shadow-sm"
  };

  return (
    <section className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-display font-semibold text-[#2B2B2B]">
          {title}
        </h2>
        {description && (
          <p className="text-[#2B2B2B]/60 font-body text-[15px]">
            {description}
          </p>
        )}
      </div>

      {/* Content */}
      <div className={variantStyles[variant]}>
        {children}
      </div>
    </section>
  );
}
