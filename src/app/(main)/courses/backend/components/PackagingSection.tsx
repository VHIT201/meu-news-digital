"use client";

import { motion } from "framer-motion";
import { Sparkles, Check } from "lucide-react";
import { packagingOptions } from "../data";

export function PackagingSection() {
  return (
    <section className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute top-[-5%] right-[-5%] w-[40%] h-[50%] bg-gradient-to-bl from-amber-500/5 to-transparent rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <Sparkles size={14} className="text-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Cách đăng ký
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Chọn gói phù hợp với bạn
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Có thể học từng khóa độc lập hoặc tham gia chương trình có lộ trình
            đầy đủ — tùy vào mục tiêu và lịch trình của bạn.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {packagingOptions.map((option, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div
                className={`relative h-full rounded-[2rem] p-8 md:p-10 overflow-hidden transition-all duration-500 ${
                  option.highlight
                    ? "bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 hover:border-amber-500/50"
                    : "bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10"
                }`}
              >
                {option.highlight && (
                  <div className="absolute -top-20 -right-20 w-60 h-60 bg-amber-500/15 rounded-full blur-[80px] pointer-events-none" />
                )}

                {/* Badge */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs text-white/40 uppercase tracking-widest font-semibold">
                    {option.subtitle}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      option.highlight
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        : "bg-white/5 text-white/50 border border-white/10"
                    }`}
                  >
                    {option.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {option.title}
                </h3>
                <p className="text-sm text-white/55 mb-7 leading-relaxed">
                  {option.description}
                </p>

                {/* Course list */}
                <ul className="space-y-2.5">
                  {option.courses.map((course) => (
                    <li key={course} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          option.highlight
                            ? "bg-amber-500/20 border border-amber-500/30"
                            : "bg-white/5 border border-white/10"
                        }`}
                      >
                        <Check
                          size={11}
                          className={
                            option.highlight ? "text-amber-400" : "text-white/40"
                          }
                        />
                      </div>
                      <span
                        className={`text-sm ${
                          course.startsWith("→")
                            ? "text-white/40 ml-2 italic"
                            : "text-white/70"
                        }`}
                      >
                        {course}
                      </span>
                    </li>
                  ))}
                </ul>

                {option.highlight && (
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
