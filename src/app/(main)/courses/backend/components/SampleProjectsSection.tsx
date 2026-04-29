"use client";

import { motion } from "framer-motion";
import Masonry from "@/components/ui/Masonry";
import type { MasonryItem } from "@/components/ui/Masonry";
import { sampleProjects } from "../data";

const projectImages: string[] = [
  "https://picsum.photos/seed/taskmanager/600/500",
  "https://picsum.photos/seed/blogcms/600/580",
  "https://picsum.photos/seed/lmsmini/600/520",
  "https://picsum.photos/seed/ecommerce/600/560",
  "https://picsum.photos/seed/bookingsys/600/540",
  "https://picsum.photos/seed/hrmanager/600/600",
  "https://picsum.photos/seed/filedocs/600/480",
  "https://picsum.photos/seed/attendance/600/510",
];

const projectHeights = [620, 580, 660, 540, 700, 560, 640, 600];

const masonryItems: MasonryItem[] = sampleProjects.map((project, i) => ({
  id: `project-${i}`,
  img: projectImages[i] ?? `https://picsum.photos/seed/project${i}/200/500`,
  url: "#",
  height: projectHeights[i] ?? 600,
  label: project.title,
}));

export function SampleProjectsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-gradient-to-tr from-amber-500/5 to-transparent rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Projects thực tế
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Bạn sẽ xây dựng những gì?
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base md:text-lg">
            Mỗi khóa học đều có project thực hành — không chỉ học lý thuyết mà
            còn có sản phẩm thực tế trong portfolio.
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1100px] sm:h-[900px] lg:h-[680px] mb-12"
        >
          <Masonry
            items={masonryItems}
            animateFrom="bottom"
            scaleOnHover
            blurToFocus
            stagger={0.06}
          />
        </motion.div>

        {/* Project info list */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sampleProjects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: (i % 4) * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-amber-500/15 transition-colors duration-300"
            >
              <span className="text-xl flex-shrink-0 mt-0.5">{project.icon}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-sm font-medium text-white truncate">{project.title}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold flex-shrink-0 ${
                      project.level === "Khóa 1"
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-violet-500/15 text-violet-400"
                    }`}
                  >
                    {project.level}
                  </span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
