"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MeUFooter } from "@/components/meu";
import { Calendar, Folder, Users, MapPin, Phone, Mail, Loader2, ArrowRight, Layers, Newspaper, Maximize2, X, History, Lightbulb, Handshake } from "lucide-react";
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
  const [zoomImage, setZoomImage] = useState<string | null>(null);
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
          website: "tintucso",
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
      <section 
        id="trang-chu" 
        className="relative pt-32 pb-24 px-4 overflow-hidden flex items-center min-h-[650px] lg:min-h-[800px]"
      >
        {/* Optimization: Use Next.js Image with priority for better LCP compared to CSS background-image */}
        <Image
          src={getAssetPath("/images/hero.png")}
          alt="Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center z-0"
        />
        {/* Soft custom tinted overlay for readability and exact layout aesthetics */}
        <div className="absolute inset-0 bg-[#E3E8F0]/70 backdrop-blur-[0.5px] z-[1]" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Content */}
            <div className="lg:col-span-7 space-y-8 text-left animate-in fade-in slide-in-from-left-8 duration-1000">
              <div 
                className="inline-flex items-center gap-2 pl-4 pr-5 py-1.5 bg-white border border-gray-200/80 text-[9px] font-bold text-gray-400 uppercase tracking-widest w-fit shadow-sm"
                style={{
                  clipPath: "polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px)"
                }}
              >
                <span className="w-2 h-2 rounded-full bg-[#5D8B71] animate-pulse" />
                DIGITAL ECOSYSTEM
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-[70px] leading-[1.05] font-bold text-[#2f312c] tracking-tight font-sans">
                MeU Solutions <br />
                xây dựng <br />
                <span className="font-[family-name:var(--font-playfair)] italic font-normal text-[#4e5e4e] block mt-2">
                  nền tảng tin <br />
                  tức số
                </span>
              </h1>

              <p className="text-base md:text-lg text-[#7e8482] max-w-xl leading-relaxed font-medium">
                MeU Solutions – Đối tác tin cậy chuyên xây dựng nền tảng tin tức số hiện đại, tốc độ cao và dễ quản lý. Giúp bạn sở hữu website tin tức chuyên nghiệp, tối ưu SEO và mang lại trải nghiệm đọc tốt nhất cho người dùng.
              </p>

              <div className="pt-2">
                <button 
                  className="bg-[#2f312c] hover:bg-black text-white pl-7 pr-9 py-3.5 font-bold text-[11px] tracking-widest uppercase transition-colors flex items-center gap-3 shadow-lg shadow-black/5"
                  style={{
                    clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)"
                  }}
                >
                  BẮT ĐẦU NGAY
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </button>
              </div>
            </div>

            {/* Right Column: Glassmorphism Cards Container */}
            <div className="lg:col-span-5 w-full max-w-[440px] lg:ml-auto animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
              {/* Outer box with perfect slanted border and top-left/bottom-right cut corners */}
              <div 
                className="p-[1px] bg-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] rounded-[32px] overflow-hidden"
                style={{
                  clipPath: "polygon(36px 0, 100% 0, 100% calc(100% - 36px), calc(100% - 36px) 100%, 0 100%, 0 36px)"
                }}
              >
                <div 
                  className="bg-[#FCFCFC] p-8 flex flex-col gap-6"
                  style={{
                    clipPath: "polygon(35.5px 0, 100% 0, 100% calc(100% - 35.5px), calc(100% - 35.5px) 100%, 0 100%, 0 35.5px)"
                  }}
                >
                  {[
                    { label: "THÀNH LẬP", value: "+8 Năm" },
                    { label: "NHÂN SỰ", value: "100+ Chuyên gia" },
                    { label: "ĐỐI TÁC", value: "100+ Doanh nghiệp" }
                  ].map((stat, i) => (
                    <div 
                      key={i} 
                      className="bg-[#F0F2F6]/90 border border-[#E2E6EE] rounded-[24px] py-6 px-7 flex items-center gap-6 hover:bg-[#E5E8EF] hover:scale-[1.01] transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-[18px] bg-[#F5EDD6] border border-[#FFEBB7] flex items-center justify-center flex-shrink-0 shadow-[0_6px_20px_rgba(230,179,92,0.25)]">
                        <Folder className="w-5 h-5 text-[#E6B35C]" strokeWidth={2.2} />
                      </div>
                      <div>
                        <div className="text-[10px] font-extrabold text-[#A2A9B6] tracking-widest uppercase">{stat.label}</div>
                        <div className="text-2xl font-bold text-black mt-1 font-sans tracking-tight">{stat.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VIDEO SECTION (CASE STUDY / DIGITAL TRANSFORMATION) */}
      <section id="gioi-thieu" className="py-20 relative bg-[#eeeee6] overflow-hidden">
        <div className="container mx-auto px-4 max-w-[870px] text-center">
          {/* World Map Video Player */}
          <div className="relative aspect-video rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-gray-200/80 bg-black shadow-[0_30px_70px_rgba(0,0,0,0.12)] group">
            <iframe
              src="https://drive.google.com/file/d/15Lit4Q825_9sptY9zdsRR4JHdQkACPeD/preview"
              className="absolute inset-0 w-full h-full border-none"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-[2rem] md:rounded-[2.5rem]" />
          </div>
        </div>
      </section>

      {/* 2.5 BÀI TOÁN ĐẶT RA */}
      <section id="challenges" className="relative py-28 bg-[#F4EEE6] text-[#2f312c] overflow-hidden">
        <div className="container mx-auto relative z-10 max-w-6xl px-4">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Image wrapper with slanted cut bottom-right corner and rotated sohoa.png */}
            <div className="lg:col-span-6 w-full max-w-xl mx-auto animate-in fade-in slide-in-from-left-8 duration-1000">
              <div 
                className="w-full aspect-[4/3] rounded-[2.5rem] bg-[#EAECE6]/80 flex items-center justify-center p-8 relative shadow-inner overflow-hidden"
              >
                <div className="relative w-full h-full transition-transform duration-500 hover:scale-105 cursor-pointer">
                  <Image 
                    src="/images/sohoa.png" 
                    alt="Bài toán số hóa" 
                    fill 
                    className="object-contain filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.12)]" 
                  />
                </div>
              </div>
            </div>
            
            {/* Right Column: Heading & Challenge Items list */}
            <div className="lg:col-span-6 space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
              <div className="text-[10px] font-extrabold text-[#7e8482] uppercase tracking-[0.25em] mb-4">
                DIGITAL SHOWROOM
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-[48px] font-bold text-[#2f312c] leading-[1.1] tracking-tight mb-12">
                Bài toán đặt ra trong <br className="hidden md:block" />
                quá trình số hoá hệ <br className="hidden md:block" />
                thống
              </h2>
              
              <div className="space-y-10">
                {[
                  {
                    num: "01",
                    title: "Website khó mở rộng",
                    desc: "Hệ thống cũ thiếu tính linh hoạt khi cần tích hợp thêm các thông tin mới hoặc phân hệ quản lý phức tạp"
                  },
                  {
                    num: "02",
                    title: "Trải nghiệm chưa hiện đại",
                    desc: "Tốc độ tải trang và giao diện chưa tương xứng với giá trị của doanh nghiệp"
                  },
                  {
                    num: "03",
                    title: "Nội dung rời rạc",
                    desc: "Khó khăn trong việc đồng bộ thông tin giữa các phân hệ và cập nhật tin tức theo thời gian thực"
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 items-start group">
                    <span className="text-xl md:text-2xl font-light text-[#2f312c]/40 mt-1 transition-colors group-hover:text-[#2f312c]">
                      {item.num}
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-bold text-[#2f312c]">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-[#7e8482] leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. FEATURES GRID */}
      <section id="giai-phap" className="py-24 relative bg-[#eeede8] overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h2 className="text-4xl md:text-5xl lg:text-[48px] font-bold text-[#2f312c] mb-6 font-sans">
            Giải pháp MeU triển khai cho <br />
            <span className="font-serif italic font-normal text-[#4e5e4e] lowercase">doanh nghiệp</span>
          </h2>
          <p className="text-base md:text-lg text-[#7e8482] max-w-3xl mx-auto mb-20 font-medium leading-relaxed">
            Một nền tảng số hiện đại, trực quan và linh hoạt, giúp doanh nghiệp đồng bộ hình ảnh thương hiệu, tổ chức nội dung rõ ràng và tăng khả năng tiếp cận người dùng
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Website thương hiệu",
                desc: "Xây dựng bộ nhận diện số chuẩn mực, sang trọng và phản ánh đúng giá trị cốt lõi của doanh nghiệp",
                img: "/images/samco.png",
              },
              {
                title: "Quản lý nội dung",
                desc: "Hệ thống CMS mạnh mẽ cho phép quản trị viên cập nhật hình ảnh, thông số kỹ thuật dễ dàng",
                img: "/images/card2.png",
              },
              {
                title: "Trình bày thông tin",
                desc: "Giao diện và thư viện hình ảnh độ phân giải cao đầy ấn tượng",
                img: "/images/card3.png",
              },
              {
                title: "Hỗ trợ truyền thông",
                desc: "Tích hợp các công cụ SEO và Marketing Automation để tối ưu hoá chiến dịch quảng bá",
                img: "/images/card4.png",
              },
              {
                title: "Tăng khả năng tiếp cận",
                desc: "Lead generation flows được thiết kế mượt mà nhằm chuyển đổi người xem thành khách hàng tiềm năng",
                img: "/images/card5.png",
              },
              {
                title: "Sẵn sàng mở rộng",
                desc: "Cấu trúc Microservices giúp hệ thống dễ dàng nâng cấp và thêm mới các phân hệ quản lý trong tương lai",
                img: "/images/card6.png",
              }
            ].map((feat, i) => (
              <div 
                key={i} 
                className="group flex flex-col bg-[#dee8dd] rounded-[2rem] p-6 shadow-[0_20px_50px_rgba(47,49,44,0.12)] border border-[#2f312c]/8 transition-shadow duration-300 hover:shadow-[0_30px_70px_rgba(47,49,44,0.25)] cursor-pointer"
              >
                {/* Image Container with slanted bottom-right cut corner */}
                <div 
                  className="bg-white rounded-3xl p-4 flex items-center justify-center aspect-[1.5] w-full overflow-hidden mb-6 relative border border-white/40 shadow-sm"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)"
                  }}
                >
                  <Image 
                    src={getAssetPath(feat.img)} 
                    alt={feat.title} 
                    fill
                    className="object-contain p-2" 
                  />
                </div>
                
                <h3 className="text-xl font-bold text-[#2f312c] mb-3">{feat.title}</h3>
                <p className="text-sm text-[#7e8482] leading-relaxed font-medium">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.1 PROFESSIONAL ECOSYSTEM */}
      <section id="tinh-nang" className="py-24 relative bg-[#f6f5f0] overflow-hidden">
        {/* Hệ sinh thái quản lý chuyên nghiệp */}
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#2f312c]">
            Hệ sinh thái quản lý chuyên nghiệp
          </h2>
          <p className="text-base md:text-lg text-[#7e8482] max-w-3xl mx-auto mb-20 font-medium leading-relaxed">
            Giải pháp toàn diện giúp hiện đại hóa quy trình vận hành và nâng cao trải nghiệm cho hội viên trong kỷ nguyên số.
          </p>
          
          <div className="space-y-16 text-left">
            {[
              {
                title: "Quản lý banner và nội dung trang chủ",
                desc: "Giao diện kéo thả trực quan giúp cho đội ngũ marketing thay đổi thông điệp chiến dịch và banner chỉ trong vài giây",
                bullets: ["Tuỳ chỉnh layout linh hoạt", "Tối ưu hoá kích thước ảnh tự động", "Hỗ trợ đa ngôn ngữ"],
                img: "/images/qu-n-l-danh-s-ch-ph-duy-t0.png",
                icon: <Calendar className="w-5 h-5 text-amber-600" />
              },
              {
                title: "Danh mục thông tin và trang chi tiết",
                desc: "Trình bày thông số kỹ thuật một cách khoa học, kết hợp hình ảnh chân thực giúp khách hàng nắm bắt đầy đủ thông tin",
                bullets: ["Bộ lọc tìm kiếm thông minh", "Hiển thị phân cấp rõ ràng", "Responsive trên mobile"],
                img: "/images/qu-n-l-danh-s-ch-ph-duy-t2.png",
                icon: <Layers className="w-5 h-5 text-amber-600" />,
                reverse: true
              },
              {
                title: "Tin tức và nội dung truyền thông",
                desc: "Cập nhật tin tức mới nhất về ngành, sản phẩm, công nghệ và sự kiện nổi bật. Những thông tin hữu ích, phân tích sâu và xu hướng nóng nhất được cập nhật liên tục.",
                bullets: ["Biên tập và xuất bản tin bài dễ dàng", "Chuẩn hóa định dạng hiển thị tin tức", "Cơ chế duyệt bài viết đa cấp độ"],
                img: "/images/qu-n-l-danh-s-ch-ph-duy-t3.png",
                icon: <Newspaper className="w-5 h-5 text-amber-600" />
              }
            ].map((section, idx) => (
              <div 
                key={idx} 
                className="w-full bg-[#ebf0e9] rounded-[2.5rem] md:rounded-[3rem] p-8 lg:p-12 shadow-[0_25px_60px_rgba(47,49,44,0.15)] border border-slate-300/40 relative overflow-hidden transition-all duration-300"
              >
                <div className={`grid lg:grid-cols-12 gap-12 items-center ${section.reverse ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Left Column: Premium Tablet Mockup Frame */}
                  <div className={`lg:col-span-6 w-full ${section.reverse ? 'lg:order-last' : 'lg:order-first'}`}>
                    <div className="relative w-full aspect-[16/10] rounded-[2rem] bg-[#eff4ec] border-[10px] border-[#eff4ec] shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden group">
                      <div className="absolute inset-0 bg-white overflow-hidden rounded-2xl">
                        <Image 
                          src={getAssetPath(section.img)} 
                          alt={section.title} 
                          fill 
                          className="object-cover" 
                        />
                        
                        {/* Interactive Zoom Overlay */}
                        <div 
                          className="absolute inset-0 bg-black/0 hover:bg-black/25 flex items-center justify-center transition-all duration-300 cursor-pointer"
                          onClick={() => setZoomImage(section.img)}
                        >
                          <button 
                            className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/95 hover:bg-white text-[#2f312c] font-bold text-xs uppercase tracking-wider rounded-full shadow-2xl scale-0 group-hover:scale-100 transition-all duration-300 transform"
                          >
                            <Maximize2 className="w-4 h-4 text-amber-600" />
                            Xem chi tiết
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column: Copy & Details */}
                  <div className="lg:col-span-6 space-y-6">
                    {/* Icon container */}
                    <div className="w-12 h-12 rounded-xl bg-amber-100/90 border border-amber-200/50 flex items-center justify-center shadow-sm">
                      {section.icon}
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-[#2f312c] leading-tight">
                      {section.title}
                    </h3>
                    
                    <p className="text-sm md:text-base text-[#7e8482] font-medium leading-relaxed">
                      {section.desc}
                    </p>
                    
                    {section.bullets.length > 0 && (
                      <div className="space-y-3 pt-2">
                        {section.bullets.map((bullet, i) => (
                          <div 
                            key={i} 
                            className="flex items-center gap-3 py-2.5 px-4 bg-white/40 border border-white/20 rounded-2xl w-fit shadow-[0_2px_10px_rgba(0,0,0,0.01)] transition-transform duration-300 hover:translate-x-1"
                          >
                            <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                            <span className="text-xs md:text-sm font-bold text-[#2f312c]/95">{bullet}</span>
                          </div>
                        ))}
                      </div>
                    )}



                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US & STATS */}
      <section id="ve-chung-toi" className="py-28 relative bg-[#fcfcfa] overflow-hidden border-t border-slate-200/40">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-center mb-24">
            
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-8 text-left">
              <h2 className="text-4xl md:text-5xl font-bold leading-[1.15] text-[#2f312c] tracking-tight">
                Đơn vị hàng đầu trong việc <br />
                <span className="font-serif italic font-normal text-[#4e5e4e] lowercase">kiểm thử & phát triển</span>
              </h2>
              
              <p className="text-sm md:text-base text-[#7e8482] max-w-xl leading-relaxed font-medium">
                MeU Solutions mang đến sự đổi mới để cung cấp các giải pháp phù hợp cho khách hàng với kết quả vượt trội. Chúng tôi tự hào là sự đảm bảo thành công cho dự án của bạn.
              </p>
              
              <div className="space-y-3.5 max-w-xl">
                {[
                  "Chất lượng sản phẩm vượt trội",
                  "Áp dụng hệ thống quản lý dự án hiện đại",
                  "Dịch vụ khách hàng chuyên nghiệp",
                  "Đội ngũ chuyên gia giàu kinh nghiệm"
                ].map((item, i) => (
                  <div 
                    key={i} 
                    className="bg-[#eeede8]/80 border-l-[3px] border-[#4e5e4e] px-6 py-4 rounded-r-2xl shadow-[0_2px_8px_rgba(0,0,0,0.01)] transition-transform duration-300 hover:translate-x-1"
                  >
                    <span className="font-bold text-sm md:text-base text-[#2f312c]/90">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a 
                  href="https://drive.google.com/file/d/1xJKBScjJvcgw8bPGt-DYoFr1v8gDRkjt/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#2f312c] text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:bg-[#4e5e4e] shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  style={{
                    clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)"
                  }}
                >
                  Hồ sơ năng lực
                  <ArrowRight className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end w-full">
              <div className="rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(47,49,44,0.12)] w-full max-w-[580px] aspect-[4/3] relative border border-slate-200/20">
                <Image 
                  src={getAssetPath("/images/sohoa.png")}
                  alt="About Us"
                  fill
                  className="object-cover hover:scale-102 transition-transform duration-700"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-10 right-0 lg:-right-4 bg-white/90 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-[0_25px_60px_rgba(47,49,44,0.15)] max-w-[320px] border border-white/50 z-20 text-left">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100/90 border border-amber-200/50 flex items-center justify-center shadow-sm">
                    <Handshake className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-[#2f312c]">100+</div>
                    <div className="text-[10px] font-bold text-[#7e8482] tracking-wider uppercase">ĐỐI TÁC TIN CẬY</div>
                  </div>
                </div>
                <p className="text-xs md:text-sm text-[#7e8482] font-semibold italic leading-relaxed">
                  &quot;Kiến tạo giá trị bền vững qua từng dòng code và giải pháp công nghệ.&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
            {[
              { val: "8+", label: "NĂM THÀNH LẬP", icon: <History className="w-4 h-4 text-amber-600" /> },
              { val: "100+", label: "NHÂN SỰ TÀI NĂNG", icon: <Users className="w-4 h-4 text-amber-600" /> },
              { val: "20+", label: "NĂM KINH NGHIỆM", icon: <Lightbulb className="w-4 h-4 text-amber-600" /> },
              { val: "100+", label: "ĐỐI TÁC TIÊU BIỂU", icon: <Handshake className="w-4 h-4 text-amber-600" /> },
            ].map((stat, i) => (
              <div 
                key={i} 
                className="bg-white rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(47,49,44,0.06)] border border-slate-200/30 flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_25px_60px_rgba(47,49,44,0.09)]"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100/70 border border-amber-200/40 flex items-center justify-center mb-6">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-extrabold text-[#2f312c] mb-2">{stat.val}</div>
                <div className="text-[10px] font-extrabold text-[#7e8482] tracking-widest uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 PARTNERS SECTION MATCHING SCREENSHOT */}
      <section id="doi-tac" className="py-20 relative bg-[#fcfbf9] overflow-hidden border-t border-slate-200/20">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <h2 className="text-[38px] md:text-[44px] leading-tight font-normal text-[#2c2a26] tracking-tight mb-6 font-sans">
            Một số đơn vị <br />
            <span className="italic text-[#4e5e4e]" style={{ fontFamily: "var(--font-playfair)" }}>hợp tác</span>
          </h2>
          <p className="text-sm md:text-base text-[#555a52] max-w-3xl mx-auto leading-relaxed font-medium">
            Hợp tác với những đơn vị uy tín là nền tảng để chúng tôi không ngừng hoàn thiện và <br className="hidden md:block" />
            mang lại giá thực nhất cho cộng đồng doanh nghiệp.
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
              /* Optimization: Enable GPU acceleration for the marquee animation */
              will-change: transform;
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
                className="flex-shrink-0 bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-sm hover:shadow-md flex items-center justify-center border border-slate-200/50 w-[160px] h-[80px] md:w-[288px] md:h-[128px] transition-all hover:-translate-y-1"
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

          <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#fcfbf9] to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#fcfbf9] to-transparent pointer-events-none" />
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section id="lien-he" className="py-24 relative bg-[#f6f5f0] overflow-hidden border-t border-slate-200/40">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          
          {/* Header centered */}
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-[#2f312c] tracking-tight mb-4">
              Sẵn sàng đồng hành cùng sự <br /> phát triển của bạn
            </h2>
            <p className="text-sm md:text-base text-[#7e8482] max-w-2xl mx-auto font-medium leading-relaxed">
              Vui lòng để lại thông tin hoặc liên hệ trực tiếp với chúng tôi qua các kênh dưới đây để được tư vấn giải pháp tốt nhất.
            </p>
          </div>

          {/* Unified Card Container */}
          <div className="w-full bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-200/60 overflow-hidden relative z-10">
            <div className="grid md:grid-cols-12 h-full">
              
              {/* Left Column: Contact Info filling the left area */}
              <div className="md:col-span-5 bg-[#eeebe5] p-10 lg:p-14 flex flex-col justify-center space-y-8 text-left h-full">
                {[
                  { 
                    icon: <MapPin className="w-4 h-4 text-[#c5a040]" />, 
                    title: "VP Đại diện", 
                    desc: "Tầng 17 Vincom center, 72 đường Lê Thánh Tôn, P. Bến Nghé, Q.1, TP. HCM" 
                  },
                  { 
                    icon: <MapPin className="w-4 h-4 text-[#c5a040]" />, 
                    title: "VP Phát triển", 
                    desc: "03 Sông Thao, Phường 2, Quận Tân Bình, TP. HCM" 
                  },
                  { 
                    icon: <Phone className="w-4 h-4 text-[#c5a040]" />, 
                    title: "Điện thoại", 
                    desc: "(+84) 2841099879" 
                  },
                  { 
                    icon: <Mail className="w-4 h-4 text-[#c5a040]" />, 
                    title: "Email", 
                    desc: "contact@meu-solutions.com" 
                  }
                ].map((info, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-[0.8rem] bg-[#e4e2dd] text-[#c5a040] flex items-center justify-center shrink-0">
                      {info.icon}
                    </div>
                    <div className="space-y-1 mt-0.5">
                      <h4 className="text-[11px] font-medium text-[#2f312c]">{info.title}</h4>
                      <p className="text-[13px] text-[#2f312c] font-normal leading-relaxed break-words">{info.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Form in pure white */}
              <div className="md:col-span-7 bg-white p-10 lg:p-14 flex flex-col justify-center text-left">
                {submitted ? (
                  <div className="space-y-6 text-center py-12 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                      <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-bold text-[#2f312c]">Cảm ơn bạn!</h3>
                    <p className="text-[#7e8482] text-base leading-relaxed">
                      Yêu cầu của bạn đã được gửi thành công. <br />
                      Chúng tôi sẽ liên hệ lại sớm nhất.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-[#2f312c] hover:text-[#4e5e4e] font-bold transition-all pt-4 flex items-center justify-center gap-2 mx-auto uppercase tracking-wider text-xs"
                    >
                      Gửi yêu cầu khác
                      <ArrowRight className="w-4 h-4 text-[#2f312c]" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Form Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                      
                      {/* Họ và tên */}
                      <div className="space-y-2">
                        <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">Họ và tên</label>
                        <input 
                          type="text" 
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleChange}
                          placeholder="Jane"
                          required
                          disabled={loading}
                          className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                        />
                      </div>

                      {/* Số điện thoại */}
                      <div className="space-y-2">
                        <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">Số điện thoại</label>
                        <input 
                          type="text" 
                          name="phone_number"
                          value={formData.phone_number}
                          onChange={handleChange}
                          placeholder="09xxxxxxxx"
                          required
                          disabled={loading}
                          className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">Email</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="jane@example.com"
                          disabled={loading}
                          className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                        />
                      </div>

                      {/* Câu hỏi hoặc yêu cầu */}
                      <div className="space-y-2">
                        <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">Câu hỏi hoặc yêu cầu</label>
                        <input 
                          type="text" 
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="example"
                          required
                          disabled={loading}
                          className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                        />
                      </div>

                    </div>

                    {/* Submit Button slanted */}
                    <div className="pt-6">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-4 bg-[#8fa492] hover:bg-[#7d9380] text-white font-bold text-[11px] tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                          clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)"
                        }}
                      >
                        {loading ? (
                          <>
                            Đang gửi...
                            <Loader2 className="w-4 h-4 animate-spin text-white" />
                          </>
                        ) : (
                          <>
                            Gửi yêu cầu
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <MeUFooter />

      {/* LIGHTBOX MODAL FOR ZOOMING IMAGES */}
      {zoomImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setZoomImage(null)}
        >
          {/* Close button */}
          <button 
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all border border-white/10 shadow-lg cursor-pointer"
            onClick={() => setZoomImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Image Container with scale-in animation */}
          <div 
            className="relative max-w-5xl w-full aspect-[16/10] bg-neutral-900 border-[10px] border-[#eff4ec] rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Image 
              src={getAssetPath(zoomImage)} 
              alt="Zoomed Detail" 
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
