"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, TrendingUp } from "lucide-react";
import Link from "next/link";
import { courseTracks } from "@/configs/courses-data";

export const CoursesOverviewSection = () => {
  return (
    <section id="courses" className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute top-1/3 left-[-10%] w-[40%] h-[50%] bg-gradient-to-br from-amber-500/4 to-transparent rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-[-10%] w-[40%] h-[40%] bg-gradient-to-tl from-blue-500/4 to-transparent rounded-full blur-[120px]" />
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
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Khóa học
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            7 Lộ Trình{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Chuyên Nghiệp
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Chọn lộ trình phù hợp với mục tiêu nghề nghiệp của bạn.
            Mỗi track được thiết kế bài bản từ cơ bản đến thực chiến.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {courseTracks.map((track, i) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <Link href={track.href}>
                <div
                  className={`relative h-full flex flex-col bg-white/[0.02] border ${track.borderColor} rounded-2xl p-6 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden cursor-pointer`}
                >
                  {/* Glow on hover */}
                  <div
                    className={`absolute -top-16 -right-16 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ${track.bgColor}`}
                    style={{ background: `${track.color}20` }}
                  />

                  {/* Popular badge */}
                  {track.popular && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                        <TrendingUp size={9} />
                        Hot
                      </span>
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl ${track.bgColor} border ${track.borderColor} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {track.icon}
                  </div>

                  {/* Name */}
                  <div className="mb-3">
                    <span className={`text-xs font-bold uppercase tracking-widest ${track.textColor} mb-1 block`}>
                      {track.shortName}
                    </span>
                    <h3 className="text-white font-bold text-base leading-snug group-hover:text-white transition-colors">
                      {track.name}
                    </h3>
                  </div>

                  {/* Tagline */}
                  <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">
                    {track.tagline}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 mb-5 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {track.duration}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>{track.level}</span>
                  </div>

                  {/* Tools */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {track.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${track.bgColor} ${track.textColor} border ${track.borderColor}`}
                      >
                        {tool}
                      </span>
                    ))}
                    {track.tools.length > 3 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] text-white/30 bg-white/5">
                        +{track.tools.length - 3}
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <div
                    className={`flex items-center gap-2 text-sm font-semibold ${track.textColor} group-hover:gap-3 transition-all duration-300`}
                  >
                    Xem lộ trình
                    <ArrowRight size={14} />
                  </div>

                  {/* Bottom border glow */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-left`}
                    style={{ background: `linear-gradient(to right, transparent, ${track.color}80, transparent)` }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 text-sm mb-4">
            Chưa biết chọn track nào? Tư vấn miễn phí với đội ngũ của chúng tôi
          </p>
          <Link
            href="#registration"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition-colors duration-200"
          >
            Đăng ký tư vấn miễn phí
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
