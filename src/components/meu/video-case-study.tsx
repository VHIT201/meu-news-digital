import React from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface VideoCaseStudyProps {
  thumbnailUrl?: string;
  category?: string;
  title?: string;
  className?: string;
}

export const VideoCaseStudy = ({ thumbnailUrl, category, title, className }: VideoCaseStudyProps) => {
  return (
    <div className={cn(
      "group relative aspect-video w-full overflow-hidden rounded-[2.5rem] bg-slate-200 shadow-2xl transition-all",
      className
    )}>
      {/* Thumbnail Placeholder */}
      {thumbnailUrl ? (
        <Image 
          src={thumbnailUrl} 
          alt={title || "Case Study"} 
          fill
          className="object-cover"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-slate-100 to-slate-300 flex items-center justify-center p-12">
           <div className="text-center">
              <p className="text-blue-600 font-bold text-2xl mb-2">{title || "Case Study"}</p>
              <p className="text-slate-500 uppercase tracking-widest text-sm">{category || "Mini Zalo App"}</p>
           </div>
        </div>
      )}

      {/* Overlay & Play Button */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/5 transition-all group-hover:bg-black/20">
        <button className="flex h-20 w-20 items-center justify-center rounded-full bg-black/90 text-white shadow-lg transition-transform group-hover:scale-110">
          <Play className="h-8 w-8 fill-current" />
        </button>
      </div>

      {/* Optional Branding Badge */}
      <div className="absolute bottom-8 left-8">
        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-sm">
           <div className="w-6 h-6 bg-orange-500 rounded-sm" />
           <span className="text-xs font-bold text-slate-800">MeU</span>
        </div>
      </div>
    </div>
  );
};
