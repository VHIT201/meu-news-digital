"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { getAssetPath } from "@/lib/assets";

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
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const isMobile = isOpen;
    setIsOpen(false);
    
    if (pathname === "/") {
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.replace("#", "");
        
        // On mobile, wait 300ms for the drawer menu height animation to complete
        // so that the element position calculation is accurate and the scroll is not cancelled.
        const delay = isMobile ? 300 : 0;
        
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - offset;

            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
            });
          }
        }, delay);
      }
    } else {
      if (href.startsWith("#")) {
        e.preventDefault();
        router.push("/" + href);
      }
    }
  };

  // Prevent hydration mismatch by returning null or a simplified version during server-side render
  if (!mounted) return <div className="h-20 w-full bg-transparent" />;

  return (
    <>
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        (!scrolled && !isOpen) 
          ? "bg-transparent py-5" 
          : "bg-white/80 backdrop-blur-md py-2 border-b border-gray-100 shadow-md"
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
                  (scrolled || isOpen) ? "scale-90" : "scale-100"
                )}>
                  <Image 
                    src={getAssetPath("/images/me-u-solutions0.png")} 
                    alt="MeU Solutions Logo" 
                    width={180} 
                    height={70} 
                    className={cn(
                        "w-auto h-12 md:h-14 object-contain transition-all duration-300",
                        (!scrolled && !isOpen) ? "brightness-110 saturate-150" : "brightness-100"
                    )}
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
              ? "px-1 py-1 rounded-full bg-white/70 border border-white/50 shadow-sm backdrop-blur-md"
              : "px-0 py-0 rounded-none bg-transparent border-transparent shadow-none"
          )}>
            {navItems.map((link) => (
              <Link
                key={link.href}
                href={pathname === "/" ? link.href : `/${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative px-5 py-2 rounded-full transition-all duration-300 text-[10px] font-bold tracking-widest uppercase text-slate-700 hover:text-[#2f312c] hover:bg-[#4e5e4e]/10 hover:scale-105 active:scale-95"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex-1 flex items-center justify-end">
            <button
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-700 shadow-sm transition-transform active:scale-95"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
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
            className="lg:hidden bg-white/90 backdrop-blur-md border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="p-5 space-y-2">
              {navItems.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-50 text-slate-800 font-bold border border-gray-100 hover:bg-[#4e5e4e]/10 active:bg-[#4e5e4e] active:text-white transition-all shadow-sm group"
                >
                  <span className="text-[10px] tracking-widest uppercase">{link.label}</span>
                  <ChevronRight size={16} className="text-slate-400 group-active:text-white" />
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
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setIsVideoOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://drive.google.com/file/d/15Lit4Q825_9sptY9zdsRR4JHdQkACPeD/preview"
              className="w-full h-full"
              allowFullScreen
            />
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md hover:bg-white/20 transition-all"
            >
              <X size={20} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
