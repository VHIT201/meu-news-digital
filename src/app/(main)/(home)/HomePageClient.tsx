"use client";

import React from "react";
import Image from "next/image";
import { Headline, Subtext, MeUButton, VideoCaseStudy, StatCard, MeUFooter } from "@/components/meu";
import { Calendar, Users, Building2, CheckCircle2, Send, MapPin, Phone, Mail } from "lucide-react";

export default function HomePageClient() {
  return (
    <div className="homepage font-sans bg-white text-gray-900 selection:bg-blue-500/20 overflow-hidden">
      
      {/* 1. ORIGINAL HERO SECTION (from your screenshot) */}
      <section className="relative pt-32 pb-16 px-4 bg-gradient-to-b from-blue-50/80 via-white to-white">
        <div className="container mx-auto max-w-6xl relative z-10">
          <header className="max-w-4xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Mini zalo app
            </h1>
            <p className="text-lg md:text-xl text-blue-600/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              Chỉ một cú chạm trong Zalo, người dùng đã có thể đặt lịch, thanh toán, 
              tra cứu thông tin và quản lý hồ sơ – như một ứng dụng đầy đủ.
            </p>
            <MeUButton showArrow className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-8 py-3 font-semibold shadow-lg shadow-blue-500/30">
              Bắt đầu ngay
            </MeUButton>
          </header>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 animate-in fade-in slide-in-from-left-8 duration-1000 delay-200">
              <VideoCaseStudy 
                title="MINI ZALO APP CASE STUDY"
                category="Y KHOA VẠN HẠNH"
              />
            </div>
            
            <div className="lg:col-span-4 flex flex-col gap-5 animate-in fade-in slide-in-from-right-8 duration-1000 delay-300">
              <StatCard 
                icon={<Calendar className="w-5 h-5 text-orange-500" />}
                label="THÀNH LẬP"
                value="+8 Năm"
                className="bg-slate-100/60 border-slate-200"
              />
              <StatCard 
                icon={<Users className="w-5 h-5 text-orange-500" />}
                label="NHÂN SỰ"
                value="100+ Chuyên gia"
                className="bg-slate-100/60 border-slate-200"
              />
              <StatCard 
                icon={<Building2 className="w-5 h-5 text-orange-500" />}
                label="ĐỐI TÁC"
                value="100+ Doanh nghiệp"
                className="bg-slate-100/80 border-slate-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNERS SECTION MATCHING SCREENSHOT */}
      <section className="py-20 relative bg-gradient-to-b from-white to-blue-50/30 overflow-hidden">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Một số đơn vị hợp tác</h2>
          <p className="text-blue-500/80 mb-12 max-w-2xl mx-auto font-medium">
            Hợp tác với những đơn vị uy tín là nền tảng để chúng tôi không ngừng hoàn thiện và 
            mang lại giá trị thực nhất cho cộng đồng doanh nghiệp.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
            {/* The 4 logos typical to your project */}
            {[
              "/images/zalo-mini/khoa-h-c-v-c-ng-ngh0.png",
              "/images/zalo-mini/be-n-n-t-ng-a-d-ch-v0.png",
              "/images/zalo-mini/thang-long-real-group0.png",
              "/images/zalo-mini/sovereign-solutions0.png",
            ].map((img, i) => (
               <div key={i} className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-blue-500/5 hover:shadow-2xl hover:shadow-blue-500/10 flex items-center justify-center border border-gray-100 h-32 transition-all hover:-translate-y-1">
                 <Image src={img} alt={`Partner ${i}`} width={160} height={60} className="object-contain h-full w-full opacity-90 hover:opacity-100 transition-opacity" />
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURES GRID (ZIG-ZAG) */}
      <section className="py-24 relative bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          {[
            {
              title: "Đặt lịch khám và quản lý lịch hẹn thông minh",
              desc: "Thông báo lịch hẹn cho người dùng một cách tự động và tối ưu, giúp phòng khám giảm thiểu tỷ lệ hủy lịch và tăng doanh thu.",
              img: "/images/zalo-mini/container28.png",
              reverse: false
            },
            {
              title: "Sổ khám bệnh điện tử",
              desc: "Lưu trữ toàn bộ lịch sử khám chữa bệnh của bạn ngay trong Zalo. Không cần mang theo giấy tờ, chỉ cần mở Mini Zalo App là xem được ngay: lịch sử khám, kết quả xét nghiệm, đơn thuốc, chẩn đoán và chỉ số sức khỏe. Dễ dàng tra cứu mọi lúc, mọi nơi.",
              img: "/images/zalo-mini/container31.png",
              reverse: true
            },
            {
              title: "E-commerce bán hàng",
              desc: "Mua sản phẩm nhanh chóng, tiện lợi chỉ với vài cú chạm. Thanh toán an toàn qua ZaloPay, nhận hàng tận nơi hoặc lấy tại cửa hàng – tất cả đều nằm gọn trong Mini Zalo App.",
              img: "/images/zalo-mini/container34.png",
              reverse: false
            },
            {
              title: "Chức năng Affiliate",
              desc: "Trở thành cộng tác viên chỉ trong 30 giây. Chia sẻ link sản phẩm cá nhân ngay trong Zalo, giới thiệu cho bạn bè và nhận hoa hồng hấp dẫn mỗi khi có đơn hàng thành công – hoàn toàn tự động và minh bạch.",
              img: "/images/zalo-mini/container37.png",
              reverse: true
            }
          ].map((feat, i) => (
            <div key={i} className={`flex flex-col ${feat.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 mb-32 last:mb-0`}>
              <div className="lg:w-1/2 w-full space-y-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100/50 text-blue-600 mb-2 border border-blue-100 shadow-sm">
                  <span className="font-bold text-xl">0{i + 1}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
                  {feat.title}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-3xl overflow-hidden border border-gray-200 bg-white p-4 md:p-8 hover:-translate-y-2 transition-transform duration-500 shadow-xl shadow-blue-900/5">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-transparent pointer-events-none" />
                  <Image 
                    src={feat.img}
                    alt={feat.title}
                    width={800}
                    height={600}
                    className="w-full h-auto object-contain relative z-10"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE US & STATS */}
      <section className="py-24 relative overflow-hidden bg-slate-50 border-t border-gray-200">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-indigo-400/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
                Đơn vị hàng đầu trong việc <br />
                <span className="text-blue-600">kiểm thử và phát triển</span>
              </h2>
              <p className="text-xl text-gray-600">
                MeU Solutions mang đến sự đổi mới để cung cấp các giải pháp
                phù hợp cho khách hàng với kết quả vượt trội. Chúng tôi tự hào
                là sự đảm bảo thành công cho dự án của bạn.
              </p>
              
              <div className="space-y-4">
                {[
                  "Chất lượng sản phẩm vượt trội",
                  "Áp dụng hệ thống quản lý dự án hiện đại",
                  "Dịch vụ khách hàng chuyên nghiệp",
                  "Đội ngũ chuyên gia giàu kinh nghiệm"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-lg font-medium">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />
                    <span className="text-gray-800">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <MeUButton showArrow>
                  Phát triển ngay
                </MeUButton>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "8+", label: "Năm thành lập" },
                { val: "100+", label: "Nhân sự tài năng" },
                { val: "20+", label: "Năm kinh nghiệm" },
                { val: "100+", label: "Đối tác tiêu biểu" },
              ].map((stat, i) => (
                <div key={i} className="bg-white border border-gray-200 shadow-lg shadow-blue-900/5 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-2">{stat.val}</div>
                  <div className="text-gray-600 font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION (MÀU TRẮNG SÁNG NHƯ YÊU CẦU) */}
      <section className="py-24 relative bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 max-w-6xl text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-gray-900">
            Sẵn sàng đồng hành cùng sự phát triển của bạn
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Vui lòng để lại thông tin hoặc liên hệ trực tiếp với chúng tôi qua các kênh dưới đây để được tư vấn giải pháp tốt nhất.
          </p>
        </div>

        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              {[
                { 
                  icon: <MapPin className="w-5 h-5" />, 
                  title: "VP Đại diện", 
                  desc: "Tầng 17 Vincom center, 72 đường Lê Thánh Tôn, P. Bến Nghé, Q.1, TP. HCM" 
                },
                { 
                  icon: <MapPin className="w-5 h-5" />, 
                  title: "VP Phát triển", 
                  desc: "03 Sông Thao, Phường 2, Quận Tân Bình, TP. HCM" 
                },
                { 
                  icon: <Phone className="w-5 h-5" />, 
                  title: "Điện thoại", 
                  desc: "(+84) 2841099879" 
                },
                { 
                  icon: <Mail className="w-5 h-5" />, 
                  title: "Email", 
                  desc: "contact@meu-solutions.com" 
                }
              ].map((info, i) => (
                <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-gray-900">{info.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{info.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <form className="bg-white border border-gray-200 p-8 md:p-10 rounded-3xl space-y-6 shadow-xl shadow-blue-900/5">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Họ và tên</label>
                    <input 
                      type="text" 
                      placeholder="Nguyễn Văn A"
                      className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Số điện thoại</label>
                    <input 
                      type="text" 
                      placeholder="0901 234 567"
                      className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email</label>
                  <input 
                    type="email" 
                    placeholder="name@company.com"
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Câu hỏi hoặc yêu cầu</label>
                  <textarea 
                    rows={4}
                    placeholder="Tôi muốn tìm hiểu thêm về Zalo Mini App..."
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none font-medium"
                  ></textarea>
                </div>

                <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-500/40">
                  Gửi yêu cầu
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <MeUFooter />
    </div>
  );
}
