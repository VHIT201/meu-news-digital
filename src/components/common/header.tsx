"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Giải pháp", href: "#giai-phap" },
  { label: "Tính năng", href: "#tinh-nang" },
  { label: "Về chúng tôi", href: "#ve-chung-toi" },
  { label: "Liên hệ", href: "#lien-he" },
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
          element.scrollIntoView({ behavior: "smooth" });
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
        "fixed top-0 z-50 w-full transition-all duration-700",
        !scrolled ? "bg-gradient-to-b from-black/60 via-black/20 to-transparent py-6" : "bg-[#0A0A0A]/90 backdrop-blur-2xl py-3 border-b border-white/5 shadow-2xl"
      )}
    >
      <div className="container mx-auto px-4 md:px-10 lg:px-20">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="group flex items-center gap-2"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <div className="relative">
                <div className={cn(
                  "transition-all duration-500 transform-gpu",
                  scrolled ? "scale-90" : "scale-100"
                )}>
                  <Image 
                    src="https://meu.com.vn/wp-content/uploads/2025/07/logo-meu-solutions-new-no-background.png" 
                    alt="MeU Solutions Logo" 
                    width={180} 
                    height={70} 
                    className="w-auto h-12 md:h-14 object-contain"
                    priority
                  />
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Pill Style */}
          <nav className={cn(
            "hidden lg:flex items-center gap-1 p-1 rounded-full transition-all duration-500 border",
            scrolled
              ? "bg-white/5 border-white/5 backdrop-blur-md"
              : "bg-black/20 border-white/10 backdrop-blur-sm"
          )}>
            {navItems.map((link) => {
              const isActive = pathname === "/" && typeof window !== "undefined" && window.location.hash === link.href;
              return (
                <Link
                  key={link.href}
                  href={pathname === "/" ? link.href : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "relative px-6 py-2 rounded-full transition-all duration-300 text-sm font-bold tracking-tight",
                    isActive
                      ? "bg-orange-500 text-black shadow-lg"
                      : "text-white/80 hover:text-orange-400"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button 
              onClick={() => setIsVideoOpen(true)} 
              className={cn(
                "rounded-full font-black px-8 py-2 h-11 transition-all duration-500 uppercase tracking-widest text-[11px] border",
                scrolled
                  ? "bg-orange-500 text-black hover:bg-orange-400 border-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                  : "bg-white/5 text-white hover:bg-white/10 border-white/10 backdrop-blur-md"
              )}
            >
              XEM DEMO
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0A0A0A] border-t border-white/5 overflow-hidden"
          >
            <div className="p-6 space-y-3">
              {navItems.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between p-4 rounded-2xl bg-white/5 text-white font-bold border border-white/5 active:bg-orange-500 active:text-black"
                >
                  <span>{link.label}</span>
                  <ChevronRight size={18} />
                </Link>
              ))}
              <Button 
                className="w-full mt-4 py-7 bg-orange-500 text-black font-black rounded-2xl"
                onClick={() => {
                  setIsOpen(false);
                  setIsVideoOpen(true);
                }}
              >
                XEM DEMO NGAY
              </Button>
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
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md"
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
