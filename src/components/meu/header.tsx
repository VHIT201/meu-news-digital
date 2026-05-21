"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { MeUButton } from "./meu-button";

const navItems = [
  { label: "TRANG CHỦ", href: "/", scrollTo: "trang-chu" },
  { label: "TIN TỨC", href: "/news" },
  { label: "SẢN PHẨM", href: "/features", scrollTo: "giai-phap" },
  { label: "GIỚI THIỆU", href: "/about", scrollTo: "ve-chung-toi" },
];

export const MeUHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/" || pathname === "";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback((item: typeof navItems[0], e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    // On homepage with a scrollTo target, scroll to section instead of navigating
    if (isHomePage && item.scrollTo) {
      e.preventDefault();
      const el = document.getElementById(item.scrollTo);
      if (el) {
        // Small delay to let mobile menu close first
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [isHomePage]);

  const handleContactClick = useCallback(() => {
    setMobileMenuOpen(false);
    if (isHomePage) {
      const el = document.getElementById("lien-he");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [isHomePage]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-white/95 backdrop-blur-md py-4 shadow-sm" 
          : "bg-transparent py-7"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#F39200] rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-orange-200">
            M
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1">
              <span className="font-extrabold text-2xl text-slate-900 tracking-tighter">MeU</span>
              <span className="font-bold text-2xl text-[#F39200] italic leading-none">Solutions</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">
              Media & Leadership Platform
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={isHomePage && item.scrollTo ? `#${item.scrollTo}` : item.href}
              onClick={(e) => handleNavClick(item, e)}
              className={cn(
                "text-[13px] font-bold tracking-widest transition-all hover:text-[#F39200] relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-[#F39200] after:transition-all cursor-pointer",
                pathname === item.href 
                  ? "text-[#F39200] after:w-full" 
                  : "text-slate-800 after:w-0 hover:after:w-full"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Contact Button */}
        <div className="hidden lg:block">
          <MeUButton 
            className="bg-black text-white hover:bg-slate-800 rounded-full px-10 py-3 h-auto text-[11px] font-black tracking-widest"
            onClick={handleContactClick}
          >
            LIÊN HỆ
          </MeUButton>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-slate-900 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 p-8 flex flex-col gap-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={isHomePage && item.scrollTo ? `#${item.scrollTo}` : item.href}
              onClick={(e) => handleNavClick(item, e)}
              className={cn(
                "text-lg font-bold tracking-widest",
                pathname === item.href ? "text-[#F39200]" : "text-slate-800"
              )}
            >
              {item.label}
            </a>
          ))}
          <MeUButton 
            className="bg-black text-white w-full py-4 mt-4"
            onClick={handleContactClick}
          >
            LIÊN HỆ
          </MeUButton>
        </div>
      )}
    </header>
  );
};

