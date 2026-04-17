import React from "react";
import { cn } from "@/lib/utils";
import { Headline, Subtext } from "./";
import Image from "next/image";

interface InfoSectionProps {
  title: React.ReactNode;
  subtitle: string;
  image?: string;
  reverse?: boolean;
  className?: string;
  isDark?: boolean;
  children?: React.ReactNode;
}

export const InfoSection = ({ 
  title, 
  subtitle, 
  image, 
  reverse, 
  className, 
  isDark, 
  children 
}: InfoSectionProps) => {
  return (
    <section className={cn(
      "py-20 md:py-32 px-6",
      isDark ? "bg-[#111] text-white" : "bg-white text-slate-900",
      className
    )}>
      <div className={cn(
        "container mx-auto grid md:grid-cols-2 gap-16 items-center",
        reverse && "md:flex-row-reverse"
      )}>
        <div className={cn(reverse ? "md:order-2" : "md:order-1")}>
          <div className="inline-block px-4 py-1 rounded-full bg-orange-500/10 text-orange-500 text-[10px] font-bold tracking-widest mb-6">
            MEU SOLUTIONS
          </div>
          <Headline className={cn("mb-8", isDark && "text-white")}>
            {title}
          </Headline>
          <Subtext className={cn("mb-10", isDark && "text-slate-400")}>
            {subtitle}
          </Subtext>
          {children}
        </div>
        <div className={cn(
          "relative aspect-square md:aspect-video rounded-[2.5rem] overflow-hidden bg-slate-100",
          reverse ? "md:order-1" : "md:order-2"
        )}>
          {image ? (
            <Image src={image} alt="Feature" fill className="object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-400 flex items-center justify-center">
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Image Placeholder</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
