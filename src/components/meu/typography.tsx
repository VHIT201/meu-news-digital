import { cn } from "@/lib/utils";
import React from "react";

interface TypographyProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const Headline = ({ children, className, ...props }: TypographyProps) => (
  <h1 
    className={cn("text-4xl md:text-6xl font-extrabold tracking-tight text-foreground outline-none", className)} 
    {...props}
  >
    {children}
  </h1>
);

export const H1 = ({ children, className, ...props }: TypographyProps) => (
  <h1 
    className={cn("text-3xl md:text-5xl font-bold text-foreground outline-none", className)} 
    {...props}
  >
    {children}
  </h1>
);

export const H2 = ({ children, className, ...props }: TypographyProps) => (
  <h2 
    className={cn("text-2xl md:text-4xl font-bold text-foreground outline-none", className)} 
    {...props}
  >
    {children}
  </h2>
);

export const H3 = ({ children, className, ...props }: TypographyProps) => (
  <h3 
    className={cn("text-xl md:text-2xl font-semibold text-foreground outline-none", className)} 
    {...props}
  >
    {children}
  </h3>
);

export const Subtext = ({ children, className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p 
    className={cn("text-base md:text-lg text-muted-foreground leading-relaxed", className)} 
    {...props}
  >
    {children}
  </p>
);
