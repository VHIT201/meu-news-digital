"use client";

import { 
  Headline, 
  Subtext, 
  MeUButton, 
  VideoCaseStudy, 
  StatCard, 
  InfoSection, 
  PartnerSection, 
  ContactSection,
  MeUFooter
} from "@/components/meu";
import { Calendar, Users, Building2 } from "lucide-react";

export default function HomePageClient() {
  return (
    <div className="homepage font-sans">
      {/* 1. Hero / Header Content */}
      <section className="pt-40 pb-20 bg-gradient-to-b from-blue-50/50 to-white relative">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <Headline className="mb-8 leading-tight">
              Mini zalo app
            </Headline>
            <Subtext className="max-w-xl mb-10">
              Chỉ một cú chạm trong Zalo, người dùng đã có thể đặt lịch, thanh toán, 
              tra cứu thông tin và quản lý hồ sơ – như một ứng dụng đầy đủ.
            </Subtext>
            <MeUButton showArrow>Bắt đầu ngay</MeUButton>
          </div>
          
          <div className="lg:col-span-5 grid gap-4">
             <StatCard icon={<Calendar />} label="Thành lập" value="+8 Năm" />
             <StatCard icon={<Users />} label="Nhân sự" value="100+ Chuyên gia" />
             <StatCard icon={<Building2 />} label="Đối tác" value="100+ Doanh nghiệp" className="ring-4 ring-orange-500/10 border-orange-200" />
          </div>
        </div>
      </section>

      {/* 2. Video section */}
      <section className="py-20 bg-white">
         <div className="container mx-auto px-6">
            <VideoCaseStudy title="MeU Case Study" category="Y Khoa Vạn Hạnh" className="max-w-5xl mx-auto" />
         </div>
      </section>

      {/* 3. Info 2 Section (White) */}
      <InfoSection 
        className="bg-slate-50"
        title={<span>Nền tảng hợp nhất <br /> dẫn đầu xu hướng <span className="text-blue-600">chuyển đổi số 4.0</span></span>}
        subtitle="MeU Solutions mang đến những giải pháp công nghệ hiện đại, giúp doanh nghiệp bứt phá trong kỷ nguyên số."
      />

      {/* 4. Info 1 Section (Dark) */}
      <InfoSection 
        isDark
        reverse
        title="Đơn vị hàng đầu trong việc kiểm thử & phát triển"
        subtitle="Chúng tôi tự hào là đối tác tin cậy của hơn 100+ doanh nghiệp trong và ngoài nước."
      />

      {/* 5. Partner Grid */}
      <PartnerSection />

      {/* 6. Contact Form */}
      <ContactSection />

      {/* 7. Footer */}
      <MeUFooter />
    </div>
  );
}
