import React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface MeUButtonProps extends Omit<ButtonProps, "variant"> {
  variant?: "primary" | "yellow" | "outline" | "ghost" | "link" | "destructive" | "secondary";
  showArrow?: boolean;
}

export const MeUButton = React.forwardRef<HTMLButtonElement, MeUButtonProps>(
  ({ className, variant = "primary", showArrow = false, children, ...props }, ref) => {
    
    // Logic xác định class dựa trên variant
    const getVariantClassName = () => {
      switch (variant) {
        case "primary":
          return "bg-gradient-to-r from-blue-600 to-cyan-400 text-white hover:opacity-90 shadow-lg";
        case "yellow":
          return "bg-[#FFD600] text-black hover:bg-[#E6C200] font-bold shadow-md";
        default:
          return ""; // Sử dụng default của shadcn
      }
    };

    const isCustomVariant = variant === "primary" || variant === "yellow";
    
    return (
      <Button
        ref={ref}
        variant={isCustomVariant ? "default" : (variant as ButtonProps["variant"])}
        className={cn(
          "rounded-full h-[52px] px-10 text-[15px] transition-all duration-300 font-semibold group relative overflow-hidden flex items-center justify-center",
          "hover:shadow-xl hover:shadow-blue-500/20 active:scale-[0.98]",
          getVariantClassName(),
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-center gap-2.5 relative z-10">
          <span className="whitespace-nowrap">{children}</span>
          {showArrow && (
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          )}
        </div>
        
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors pointer-events-none" />
      </Button>
    );
  }
);

MeUButton.displayName = "MeUButton";
