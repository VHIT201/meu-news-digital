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
      "flex items-center gap-4 p-5 rounded-3xl bg-white/80 backdrop-blur-sm border border-slate-100 shadow-sm transition-all duration-300 hover:bg-[#E5B642] hover:border-[#E5B642] w-full max-w-[342px] group",
      className
    )}>
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-colors group-hover:bg-white group-hover:text-black">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] transition-colors group-hover:text-black/60">
          {label}
        </span>
        <span className="text-xl md:text-2xl font-bold text-slate-800 transition-colors group-hover:text-black">
          {value}
        </span>
      </div>
    </div>
  );
};
