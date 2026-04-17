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
          "rounded-full px-10 py-4 h-auto text-base transition-all duration-300 font-bold",
          getVariantClassName(),
          className
        )}
        {...props}
      >
        {children}
        {showArrow && <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />}
      </Button>
    );
  }
);

MeUButton.displayName = "MeUButton";
