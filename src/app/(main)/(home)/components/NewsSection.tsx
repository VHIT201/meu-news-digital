"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, User, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/assets";


const news = [
  {
    id: 1,
    title:
      "MeU Solutions vinh dự đồng hành cùng VCCI trong hành trình chuyển đổi số",
    category: "Sự kiện",
    date: "14 Tháng 4, 2026",
    author: "Admin",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
    excerpt:
      "Sự kiện ký kết hợp tác chiến lược giữa MeU Solutions và VCCI đánh dấu bước ngoặt quan trọng trong việc hỗ trợ doanh nghiệp Việt...",
  },
  {
    id: 2,
    title: "Giải pháp ERP thế hệ mới dành riêng cho các hiệp hội doanh nghiệp",
    category: "Công nghệ",
    date: "12 Tháng 4, 2026",
    author: "Tech Team",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    excerpt:
      "Hệ thống quản trị nguồn lực (ERP) được tối ưu hóa cho các thao tác đặc thù của hiệp hội, giúp tiết kiệm 50% thời gian vận hành...",
  },
  {
    id: 3,
    title: "Xu hướng AI trong quản trị nhân sự và hội viên năm 2026",
    category: "Xu hướng",
    date: "10 Tháng 4, 2026",
    author: "Expert",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800",
    excerpt:
      "Trí tuệ nhân tạo đang thay đổi cách chúng ta tương tác và giữ chân hội viên. Tìm hiểu cách MeU Solutions tích hợp AI vào giải pháp...",
  },
];

export const NewsSection = () => {
  return (
    <section
      id="tin-tuc"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 -ml-64 opacity-60" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-6 px-6 py-2 rounded-full bg-primary text-black text-[10px] md:text-xs font-black tracking-[0.3em] uppercase shadow-[0_10px_20px_-5px_rgba(212,175,55,0.4)] w-fit"
            >
              Headline News
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-foreground mb-6 !leading-[1] tracking-tight font-montserrat"
            >
              <span className="text-primary italic pr-4">
                Tiêu điểm Headline
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground font-medium leading-relaxed"
            >
              Cập nhật những xu hướng công nghệ mới nhất, các sự kiện quan trọng
              và câu chuyện thành công từ hệ sinh thái MeU Solutions.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href="/news"
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-foreground font-black text-sm hover:bg-primary hover:text-black hover:border-primary transition-all duration-300"
            >
              Xem tất cả{" "}
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group relative flex flex-col bg-card/40 backdrop-blur-xl rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={getAssetPath(item.image)}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />

                {/* Category Badge */}
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-primary/90 text-black text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                  {item.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 mb-4 text-[11px] font-black uppercase tracking-widest text-muted-foreground/60">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-primary" />
                    <span>{item.date}</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-primary/30" />
                  <div className="flex items-center gap-1.5">
                    <User size={14} className="text-primary" />
                    <span>{item.author}</span>
                  </div>
                </div>

                <h3 className="text-xl font-black text-foreground mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  <Link href={`/news/${item.id}`}>{item.title}</Link>
                </h3>

                <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-6 line-clamp-2">
                  {item.excerpt}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5">
                  <Link
                    href={`/news/${item.id}`}
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:text-white transition-colors group/link"
                  >
                    Đọc thêm
                    <ArrowRight
                      size={16}
                      className="group-hover/link:translate-x-2 transition-transform duration-300"
                    />
                  </Link>
                </div>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
