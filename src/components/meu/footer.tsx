"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Facebook, Youtube, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export const MeUFooter = () => {
  const pathname = usePathname();
  const router = useRouter();

  const footerLinks = [
    { label: "Giải pháp số", href: "#giai-phap" },
    { label: "Về chúng tôi", href: "#ve-chung-toi" },
    { label: "Liên hệ tư vấn", href: "#lien-he" }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      
      if (pathname === "/") {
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
      } else {
        router.push("/" + href);
      }
    }
  };

  return (
    <footer className="relative pt-24 pb-12 overflow-hidden border-t border-slate-300/30" style={{ background: '#f2ede7' }}>
      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20 mb-20">
          
          {/* Column 1: Brand & Desc */}
          <div className="md:col-span-4 space-y-8">
            <div className="space-y-4">
              <Link href="/" className="inline-block transition-transform hover:scale-105">
                <Image 
                  src="https://meu.com.vn/wp-content/uploads/2025/07/logo-meu-solutions-new-no-background.png" 
                  alt="Logo" 
                  width={300} 
                  height={110} 
                  className="w-auto h-20 md:h-24 object-contain"
                />
              </Link>
            </div>
            <p className="text-[#555a52] text-sm leading-relaxed max-w-sm font-semibold">
              Chúng tôi là đơn vị hàng đầu trong việc kiểm thử và phát triển phần mềm máy tính, mang đến giải pháp chuyển đổi số toàn diện cho doanh nghiệp.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Facebook size={18} />, url: "https://www.facebook.com/meusolutions" },
                { icon: <Youtube size={18} />, url: "https://www.youtube.com/@meusolutions857?si=OZAo_IGIUSd6uHeN" },
                { icon: <Linkedin size={18} />, url: "https://www.linkedin.com/company/meu-solutions" }
              ].map((item, index) => (
                <a 
                  key={index}
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-[#4e5e4e] bg-white/40 hover:bg-[#4e5e4e] hover:text-white transition-all shadow-sm cursor-pointer"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Liên hệ */}
          <div className="md:col-span-5 space-y-10">
            <div>
              <h4 className="font-bold text-sm uppercase tracking-[0.2em] text-[#2f312c] mb-2">LIÊN HỆ</h4>
              <div className="w-10 h-[2px] bg-[#4e5e4e]" />
            </div>

            <div className="space-y-6">
              {/* Branch 1 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#4e5e4e]/10 flex items-center justify-center text-[#4e5e4e] shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-[#4e5e4e] uppercase tracking-widest mb-1">VP ĐẠI DIỆN</h5>
                  <p className="text-[#2f312c] text-sm font-semibold leading-relaxed">
                    Tầng 17 Vincom center, 72 đường Lê Thánh Tôn, <br /> phường Sài Gòn, TP. HCM
                  </p>
                </div>
              </div>

              {/* Branch 2 */}
              <div className="flex gap-4 items-start translate-x-14">
                <div>
                  <h5 className="text-[10px] font-bold text-[#4e5e4e] uppercase tracking-widest mb-1">VP PHÁT TRIỂN</h5>
                  <p className="text-[#2f312c] text-sm font-semibold leading-relaxed">
                    03 Sông Thao, Phường 2, Quận Tân Bình, TP. HCM
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 flex items-center justify-center text-[#4e5e4e]">
                  <Phone size={20} />
                </div>
                <p className="text-[#2f312c] font-bold tracking-wide">(+84) 2841099879</p>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 flex items-center justify-center text-[#4e5e4e]">
                  <Mail size={20} />
                </div>
                <Link href="mailto:contact@meu-solutions.com" className="text-[#2f312c] font-bold hover:text-[#4e5e4e] transition-colors">
                  contact@meu-solutions.com
                </Link>
              </div>
            </div>
          </div>

          {/* Column 3: Liên kết */}
          <div className="md:col-span-3 space-y-10">
            <div>
              <h4 className="font-bold text-sm uppercase tracking-[0.2em] text-[#2f312c] mb-2">LIÊN KẾT</h4>
              <div className="w-10 h-[2px] bg-[#4e5e4e]" />
            </div>
            
            <ul className="space-y-6">
              {footerLinks.map((link, i) => (
                <li key={i}>
                  <Link 
                    href={link.href} 
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-[#2f312c]/85 text-sm font-bold hover:text-[#4e5e4e] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-300/40 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="text-[11px] font-bold tracking-[0.05em] text-[#7e8482]">
             © 2026. ALL RIGHTS RESERVED.
           </div>
           <div className="flex gap-10 text-[11px] font-bold text-[#7e8482] tracking-widest uppercase">
              <Link href="#" className="hover:text-[#4e5e4e] transition-all">PRIVACY POLICY</Link>
              <Link href="#" className="hover:text-[#4e5e4e] transition-all">TERMS OF SERVICE</Link>
           </div>
        </div>
      </div>
    </footer>
  );
};
