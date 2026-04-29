"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Trophy, ArrowRight } from "lucide-react";
import { levelOutcomes } from "../data";

const colorMap = {
  amber: {
    accent: "from-amber-400 to-yellow-600",
    border: "border-amber-500/30",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    badge: "bg-amber-500/15 text-amber-400",
  },
  violet: {
    accent: "from-violet-400 to-purple-600",
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    text: "text-violet-400",
    badge: "bg-violet-500/15 text-violet-400",
  },
};

export function OutcomesSection() {
  return (
    <section className="py-20 md:py-28 bg-[#0a111e] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/3 via-transparent to-violet-500/3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <Trophy size={14} className="text-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Kết quả đầu ra
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Bạn đạt được gì sau mỗi khóa?
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Đầu ra mỗi khóa được đo lường rõ ràng — kỹ năng cụ thể, level cụ
            thể, vị trí có thể apply cụ thể.
          </p>
        </motion.div>

        {/* Arrow connector */}
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-6 items-stretch">
          {levelOutcomes.map((outcome, i) => {
            const color = colorMap[outcome.color as keyof typeof colorMap];
            return (
              <>
                <motion.div
                  key={outcome.afterCourse}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative"
                >
                  <div
                    className={`relative h-full bg-white/[0.02] border ${color.border} rounded-[2rem] p-8 md:p-10 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden`}
                  >
                    <div
                      className={`absolute -top-20 -right-20 w-56 h-56 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ${color.bg}`}
                    />

                    {/* Header */}
                    <div className="flex items-center gap-3 mb-6">
                      <span
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold ${color.badge} border ${color.border}`}
                      >
                        {outcome.afterCourse}
                      </span>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${color.accent} text-neutral-950 text-sm font-bold mb-7`}
                    >
                      <Trophy size={14} />
                      {outcome.level}
                    </div>

                    {/* Skills */}
                    <div className="mb-7">
                      <p className="text-xs text-white/40 uppercase tracking-widest mb-4 font-semibold">
                        Kỹ năng đạt được
                      </p>
                      <ul className="space-y-3">
                        {outcome.skills.map((skill) => (
                          <li key={skill} className="flex items-start gap-2.5">
                            <CheckCircle2
                              size={15}
                              className={`${color.text} mt-0.5 flex-shrink-0`}
                            />
                            <span className="text-sm text-white/65 leading-relaxed">
                              {skill}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Positions */}
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-widest mb-3 font-semibold">
                        Vị trí có thể apply
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {outcome.positions.map((pos) => (
                          <span
                            key={pos}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium ${color.bg} ${color.text} border ${color.border}`}
                          >
                            {pos}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Arrow between cards */}
                {i === 0 && (
                  <div className="hidden md:flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-[2px] h-16 bg-gradient-to-b from-amber-500/30 to-violet-500/30" />
                      <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center">
                        <ArrowRight size={16} className="text-white/30 rotate-90" />
                      </div>
                      <div className="w-[2px] h-16 bg-gradient-to-b from-violet-500/30 to-transparent" />
                    </div>
                  </div>
                )}
              </>
            );
          })}
        </div>
      </div>
    </section>
  );
}
