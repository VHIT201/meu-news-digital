import React from "react";
import Link from "next/link";

export const MeUFooter = () => {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-1">
             <Link href="/" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#F39200] rounded-lg flex items-center justify-center text-white font-bold text-lg">M</div>
                <span className="font-extrabold text-xl tracking-tighter">MeU Solutions</span>
             </Link>
             <p className="text-slate-500 text-sm leading-relaxed mb-8">
                MeU Solutions là đơn vị hàng đầu cung cấp giải pháp chuyển đổi số toàn diện cho doanh nghiệp Việt.
             </p>
             <div className="flex gap-4">
                {/* Simple Social Icons */}
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-all">FB</div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-all">YT</div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-all">LI</div>
             </div>
          </div>

          {/* Quick Links */}
          <div>
             <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-white">LIÊN KẾT NHANH</h4>
             <ul className="space-y-4 text-slate-500 text-sm">
                <li><Link href="/" className="hover:text-white transition-all">Trang chủ</Link></li>
                <li><Link href="/news" className="hover:text-white transition-all">Bản tin Headline</Link></li>
                <li><Link href="/about" className="hover:text-white transition-all">Về MeU Solutions</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-all">Đăng ký hội viên</Link></li>
             </ul>
          </div>

          {/* Support */}
          <div>
             <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-white">HỖ TRỢ</h4>
             <ul className="space-y-4 text-slate-500 text-sm">
                <li><Link href="#" className="hover:text-white transition-all">Dịch vụ</Link></li>
                <li><Link href="#" className="hover:text-white transition-all">Sản phẩm</Link></li>
                <li><Link href="#" className="hover:text-white transition-all">Tuyển dụng</Link></li>
                <li><Link href="#" className="hover:text-white transition-all">Chính sách bảo mật</Link></li>
             </ul>
          </div>

          {/* Social / Other */}
          <div>
             <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-white">VĂN PHÒNG</h4>
             <p className="text-slate-500 text-sm leading-relaxed">
                Tầng 17 Vincom Center, 72 Lê Thánh Tôn, <br />
                Quận 1, TP. Hồ Chí Minh
             </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-slate-600 text-xs font-medium uppercase tracking-[0.2em]">
              © 2026 MEU SOLUTIONS. ALL RIGHTS RESERVED.
           </p>
           <div className="flex gap-8 text-[10px] font-bold text-slate-600 tracking-widest uppercase">
              <Link href="#" className="hover:text-white transition-all">Chính sách bảo mật</Link>
              <Link href="#" className="hover:text-white transition-all">Điều khoản dịch vụ</Link>
           </div>
        </div>
      </div>
    </footer>
  );
};
