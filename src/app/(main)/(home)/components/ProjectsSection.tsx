"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { getAssetPath } from "@/lib/assets";


const featuredProjects = [
  {
    title: "VCCI Với Hệ Thống Quản Lý Hội Viên Thông Minh Từ MeU Solutions",
    href: "https://meu.com.vn/he-thong-quan-ly-hoi-vien-thong-minh/",
    summary:
      "Giải pháp số hóa quản lý hội viên giúp tổ chức vận hành minh bạch, theo dõi dữ liệu tập trung và tăng hiệu quả phục vụ doanh nghiệp.",
    tag: "VCCI",
    preview: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
  },
  {
    title: "Giải pháp hệ thống quản lý kho cho Hòa Chu Imexco",
    href: "https://meu.com.vn/giai-phap-he-thong-quan-ly-kho-cho-hoa-chu-imexco/",
    summary:
      "Xây dựng nền tảng quản lý kho hỗ trợ kiểm soát tồn kho, luồng nhập xuất và giảm sai lệch dữ liệu trong vận hành thực tế.",
    tag: "ERP/WMS",
    preview: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Jollibee – Dự án Hệ thống quản lý đào tạo trực tuyến",
    href: "https://meu.com.vn/he-thong-quan-ly-dao-tao-truc-tuyen/",
    summary:
      "Nền tảng đào tạo trực tuyến giúp doanh nghiệp F&B chuẩn hóa nội dung, đánh giá năng lực và triển khai đào tạo nhanh trên quy mô lớn.",
    tag: "LMS",
    preview: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="du-an-tieu-bieu" className="py-24 bg-background relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] translate-x-1/2 opacity-60" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-6 px-6 py-2 rounded-full bg-primary text-black text-[10px] md:text-xs font-black tracking-[0.3em] uppercase shadow-[0_10px_20px_-5px_rgba(212,175,55,0.4)] w-fit"
            >
              Featured Solutions
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-foreground mb-6 !leading-[1.1] tracking-tight font-montserrat"
            >
              <span className="text-primary italic pr-4">
                Dự án tiêu biểu
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground font-medium leading-relaxed"
            >
              Khám phá các giải pháp công nghệ đã triển khai thực tế, giúp doanh nghiệp tối ưu hóa quy trình và nâng tầm thương hiệu.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href="/features"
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
          {featuredProjects.map((project, i) => (
            <motion.article
              key={project.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-card/40 backdrop-blur-xl transition-all duration-500 hover:border-primary/50 shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={getAssetPath(project.preview)}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                
                {/* Badge */}
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-primary/90 text-black text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                  {project.tag}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold leading-tight text-foreground mb-4 line-clamp-2 min-h-[2.8rem] group-hover:text-primary transition-colors font-montserrat">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2 mb-6">
                  {project.summary}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:text-white transition-colors group/link"
                  >
                    Chi tiết
                    <ArrowUpRight
                      size={16}
                      className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300"
                    />
                  </a>
                </div>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
