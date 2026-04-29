"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, Zap } from "lucide-react";
import Link from "next/link";
import { courseTracks, learningCombos } from "@/configs/courses-data";

const trackById = Object.fromEntries(courseTracks.map((t) => [t.id, t]));

export const LearningPathSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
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
            <Layers size={13} className="text-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Lộ trình học
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Combo{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Học Hiệu Quả
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Kết hợp nhiều track để có lộ trình nghề nghiệp rõ ràng và toàn diện hơn.
          </p>
        </motion.div>

        {/* Combos grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {learningCombos.map((combo, i) => (
            <motion.div
              key={combo.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-white/[0.02] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.04] hover:border-white/12 transition-all duration-500 overflow-hidden"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-br ${combo.color} opacity-[0.03]`}
              />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${combo.color} flex items-center justify-center text-xl flex-shrink-0`}>
                    {combo.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg leading-snug">{combo.name}</h3>
                    <p className="text-white/50 text-sm mt-1">{combo.description}</p>
                  </div>
                </div>

                {/* Track pills with arrows */}
                <div className="flex items-center flex-wrap gap-2 mb-5">
                  {combo.tracks.map((trackId, ti) => {
                    const track = trackById[trackId];
                    if (!track) return null;
                    return (
                      <div key={trackId} className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${track.bgColor} border ${track.borderColor} text-sm font-semibold ${track.textColor}`}
                        >
                          <span>{track.icon}</span>
                          {track.shortName}
                        </span>
                        {ti < combo.tracks.length - 1 && (
                          <ArrowRight size={14} className="text-white/30 flex-shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Duration + CTA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-white/40 text-sm">
                    <Zap size={13} className="text-amber-500/60" />
                    Hoàn thành trong{" "}
                    <span className="text-white/70 font-semibold">{combo.duration}</span>
                  </div>
                  <Link
                    href="#registration"
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold bg-gradient-to-r ${combo.color} bg-clip-text text-transparent group-hover:gap-2.5 transition-all duration-300`}
                  >
                    Tư vấn combo
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Step timeline — học như thế nào */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/[0.02] border border-white/8 rounded-2xl p-8 md:p-10"
        >
          <h3 className="text-white font-bold text-xl mb-8 text-center">
            Quy trình học tập
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Chọn lộ trình",
                desc: "Tư vấn miễn phí, xác định mục tiêu và track phù hợp",
                icon: "🎯",
                color: "text-amber-400",
              },
              {
                step: "02",
                title: "Học với mentor",
                desc: "Live session, video bài giảng và 1-on-1 với mentor chuẩn industry",
                icon: "📚",
                color: "text-blue-400",
              },
              {
                step: "03",
                title: "Làm dự án thực",
                desc: "Project hands-on, code review và deploy lên production thật",
                icon: "💻",
                color: "text-green-400",
              },
              {
                step: "04",
                title: "Tìm việc & Phát triển",
                desc: "CV, mock interview, kết nối doanh nghiệp và offer đầu tiên",
                icon: "🚀",
                color: "text-violet-400",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative flex flex-col items-center text-center group">
                {/* Connector line (except last) */}
                {i < 3 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+28px)] right-0 h-[1px] bg-gradient-to-r from-white/20 to-transparent" />
                )}
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <span className={`text-xs font-bold uppercase tracking-widest ${item.color} mb-1`}>
                  Bước {item.step}
                </span>
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
