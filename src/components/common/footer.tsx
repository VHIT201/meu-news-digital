"use client";

import { MapPin, Phone, Mail, Facebook, Linkedin, Youtube, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const address1 = "Tầng 17 Vincom center, 72 đường Lê Thánh Tôn, phường Sài Gòn, TP. HCM";
  const address2 = "03 Sông Thao, Phường 2, Quận Tân Bình, TP. HCM";
  const phone = "(+84) 2841099879";
  const email = "contact@meu-solutions.com";
  const seoDescription = "MeU Solutions là đơn vị hàng đầu trong việc kiểm thử và phát triển phần mềm máy tính, mang đến giải pháp chuyển đổi số toàn diện cho doanh nghiệp.";

  return (
    <footer className={cn("relative bg-[#0F172A] text-slate-300 pt-12 pb-8 overflow-hidden border-t border-white/5", className)}>
      {/* High-Fidelity Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-[-10%] right-[10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[150px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-12">

          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-5 flex flex-col max-md:items-center max-md:text-center">
            <div className="mb-8">
              <Link href="/" className="flex items-center gap-4">
                <Image
                  src="https://meu.com.vn/wp-content/uploads/2025/07/logo-meu-solutions-new-no-background.png"
                  alt="Headline Logo"
                  width={80}
                  height={80}
                  className="object-contain brightness-110"
                />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-white tracking-tighter leading-none">
                    Head<span className="text-primary italic">line</span>
                  </span>
                  <span className="text-xs uppercase font-bold tracking-widest text-slate-500 mt-1.5">Media & Leadership</span>
                </div>
              </Link>
            </div>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed mb-10 max-w-md font-medium">
              {seoDescription}
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: "https://www.facebook.com/meusolutions" },
                { icon: Youtube, href: "https://youtube.com/@meusolutions857?si=OZAo_IGIUSd6uHeN" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/meu-solutions" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-black hover:border-primary transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-1 lg:col-span-4">
            <h4 className="text-[12px] font-black uppercase tracking-[0.3em] text-white mb-10">
              Thông tin liên hệ
            </h4>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin size={20} />
                </div>
                <div className="flex flex-col gap-4">
                  <div className="text-sm">
                    <span className="text-primary text-[10px] font-black uppercase tracking-widest block mb-1">Trụ sở chính</span>
                    <span className="text-slate-300 leading-relaxed font-medium">{address1}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-primary text-[10px] font-black uppercase tracking-widest block mb-1">Trung tâm R&D</span>
                    <span className="text-slate-300 leading-relaxed font-medium">{address2}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <a href={`tel:${phone}`} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                    <Phone size={18} className="text-primary group-hover:text-black" />
                  </div>
                  <span className="text-sm font-bold text-slate-300 group-hover:text-primary transition-colors">{phone}</span>
                </a>

                <a href={`mailto:${email}`} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                    <Mail size={18} className="text-primary group-hover:text-black" />
                  </div>
                  <span className="text-sm font-bold text-slate-300 group-hover:text-primary transition-colors">{email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Links Column */}
          <div className="md:col-span-1 lg:col-span-3">
            <h4 className="text-[12px] font-black uppercase tracking-[0.3em] text-white mb-10">
              Liên kết nhanh
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Giải pháp số", href: "/solutions" },
                { label: "Bản tin Headline", href: "/news" },
                { label: "Về MeU Solutions", href: "/about" },
                { label: "Đăng ký hội viên", href: "https://vcci.erp.meu-solutions.com/dang-ky" }
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ChevronRight size={14} className="text-primary opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all mr-2" />
                    <span className="font-bold tracking-tight">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            © 2026 <span className="text-primary font-black italic">MeU Solutions</span>. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Chính sách bảo mật</Link>
            <Link href="#" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Điều khoản dịch vụ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}