"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MeUButton, VideoCaseStudy, StatCard, MeUFooter } from "@/components/meu";
import { Calendar, Users, Building2, Send, MapPin, Phone, Mail, Loader2 } from "lucide-react";
import { getAssetPath } from "@/lib/assets";
import { useToast } from "@/hooks/use-toast";

const MEU_PARTNERS = [
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-02.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-03.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-04.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-05.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-06.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-07.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-08.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-09.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-10.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-11.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-12.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-13.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-14.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-15.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-16.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-17.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-18.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-19.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-20.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-21.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-22.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-23.png",
  "https://meu.com.vn/wp-content/uploads/2025/07/anax-partner-24.png",
];

export default function HomePageClient() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({

    full_name: "",
    phone_number: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.full_name || !formData.phone_number || !formData.message) {
      toast({
        title: "Thiếu thông tin",
        description: "Vui lòng điền đầy đủ các trường bắt buộc (*)",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://giangvien.org/ceovcci-backend";
      const response = await fetch(`${baseUrl}/api/v1.0/ticket`, {

        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          website: "zalo-mini-app",
          full_name: formData.full_name,

          phone_number: formData.phone_number,
          email: formData.email,
          message: formData.message,
          status: "New",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Gửi yêu cầu thất bại");
      }

      setSubmitted(true);
      toast({
        title: "Gửi thành công!",
        description: "Chúng tôi sẽ liên hệ với bạn sớm nhất có thể.",
      });


      // Reset form
      setFormData({
        full_name: "",
        phone_number: "",
        email: "",
        message: "",
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Đã có lỗi xảy ra, vui lòng thử lại sau.";
      toast({
        title: "Lỗi",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="homepage font-sans bg-white text-gray-900 selection:bg-blue-500/20 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section id="trang-chu" className="relative pt-32 pb-16 px-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #e8f0fe 0%, #f0f7ff 40%, #f8fafc 100%)' }}>
        
        {/* Silk wave background effect */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Main wave shape */}
          <div 
            className="absolute w-[140%] h-[80%] -left-[20%] top-[10%] opacity-60"
            style={{
              background: 'radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 40%, transparent 70%)',
            }}
          />
          <div 
            className="absolute w-[120%] h-[60%] -right-[10%] top-[20%] opacity-50"
            style={{
              background: 'radial-gradient(ellipse at 70% 40%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 50%, transparent 70%)',
            }}
          />
          {/* Subtle blue glow */}
          <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-200/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-[#f8fafc] to-transparent" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <header className="max-w-4xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent tracking-tight">
              Mini zalo app
            </h1>
            <p className="text-lg md:text-xl text-blue-600/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              Chỉ một cú chạm trong Zalo, người dùng đã có thể đặt lịch, thanh toán, 
              tra cứu thông tin và quản lý hồ sơ – như một ứng dụng đầy đủ.
            </p>
            <div className="flex justify-center">
              <MeUButton showArrow>
                Bắt đầu ngay
              </MeUButton>
            </div>
          </header>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-8 animate-in fade-in slide-in-from-left-8 duration-1000 delay-200 flex flex-col">
              <VideoCaseStudy 
                className="flex-1 w-full h-full object-cover"
                videoUrl="https://drive.google.com/file/d/1TuBIx83WjDSFNQktfYA-F6jwISrCG_GW/preview"
              />
            </div>
            
            <div className="lg:col-span-4 flex flex-col gap-4 animate-in fade-in slide-in-from-right-8 duration-1000 delay-300 h-full">
              <StatCard 
                icon={<Calendar className="w-5 h-5 text-orange-500" />}
                label="THÀNH LẬP"
                value="+8 Năm"
                className="flex-1 bg-slate-100/60 border-slate-200 shadow-sm max-w-none"
              />
              <StatCard 
                icon={<Users className="w-5 h-5 text-orange-500" />}
                label="NHÂN SỰ"
                value="100+ Chuyên gia"
                className="flex-1 bg-slate-100/60 border-slate-200 shadow-sm max-w-none"
              />
              <StatCard 
                icon={<Building2 className="w-5 h-5 text-orange-500" />}
                label="ĐỐI TÁC"
                value="100+ Doanh nghiệp"
                className="flex-1 bg-slate-100/80 border-slate-200 shadow-sm max-w-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNERS SECTION MATCHING SCREENSHOT */}
      <section id="doi-tac" className="py-20 relative bg-gradient-to-b from-white to-blue-50/30 overflow-hidden">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-[36px] leading-tight font-bold text-blue-600 mb-4">Một số đơn vị hợp tác</h2>
          <p className="text-[20px] text-blue-500/80 mb-12 max-w-3xl mx-auto font-medium">
            Hợp tác với những đơn vị uy tín là nền tảng để chúng tôi không ngừng hoàn thiện và 
            mang lại giá trị thực nhất cho cộng đồng doanh nghiệp.
          </p>

        </div>

        {/* Marquee Container */}
        <div className="relative w-full overflow-hidden mt-6 md:mt-10 py-4">
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 100s linear infinite;
              display: flex;
              width: max-content;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
          
          <div className="animate-marquee gap-6 md:gap-8 px-4">
            {/* Double array to make infinite loop seamless */}
            {[...MEU_PARTNERS, ...MEU_PARTNERS].map((imgUrl, i) => (
              <div 
                key={i} 
                className="flex-shrink-0 bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-lg shadow-blue-500/5 hover:shadow-xl hover:shadow-blue-500/15 flex items-center justify-center border border-gray-100 w-[160px] h-[80px] md:w-[288px] md:h-[128px] transition-all hover:-translate-y-1"
              >
                <Image 
                  src={getAssetPath(imgUrl)} 
                  alt={`Đối tác ${i}`} 
                  width={288} 
                  height={128} 
                  className="object-contain h-full w-full transition-opacity opacity-90 hover:opacity-100" 
                />
              </div>
            ))}
          </div>

          <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[rgba(247,249,252,1)] to-transparent pointer-events-none" />
        </div>
      </section>

      {/* 2.5 NỀN TẢNG HỢP NHẤT */}
      <section id="giai-phap" className="relative py-24 bg-white text-gray-900 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-100/50 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto relative z-10 max-w-6xl text-center px-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-semibold text-sm mb-8 animate-in fade-in slide-in-from-top-4 duration-700 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Giải pháp Zalo Mini App
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Nền tảng hợp nhất <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">xu hướng chuyển đổi số 4.0</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150 font-medium leading-relaxed">
            Mini Zalo App – &quot;Ứng dụng của bạn, ngay trong Zalo&quot;. <br />
            Không tải, không chờ đợi, chỉ cần mở Zalo là dùng được.
          </p>

          {/* Featured Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            {[
              { title: "Mini zalo app y khoa Vạn Hạnh", img: getAssetPath("/images/zalo-mini/container15.png") },
              { title: "Mini zalo app Noni4X", img: getAssetPath("/images/zalo-mini/container18.png") },
              { title: "Mini zalo app cho phòng khám, bệnh viện", img: getAssetPath("/images/zalo-mini/container23.png") },
            ].map((card, i) => (
              <div key={i} className="group flex flex-col bg-[#F4F5F6] rounded-3xl p-4 md:p-5 transition-all duration-300 hover:bg-[#E5B642] hover:shadow-xl hover:shadow-[#E5B642]/20">
                <div className="relative w-full aspect-square rounded-[1.5rem] overflow-hidden mb-5 bg-white transition-colors group-hover:bg-white/60">
                  <Image 
                    src={card.img}
                    alt={card.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 flex items-start justify-center px-2">
                  <h3 className="text-gray-900 font-bold text-[15px] md:text-base text-center leading-tight transition-colors group-hover:text-black">
                    {card.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 3. FEATURES GRID */}
      <section id="tinh-nang" className="py-24 relative bg-[#F8FBFF] overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-20">
            {[
              {
                title: "Đặt lịch khám và quản lý lịch hẹn thông minh",
                desc: "Thông báo lịch hẹn cho người dùng",
                img: getAssetPath("/images/zalo-mini/container28.png"),
              },
              {
                title: "Sổ khám bệnh",
                desc: "Lưu trữ toàn bộ lịch sử khám chữa bệnh của bạn ngay trong Zalo. Không cần mang theo giấy tờ, chỉ cần mở Mini Zalo App là xem được ngay: lịch sử khám, kết quả xét nghiệm, đơn thuốc, chẩn đoán và chỉ số sức khỏe. Dễ dàng tra cứu mọi lúc, mọi nơi.",
                img: getAssetPath("/images/zalo-mini/container31.png"),
              },
              {
                title: "E-commerce bán hàng",
                desc: "Mua sản phẩm nhanh chóng, tiện lợi chỉ với vài cú chạm. Thanh toán an toàn qua ZaloPay, nhận hàng tận nơi hoặc lấy tại cửa hàng – tất cả đều nằm gọn trong Mini Zalo App.",
                img: getAssetPath("/images/zalo-mini/container34.png"),
              },
              {
                title: "Chức năng affiliate",
                desc: "Trở thành cộng tác viên chỉ trong 30 giây. Chia sẻ link sản phẩm cá nhân ngay trong Zalo, giới thiệu cho bạn bè và nhận hoa hồng hấp dẫn mỗi khi có đơn hàng thành công – hoàn toàn tự động và minh bạch.",
                img: getAssetPath("/images/zalo-mini/container37.png"),
              }
            ].map((feat, i) => (
              <div key={i} className="flex flex-col">
                <div className="mb-10 space-y-4">
                  <h2 className="text-3xl font-bold leading-snug text-[#0066FF] lg:min-h-[90px]">
                    {feat.title}
                  </h2>
                  <p className="text-lg text-[#3B82F6] leading-relaxed font-medium lg:min-h-[160px]">
                    {feat.desc}
                  </p>
                </div>
                <div className="w-full relative mt-auto">
                  <Image 
                    src={feat.img}
                    alt={feat.title}
                    width={800}
                    height={600}
                    className="w-full h-auto object-contain drop-shadow-sm transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US & STATS */}
      <section id="ve-chung-toi" className="pt-24 pb-8 relative bg-[#F8FBFF] overflow-hidden border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16 md:mb-20">
            {/* Left Column */}
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight text-[#0066FF]">
                Đơn vị hàng đầu <br className="hidden md:block" />
                trong việc kiểm thử <br className="hidden md:block" />
                và phát triển
              </h2>
              <p className="text-base md:text-lg text-[#3B82F6] max-w-md leading-relaxed font-medium break-words">
                MeU Solutions mang đến sự đổi mới để cung cấp
                các giải pháp phù hợp cho khách hàng với kết quả
                vượt trội. Chúng tôi tự hào là sự đảm bảo thành
                công cho dự án của bạn.
              </p>
              
              <div className="space-y-3 max-w-md">
                {[
                  "Chất lượng sản phẩm vượt trội",
                  "Áp dụng hệ thống quản lý dự án hiện đại",
                  "Dịch vụ khách hàng chuyên nghiệp",
                  "Đội ngũ chuyên gia giàu kinh nghiệm"
                ].map((item, i) => (
                  <div key={i} className="bg-[#EBF2FA] border-l-4 border-[#009688] px-6 py-4 rounded-r-lg">
                    <span className="font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a 
                  href="https://drive.google.com/file/d/1xJKBScjJvcgw8bPGt-DYoFr1v8gDRkjt/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#00B4FF] hover:bg-[#009CE0] text-white rounded-full px-8 py-3 font-semibold shadow-lg shadow-[#00B4FF]/30 transition-all duration-300 flex items-center gap-2 text-sm uppercase tracking-wider w-fit"
                >
                  Hồ sơ năng lực
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="rounded-2xl overflow-hidden shadow-2xl w-full max-w-[616px] h-[460px] relative">
                <Image 
                  src={getAssetPath("/images/zalo-mini/about.jpg")}
                  alt="About Us"
                  width={616}
                  height={460}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-8 right-0 lg:right-0 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-xl max-w-[280px] border border-white/40 z-20">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-500">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 11.5 4 18M13 11.5l7-7"/><path d="M8.5 13.5 10 15l-1.5 1.5-1.5-1.5Z"/><path d="M15.5 10.5 14 9l1.5-1.5 1.5 1.5Z"/><path d="M19 19a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3l-2.5-3H9.5L7 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h15Z"/></svg>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-900">100+</div>
                    <div className="text-xs font-semibold text-gray-500 tracking-wider">ĐỐI TÁC TIN CẬY</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 font-medium italic mb-0">
                  &quot;Kiến tạo giá trị bền vững qua từng dòng code và giải pháp công nghệ.&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6 border-t border-blue-100/50">
            {[
              { val: "8+", label: "Năm thành lập" },
              { val: "100+", label: "Nhân sự tài năng" },
              { val: "20+", label: "Năm kinh nghiệm" },
              { val: "100+", label: "Đối tác tiêu biểu" },
            ].map((stat, i) => (
              <div key={i} className="text-left md:text-center">
                <div className="text-4xl font-bold text-[#0066FF] mb-2">{stat.val}</div>
                <div className="text-sm font-semibold text-[#3B82F6]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section id="lien-he" className="py-24 relative bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Column: Heading & Info */}
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-5xl md:text-6xl font-bold leading-tight text-[#0066FF] outline-none">
                  Sẵn sàng đồng <br /> hành cùng sự <br /> phát triển của bạn
                </h2>
                <p className="text-lg text-[#3B82F6] max-w-md font-medium leading-relaxed">
                  Vui lòng để lại thông tin hoặc liên hệ trực tiếp với chúng tôi qua các kênh dưới đây để được tư vấn giải pháp tốt nhất.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { 
                    icon: <MapPin className="w-5 h-5 text-orange-400" />, 
                    title: "VP Đại diện", 
                    desc: "Tầng 17 Vincom center, 72 đường Lê Thánh Tôn, P. Bến Nghé, Q.1, TP. HCM" 
                  },
                  { 
                    icon: <MapPin className="w-5 h-5 text-orange-400" />, 
                    title: "VP Phát triển", 
                    desc: "03 Sông Thao, Phường 2, Quận Tân Bình, TP. HCM" 
                  },
                  { 
                    icon: <Phone className="w-5 h-5 text-orange-400" />, 
                    title: "Điện thoại", 
                    desc: "(+84) 2841099879" 
                  },
                  { 
                    icon: <Mail className="w-5 h-5 text-orange-400" />, 
                    title: "Email", 
                    desc: "contact@meu-solutions.com" 
                  }
                ].map((info, i) => (
                  <div key={i} className="flex gap-4 items-start group">
                    <div className="w-12 h-12 rounded-xl bg-gray-200/50 text-gray-600 flex items-center justify-center shrink-0 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">{info.title}</h4>
                      <p className="text-gray-900 font-medium leading-relaxed">{info.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              {submitted ? (
                <div className="bg-white p-12 md:p-16 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white relative z-10 text-center space-y-6 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                    <svg className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">Cảm ơn bạn!</h3>
                  <p className="text-gray-500 text-lg leading-relaxed">
                    Yêu cầu của bạn đã được gửi thành công. <br />
                    Chúng tôi sẽ liên hệ lại sớm nhất.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-blue-600 hover:text-blue-700 font-bold transition-all pt-4 flex items-center justify-center gap-2 mx-auto uppercase tracking-wider text-sm"
                  >
                    Gửi yêu cầu khác
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </button>
                </div>
              ) : (
                <div className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white relative z-10">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-4">Họ và tên *</label>
                      <input 
                        type="text" 
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        placeholder="Nguyễn Văn A"
                        required
                        disabled={loading}
                        className="w-full bg-[#EAEAEA]/50 border-none rounded-2xl px-6 py-4 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium outline-none disabled:opacity-50"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-4">Số điện thoại *</label>
                      <input 
                        type="text" 
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        placeholder="0901 234 567"
                        required
                        disabled={loading}
                        className="w-full bg-[#EAEAEA]/50 border-none rounded-2xl px-6 py-4 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium outline-none disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-4">Email</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        disabled={loading}
                        className="w-full bg-[#EAEAEA]/50 border-none rounded-2xl px-6 py-4 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium outline-none disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-4">Câu hỏi hoặc yêu cầu *</label>
                      <textarea 
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tôi muốn tìm hiểu thêm về Zalo Mini App..."
                        required
                        disabled={loading}
                        className="w-full bg-[#EAEAEA]/50 border-none rounded-2xl px-6 py-4 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none font-medium outline-none disabled:opacity-50"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-[#0066FF] to-[#00D1FF] hover:opacity-90 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-500/25 text-lg outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          Đang gửi...
                          <Loader2 className="w-6 h-6 animate-spin" />
                        </>
                      ) : (
                        <>
                          Gửi yêu cầu
                          <Send className="w-6 h-6" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}

              
              {/* Subtle background blob for the card */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-yellow-50 rounded-full blur-3xl opacity-50 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <MeUFooter />
    </div>
  );
}
