"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const MESSAGES = [
  "🌟 Chào mừng bạn đến với Headline - Nền tảng kết nối Doanh nhân & Lãnh đạo.",
  "🚀 Khám phá những bản tin độc quyền và chuyên sâu ngay hôm nay.",
  "📅 Lịch sự kiện Headline Networking 2024 đã được cập nhật.",
  "💡 Cập nhật xu hướng truyền thông và quản trị mới nhất.",
  "🤝 Headline - Đồng hành cùng sự vươn tầm của thương hiệu Việt.",
];

export const TopAnnouncementBanner = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  ]);

  return (
    <div className="w-full bg-[#f5f2e9] border-b border-[#e6e1d3] text-[#6d6b63] py-2.5 text-xs md:text-sm font-bold">
      <div className="container mx-auto px-4 overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {MESSAGES.map((msg, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 text-center tracking-tight">
              {msg}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
