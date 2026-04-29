"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/configs/courses-data";

export const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[50%] bg-gradient-to-br from-amber-500/4 to-transparent rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <Star size={13} className="text-amber-500 fill-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Học viên nói gì
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            1,200+ Học Viên{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Tin Tưởng
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Câu chuyện thành công thực từ những học viên đã, đang theo học.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white/[0.02] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.04] hover:border-white/12 transition-all duration-500 relative flex flex-col"
            >
              {/* Quote icon */}
              <Quote className="absolute top-5 right-5 w-8 h-8 text-white/[0.04] rotate-180" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={13} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-white/70 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarBg} flex items-center justify-center text-sm font-bold text-white flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{t.name}</p>
                  <p className="text-white/40 text-xs truncate">{t.role}</p>
                </div>
                <div className="ml-auto flex-shrink-0">
                  <span className={`text-xs font-bold ${t.trackColor}`}>{t.track}</span>
                </div>
              </div>

              {/* Months to job badge */}
              <div className="absolute -top-3 left-5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#040B16] border border-amber-500/30 text-[10px] font-bold text-amber-400">
                  ✅ Có việc sau {t.monthsToJob} tháng
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
