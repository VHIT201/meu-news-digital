import React from "react";
import { 
  Headline, 
  Subtext, 
  MeUButton, 
  StatCard, 
  VideoCaseStudy 
} from "@/components/meu";
import { Calendar, Users, Building2 } from "lucide-react";

export default function DuAnMeUSolutionsPage() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-white">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        {/* Hero Content */}
        <header className="max-w-4xl mx-auto text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
          <Headline className="mb-6 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Mini zalo app
          </Headline>
          <Subtext className="max-w-2xl mx-auto mb-10">
            Chỉ một cú chạm trong Zalo, người dùng đã có thể đặt lịch, thanh toán, 
            tra cứu thông tin và quản lý hồ sơ – như một ứng dụng đầy đủ.
          </Subtext>
          <MeUButton showArrow>Bắt đầu ngay</MeUButton>
        </header>

        {/* Feature Grid */}
        <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 animate-in fade-in slide-in-from-left-8 duration-1000 delay-200">
            <VideoCaseStudy 
              title="MINI ZALO APP CASE STUDY"
              category="Y KHOA VẠN HẠNH"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 animate-in fade-in slide-in-from-right-8 duration-1000 delay-300">
            <StatCard 
              icon={<Calendar className="w-6 h-6" />}
              label="THÀNH LẬP"
              value="+8 Năm"
            />
            <StatCard 
              icon={<Users className="w-6 h-6" />}
              label="NHÂN SỰ"
              value="100+ Chuyên gia"
            />
            <StatCard 
              icon={<Building2 className="w-6 h-6" />}
              label="ĐỐI TÁC"
              value="100+ Doanh nghiệp"
              className="border-blue-100 ring-4 ring-blue-50/50 shadow-blue-100/20"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
