"use client";

import React, { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface BannerItem {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

const DUMMY_DATA: BannerItem[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    title: "HEADLINE INSIGHTS 2024",
    subtitle: "MEDIA & LEADERSHIP",
    description:
      "Khám phá những bản tin độc quyền và góc nhìn chuyên sâu dành riêng cho giới lãnh đạo và quản lý.",
    buttonText: "Xem Bản Tin",
    buttonLink: "/insights",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    title: "KẾT NỐI TOÀN CẦU",
    subtitle: "GLOBAL NETWORKING",
    description:
      "Mở rộng mạng lưới quan hệ chiến lược với các đối tác quốc tế thông qua nền tảng Headline.",
    buttonText: "Khám Phá",
    buttonLink: "/networking",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
    title: "CHUYỂN ĐỔI SỐ TRỰC QUAN",
    subtitle: "DIGITAL INNOVATION",
    description:
      "Cập nhật những xu hướng công nghệ mới nhất đang định hình lại tương lai của ngành truyền thông.",
    buttonText: "Đọc Thêm",
    buttonLink: "/digital",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop",
    title: "HỘI NGHỊ CHIẾN LƯỢC",
    subtitle: "STRATEGIC EVENTS",
    description:
      "Tham gia các sự kiện networking cấp cao và thảo luận cùng các chuyên gia hàng đầu.",
    buttonText: "Xem Sự Kiện",
    buttonLink: "/events",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
    title: "VƯƠN TẦM THƯƠNG HIỆU",
    subtitle: "BRAND GROWTH",
    description:
      "Đồng hành cùng Headline để xây dựng và phát triển vị thế thương hiệu bền vững trên thị trường.",
    buttonText: "Hợp Tác",
    buttonLink: "/partnership",
  },
];

export const HeroSlider = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", containScroll: "trimSnaps" },
    [Autoplay({ delay: 5000, stopOnInteraction: false })],
  );
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi],
  );

  return (
    <section className="relative w-full h-[500px] md:h-screen md:min-h-[600px] overflow-hidden group">
      {/* Carousel */}
      <div className="overflow-hidden h-full w-full" ref={emblaRef}>
        <div className="flex h-full w-full touch-pan-y">
          {DUMMY_DATA.map((item, index) => (
            <div
              key={item.id}
              className="relative flex-[0_0_100%] min-w-full h-full overflow-hidden"
            >
              {/* Background Image with Zoom effect */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${item.image})`,
                }}
              >
                <div className="absolute inset-0 bg-black/40 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full container mx-auto px-8 md:px-16 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {selectedIndex === index && (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="max-w-2xl"
                    >
                      <motion.span
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="inline-block text-primary font-bold tracking-[0.1em] mb-4 text-sm lg:text-base border-l-4 border-primary pl-4"
                      >
                        {item.subtitle}
                      </motion.span>

                      <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-normal font-montserrat"
                        style={{ lineHeight: 1 }}
                      >
                        {item.title}
                      </motion.h1>

                      <motion.p
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-lg text-slate-200 mb-8 max-w-lg leading-relaxed"
                      >
                        {item.description}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                      >
                        <Button
                          size="lg"
                          className="rounded-full px-10 py-7 text-lg font-semibold hover:scale-105 transition-transform"
                        >
                          {item.buttonText}
                        </Button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination - Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
        {DUMMY_DATA.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={cn(
              "h-1.5 transition-all duration-300 rounded-full",
              selectedIndex === index
                ? "w-10 bg-primary"
                : "w-2 bg-white/40 hover:bg-white/60",
            )}
          />
        ))}
      </div>
    </section>
  );
};
