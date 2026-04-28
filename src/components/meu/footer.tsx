import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Youtube, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export const MeUFooter = () => {
  return (
    <footer className="relative pt-24 pb-12 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #f8fafc 0%, #f0f7ff 100%)' }}>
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
            <p className="text-[#334155] text-sm leading-relaxed max-w-sm font-medium">
              Chúng tôi là đơn vị hàng đầu trong việc kiểm thử và phát triển phần mềm máy tính, mang đến giải pháp chuyển đổi số toàn diện cho doanh nghiệp.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/meusolutions" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-blue-100 flex items-center justify-center text-blue-400 bg-white/50 hover:bg-blue-50 hover:text-blue-600 transition-all shadow-sm">
                <Facebook size={18} />
              </a>
              <a href="https://www.youtube.com/@meusolutions857?si=OZAo_IGIUSd6uHeN" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-blue-100 flex items-center justify-center text-blue-400 bg-white/50 hover:bg-blue-50 hover:text-blue-600 transition-all shadow-sm">
                <Youtube size={18} />
              </a>
              <a href="https://www.linkedin.com/company/meu-solutions" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-blue-100 flex items-center justify-center text-blue-400 bg-white/50 hover:bg-blue-50 hover:text-blue-600 transition-all shadow-sm">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Liên hệ */}
          <div className="md:col-span-5 space-y-10">
            <div>
              <h4 className="font-bold text-sm uppercase tracking-[0.2em] text-gray-800 mb-2">LIÊN HỆ</h4>
              <div className="w-10 h-[2px] bg-[#FFB800]" />
            </div>

            <div className="space-y-6">
              {/* Branch 1 */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#FFF9E6] flex items-center justify-center text-[#FFB800] shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-[#FFB800] uppercase tracking-widest mb-1">VP ĐẠI DIỆN</h5>
                  <p className="text-gray-800 text-sm font-medium leading-relaxed">
                    Tầng 17 Vincom center, 72 đường Lê Thánh Tôn, <br /> phường Sài Gòn, TP. HCM
                  </p>
                </div>
              </div>

              {/* Branch 2 */}
              <div className="flex gap-4 items-start translate-x-14">
                <div>
                  <h5 className="text-[10px] font-bold text-[#FFB800] uppercase tracking-widest mb-1">VP PHÁT TRIỂN</h5>
                  <p className="text-gray-800 text-sm font-medium leading-relaxed">
                    03 Sông Thao, Phường 2, Quận Tân Bình, TP. HCM
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 flex items-center justify-center text-[#FFB800]">
                  <Phone size={20} />
                </div>
                <p className="text-gray-800 font-bold tracking-wide">(+84) 2841099879</p>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 flex items-center justify-center text-[#FFB800]">
                  <Mail size={20} />
                </div>
                <Link href="mailto:contact@meu-solutions.com" className="text-gray-800 font-medium hover:text-blue-600 transition-colors">
                  contact@meu-solutions.com
                </Link>
              </div>
            </div>
          </div>

          {/* Column 3: Liên kết */}
          <div className="md:col-span-3 space-y-10">
            <div>
              <h4 className="font-bold text-sm uppercase tracking-[0.2em] text-gray-800 mb-2">LIÊN KẾT</h4>
              <div className="w-10 h-[2px] bg-[#FFB800]" />
            </div>
            
            <ul className="space-y-6">
              {[
                "Giải pháp số",
                "Về chúng tôi",
                "Liên hệ tư vấn",
                "Đăng ký hội viên"
              ].map((link, i) => (
                <li key={i}>
                  <Link href="#" className="text-slate-700 text-sm font-semibold hover:text-blue-600 transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-blue-100/50 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="text-[11px] font-bold tracking-[0.05em] text-gray-400">
             © 2026. ALL RIGHTS RESERVED.
           </div>
           <div className="flex gap-10 text-[11px] font-bold text-gray-400 tracking-widest uppercase">
              <Link href="#" className="hover:text-blue-600 transition-all">PRIVACY POLICY</Link>
              <Link href="#" className="hover:text-blue-600 transition-all">TERMS OF SERVICE</Link>
           </div>
        </div>
      </div>
    </footer>
  );
};
