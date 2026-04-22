import React from "react";
import { cn } from "@/lib/utils";

interface VideoCaseStudyProps {
  className?: string;
  videoUrl?: string;
}

export const VideoCaseStudy = ({ className, videoUrl }: VideoCaseStudyProps) => {
  if (videoUrl) {
    return (
      <div className={cn(
        "group relative aspect-video w-full overflow-hidden rounded-[2.5rem] bg-black shadow-2xl transition-all",
        className
      )}>
        <iframe
          src={videoUrl}
          className="absolute inset-0 w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className={cn(
      "group relative aspect-video w-full overflow-hidden rounded-[2.5rem] bg-slate-200 shadow-2xl transition-all",
      className
    )}>
      <div className="h-full w-full bg-gradient-to-br from-slate-100 to-slate-300 flex items-center justify-center p-12">
          <div className="text-center">
            <p className="text-blue-600 font-bold text-2xl mb-2">Case Study</p>
            <p className="text-slate-500 uppercase tracking-widest text-sm">Mini Zalo App</p>
          </div>
      </div>
    </div>
  );
};
