"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "GIẢI PHÁP", href: "#giai-phap" },
  { label: "TÍNH NĂNG", href: "#tinh-nang" },
  { label: "VỀ CHÚNG TÔI", href: "#ve-chung-toi" },
  { label: "LIÊN HỆ", href: "#lien-he" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    if (pathname === "/") {
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.replace("#", "");
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80; // Header height offset
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }
    } else {
      if (href.startsWith("#")) {
        e.preventDefault();
        router.push("/" + href);
      }
    }
  };

  return (
    <>
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        !scrolled 
          ? "bg-transparent py-6" 
          : "bg-white/95 backdrop-blur-md py-3 border-b border-gray-100 shadow-sm"
      )}
    >
      <div className="container mx-auto px-4 md:px-10 lg:px-20">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex-1 flex items-center justify-start">
            <Link 
              href="/" 
              className="group flex items-center gap-3"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <div className="relative flex items-center gap-3">
                <div className={cn(
                  "transition-all duration-500 transform-gpu",
                  scrolled ? "scale-90" : "scale-100"
                )}>
                  <Image 
                    src="https://meu.com.vn/wp-content/uploads/2025/07/logo-meu-solutions-new-no-background.png" 
                    alt="Logo" 
                    width={180} 
                    height={70} 
                    className="w-auto h-12 md:h-14 object-contain brightness-105 contrast-125 saturate-150"
                    priority
                  />
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Pill Style */}
          <nav className={cn(
            "hidden lg:flex items-center gap-1 transition-all duration-500",
            !scrolled
              ? "px-1 py-1 rounded-full bg-white/80 border border-gray-200/50 shadow-sm backdrop-blur-md"
              : "px-0 py-0 rounded-none bg-transparent border-transparent shadow-none"
          )}>
            {navItems.map((link) => {
              // Simple active state logic
              return (
                <Link
                  key={link.href}
                  href={pathname === "/" ? link.href : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "relative px-5 py-2 rounded-full transition-all duration-300 text-[11px] font-bold tracking-widest uppercase",
                    "text-slate-600 hover:text-blue-600 hover:bg-blue-50/50"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Section (Balanced for centering) */}
          <div className="flex-1 flex items-center justify-end">
            <button
              className="lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-gray-200 text-gray-700 shadow-sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="p-6 space-y-3">
              {navItems.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-800 font-bold border border-gray-100 active:bg-blue-600 active:text-white transition-all shadow-sm group"
                >
                  <span className="text-xs tracking-widest uppercase">{link.label}</span>
                  <ChevronRight size={18} className="text-slate-400 group-active:text-white" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

    {/* Video Modal */}
    <AnimatePresence>
      {isVideoOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setIsVideoOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-5xl aspect-video rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://drive.google.com/file/d/1D1NxYbqK5Wz80oTgQxrXavOHcg9C9Scp/preview"
              className="w-full h-full"
              allowFullScreen
            />
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md hover:bg-white/20 transition-all"
            >
              <X />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
