import React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  className?: string;
}

export const StatCard = ({ icon, label, value, className }: StatCardProps) => {
  return (
    <div className={cn(
      "flex items-center gap-4 p-5 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-100 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 w-full max-w-[342px]",
      className
    )}>
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-orange-50 text-orange-500">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {label}
        </span>
        <span className="text-xl md:text-2xl font-bold text-slate-800">
          {value}
        </span>
      </div>
    </div>
  );
};
