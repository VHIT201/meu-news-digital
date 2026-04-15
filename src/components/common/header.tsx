"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import ContactDrawer from "./ContactDrawer";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Tin tức", href: "/news" },
  { label: "Sản phẩm", href: "/features" },
  { label: "Giới thiệu", href: "/about" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const pathname = usePathname();

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <ContactDrawer
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      {/* Normal Full-Width Header with Subtle Transparency */}
      <header className="fixed top-0 left-0 z-50 w-full h-16 md:h-22 bg-white/90 backdrop-blur-md border-b border-slate-200/50 shadow-sm transition-all duration-300">
        <div className="container mx-auto h-full px-6 flex items-center justify-between">
          {/* Left: Logo Section */}
          <div className="flex-1 flex items-center justify-start">
            <Link
              href="/"
              className="flex items-center gap-3 lg:gap-4 group/logo"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <div className="flex items-center justify-center">
                <Image
                  src="https://meu.com.vn/wp-content/uploads/2025/07/logo-meu-solutions-new-no-background.png"
                  alt="Headline Logo"
                  width={80}
                  height={80}
                  className="w-18 h-18 md:w-20 md:h-20 object-contain drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black tracking-tighter text-slate-900 leading-none">
                  Head<span className="text-[#F59E0B] italic">line</span>
                </span>
                <span className="text-[9px] md:text-[11px] uppercase tracking-[0.1em] md:tracking-[0.2em] font-bold text-slate-600 mt-1 whitespace-nowrap">
                  Media & Leadership Platform
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center gap-1">
            {navItems.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={cn(
                  "px-5 py-2 text-[13px] font-black transition-all relative group uppercase tracking-widest",
                  pathname === link.href
                    ? "text-primary"
                    : "text-slate-700 hover:text-primary",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-5 right-5 h-0.5 bg-primary transition-transform duration-300",
                    pathname === link.href
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* Right: Action Buttons */}
          <div className="flex-1 flex items-center justify-end gap-4">
            <Button
              onClick={() => setIsContactOpen(true)}
              className="hidden lg:flex rounded-full bg-slate-900 text-white hover:bg-primary px-8 h-10 text-[11px] font-black transition-all shadow-lg hover:shadow-primary/20 uppercase tracking-widest"
            >
              Liên hệ
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-900 border border-slate-200 transition-colors hover:bg-slate-100"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-6 flex flex-col gap-6">
                {navItems.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className={cn(
                      "text-lg font-black flex items-center justify-between group",
                      pathname === link.href
                        ? "text-primary"
                        : "text-slate-900",
                    )}
                  >
                    {link.label}
                    <ChevronRight
                      size={20}
                      className={cn(
                        pathname === link.href
                          ? "text-primary"
                          : "text-slate-300",
                      )}
                    />
                  </Link>
                ))}
                <Button
                  onClick={() => {
                    setIsContactOpen(true);
                    setIsOpen(false);
                  }}
                  className="w-full py-6 text-lg rounded-full bg-slate-900 hover:bg-primary text-white font-black transition-all"
                >
                  LIÊN HỆ NGAY
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
