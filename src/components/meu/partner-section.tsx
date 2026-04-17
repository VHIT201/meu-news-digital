import React from "react";
import { cn } from "@/lib/utils";
import { H2, Subtext } from "./";

const defaultLogos = [
  { name: "Vin HR", color: "bg-green-500/10 text-green-600" },
  { name: "Hoa Chu Onions", color: "bg-red-500/10 text-red-600" },
  { name: "Thang Long Real", color: "bg-blue-500/10 text-blue-600" },
  { name: "Sovereign", color: "bg-cyan-500/10 text-cyan-600" },
];

export const PartnerSection = ({ className }: { className?: string }) => {
  return (
    <section className={cn("py-20 bg-[#0D0D0D] text-white overflow-hidden", className)}>
      <div className="container mx-auto px-6 text-center">
        <H2 className="text-white mb-6">Một số đơn vị | <span className="text-[#F39200]">hợp tác</span></H2>
        <Subtext className="max-w-2xl mx-auto mb-16 text-slate-500">
          Hợp tác với những đơn vị uy tín là nền tảng để chúng tôi không ngừng hoàn thiện 
          và mang lại giá trị thực nhất cho cộng đồng doanh nghiệp.
        </Subtext>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {defaultLogos.map((logo) => (
            <div 
              key={logo.name}
              className="group relative flex items-center justify-center p-8 rounded-2xl bg-white/5 border border-white/10 transition-all hover:bg-white/10 hover:border-orange-500/30"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl bg-orange-500/5" />
              <span className={cn("font-bold text-xl", logo.color)}>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
