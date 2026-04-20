import React from "react";
import { H2, Subtext, MeUButton } from "./";
import { Phone, MapPin } from "lucide-react";

export const ContactSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        {/* Left Side: Info */}
        <div className="animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold tracking-widest mb-8 uppercase">
            Let&apos;s talk
          </div>
          <H2 className="mb-8 text-5xl leading-tight">
            Sẵn sàng đồng hành cùng <br />
            <span className="text-blue-600">sự phát triển</span> của bạn
          </H2>
          <Subtext className="mb-12 max-w-md">
            Để lại thông tin, đội ngũ chuyên gia của MeU sẽ liên hệ tư vấn giải pháp tối ưu nhất cho doanh nghiệp của bạn.
          </Subtext>

          <div className="space-y-8">
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                   <MapPin size={24} />
                </div>
                <div>
                   <p className="font-bold text-slate-900">TRỤ SỞ CHÍNH</p>
                   <p className="text-slate-500 text-sm">Tầng 17 Vincom Center, 72 Lê Thánh Tôn, Quận 1, TP. HCM</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                   <Phone size={24} />
                </div>
                <div>
                   <p className="font-bold text-slate-900">HOTLINE</p>
                   <p className="text-slate-500 text-sm">(+84) 2841099879</p>
                </div>
             </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-slate-900 p-10 md:p-16 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
          
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Họ và tên</label>
               <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all outline-none" placeholder="Nguyễn Văn A" />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email của bạn</label>
               <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all outline-none" placeholder="email@example.com" />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Lời nhắn</label>
               <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all resize-none outline-none" placeholder="Bạn cần chúng tôi giúp gì?" />
            </div>
            <MeUButton className="w-full bg-blue-600 hover:bg-blue-700 py-5 rounded-2xl h-auto mt-4" showArrow>
              GỬI YÊU CẦU
            </MeUButton>
          </form>
        </div>
      </div>
    </section>
  );
};
