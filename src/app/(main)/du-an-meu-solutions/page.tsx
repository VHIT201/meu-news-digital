import React from "react";
import Image from "next/image";
import { Headline, Subtext, MeUButton } from "@/components/meu";
import { CheckCircle2, Send, MapPin, Phone, Mail } from "lucide-react";
import { getAssetPath } from "@/lib/assets";
import { generateSEOMetadata } from "@/lib/metadata";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return generateSEOMetadata({
    title: "Giải pháp Zalo Mini App | MeU Solutions",
    description: "Nền tảng hợp nhất xu hướng chuyển đổi số 4.0 với Zalo Mini App. Ứng dụng của bạn, ngay trong Zalo.",
    image: getAssetPath("/images/zalo-mini/zalo-seo.png"),
    url: "/du-an-meu-solutions",
    type: "website",
    keywords: ["Zalo Mini App", "MeU Solutions", "chuyển đổi số", "Mini App"],
  });
}

export default function DuAnMeUSolutionsPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white selection:bg-blue-500/30 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto relative z-10 max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium text-sm mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Giải pháp Zalo Mini App
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Nền tảng hợp nhất <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500">xu hướng chuyển đổi số 4.0</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            Mini Zalo App – &quot;Ứng dụng của bạn, ngay trong Zalo&quot;. <br />
            Không tải, không chờ đợi, chỉ cần mở Zalo là dùng được.
          </p>

          {/* Featured Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            {[
              { title: "Y khoa Vạn Hạnh", img: getAssetPath("/images/zalo-mini/container15.png") },
              { title: "Mini Zalo App Noni4X", img: getAssetPath("/images/zalo-mini/container18.png") },
              { title: "Cho phòng khám, Bệnh viện", img: getAssetPath("/images/zalo-mini/container23.png") },
            ].map((card, i) => (
              <div key={i} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer border border-white/10 shadow-2xl">
                <Image 
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-6 text-left">
                  <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {card.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS MARQUEE SECTION */}
      <section className="py-12 border-y border-white/5 bg-white/5 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl mb-8 text-center text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Một số đơn vị hợp tác uy tín
        </div>
        <div className="flex overflow-hidden">
          <div className="flex animate-[pulse_10s_ease-in-out_infinite] gap-12 items-center opacity-70 whitespace-nowrap min-w-full justify-around px-8">
            <Image src={getAssetPath("/images/zalo-mini/khoa-h-c-v-c-ng-ngh0.png")} alt="Partner 1" width={120} height={40} className="object-contain" />
            <Image src={getAssetPath("/images/zalo-mini/sovereign-solutions0.png")} alt="Partner 2" width={120} height={40} className="object-contain" />
            <Image src={getAssetPath("/images/zalo-mini/thang-long-real-group0.png")} alt="Partner 3" width={120} height={40} className="object-contain" />
            <Image src={getAssetPath("/images/zalo-mini/be-n-n-t-ng-a-d-ch-v0.png")} alt="Partner 4" width={120} height={40} className="object-contain" />
            <Image src={getAssetPath("/images/zalo-mini/pragma0.png")} alt="Partner 5" width={120} height={40} className="object-contain" />
            <Image src={getAssetPath("/images/zalo-mini/sapatco0.png")} alt="Partner 6" width={120} height={40} className="object-contain" />
            <Image src={getAssetPath("/images/zalo-mini/mlc-medochemie0.png")} alt="Partner 7" width={120} height={40} className="object-contain" />
          </div>
        </div>
      </section>

      {/* 2. FEATURES GRID (ZIG-ZAG) */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          {[
            {
              title: "Đặt lịch khám và quản lý lịch hẹn thông minh",
              desc: "Thông báo lịch hẹn cho người dùng một cách tự động và tối ưu, giúp phòng khám giảm thiểu tỷ lệ hủy lịch và tăng doanh thu.",
              img: getAssetPath("/images/zalo-mini/container28.png"),
              reverse: false
            },
            {
              title: "Sổ khám bệnh điện tử",
              desc: "Lưu trữ toàn bộ lịch sử khám chữa bệnh của bạn ngay trong Zalo. Không cần mang theo giấy tờ, chỉ cần mở Mini Zalo App là xem được ngay: lịch sử khám, kết quả xét nghiệm, đơn thuốc, chẩn đoán và chỉ số sức khỏe. Dễ dàng tra cứu mọi lúc, mọi nơi.",
              img: getAssetPath("/images/zalo-mini/container31.png"),
              reverse: true
            },
            {
              title: "E-commerce bán hàng",
              desc: "Mua sản phẩm nhanh chóng, tiện lợi chỉ với vài cú chạm. Thanh toán an toàn qua ZaloPay, nhận hàng tận nơi hoặc lấy tại cửa hàng – tất cả đều nằm gọn trong Mini Zalo App.",
              img: getAssetPath("/images/zalo-mini/container34.png"),
              reverse: false
            },
            {
              title: "Chức năng Affiliate",
              desc: "Trở thành cộng tác viên chỉ trong 30 giây. Chia sẻ link sản phẩm cá nhân ngay trong Zalo, giới thiệu cho bạn bè và nhận hoa hồng hấp dẫn mỗi khi có đơn hàng thành công – hoàn toàn tự động và minh bạch.",
              img: getAssetPath("/images/zalo-mini/container37.png"),
              reverse: true
            }
          ].map((feat, i) => (
            <div key={i} className={`flex flex-col ${feat.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 mb-32 last:mb-0`}>
              <div className="lg:w-1/2 w-full space-y-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 mb-2">
                  <span className="font-bold text-xl">0{i + 1}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                  {feat.title}
                </h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 p-4 md:p-8 hover:-translate-y-2 transition-transform duration-500 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent pointer-events-none" />
                  <Image 
                    src={feat.img}
                    alt={feat.title}
                    width={800}
                    height={600}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE US & STATS */}
      <section className="py-24 relative border-t border-white/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Đơn vị hàng đầu trong việc <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">kiểm thử và phát triển</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-400 break-words">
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
                    <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <MeUButton showArrow className="bg-white text-black hover:bg-gray-200">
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
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center hover:bg-white/10 transition-colors">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.val}</div>
                  <div className="text-gray-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACT SECTION */}
      <section className="py-24 relative bg-black">
        <div className="container mx-auto px-4 max-w-6xl text-center mb-16">
          <Headline className="mb-4">Sẵn sàng đồng hành cùng sự phát triển của bạn</Headline>
          <Subtext className="max-w-2xl mx-auto">
            Vui lòng để lại thông tin hoặc liên hệ trực tiếp với chúng tôi qua các kênh dưới đây để được tư vấn giải pháp tốt nhất.
          </Subtext>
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
                <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{info.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{info.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <form className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl space-y-6 backdrop-blur-sm">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Họ và tên</label>
                    <input 
                      type="text" 
                      placeholder="Nguyễn Văn A"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Số điện thoại</label>
                    <input 
                      type="text" 
                      placeholder="0901 234 567"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Email</label>
                  <input 
                    type="email" 
                    placeholder="name@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Câu hỏi hoặc yêu cầu</label>
                  <textarea 
                    rows={4}
                    placeholder="Tôi muốn tìm hiểu thêm về Zalo Mini App..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none outline-none"
                  ></textarea>
                </div>

                <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors outline-none">
                  Gửi yêu cầu
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

