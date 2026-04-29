"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Layers2, Trophy } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Khóa 1 — Cơ bản",
    sublabel: "Nền tảng",
    duration: "3 – 4 tháng",
    modules: "12 module",
    phases: "4 giai đoạn",
    level: "Intern – Fresher",
    color: "amber",
    accentFrom: "from-amber-400",
    accentTo: "to-yellow-600",
    borderColor: "border-amber-500/30",
    bgColor: "bg-amber-500/10",
    textColor: "text-amber-400",
    description:
      "Từ nền tảng lập trình đến API CRUD đầy đủ, login/register, database và deploy cơ bản.",
  },
  {
    step: "02",
    title: "Khóa 2 — Nâng cao",
    sublabel: "Professional",
    duration: "4 – 6 tháng",
    modules: "12 module",
    phases: "4 giai đoạn",
    level: "Junior+ – Middle",
    color: "violet",
    accentFrom: "from-violet-400",
    accentTo: "to-purple-600",
    borderColor: "border-violet-500/30",
    bgColor: "bg-violet-500/10",
    textColor: "text-violet-400",
    description:
      "Kiến trúc nâng cao, bảo mật, cache, queue, testing và deploy production thực chiến.",
  },
];

export function LearningPathSection() {
  return (
    <section className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-amber-500/5 to-violet-500/5 rounded-full blur-[120px]" />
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
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Lộ trình học
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Hành trình 2 khóa học
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base md:text-lg">
            Xây dựng nền tảng vững chắc trước, sau đó nâng lên level chuyên
            nghiệp. Mỗi bước đều có đầu ra rõ ràng.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <ArrowRight size={18} className="text-white/40" />
            </div>
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div
                className={`relative h-full bg-white/[0.02] border ${step.borderColor} rounded-[2rem] p-8 md:p-10 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden`}
              >
                <div
                  className={`absolute -top-20 -right-20 w-56 h-56 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ${step.bgColor}`}
                />

                {/* Step badge */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`text-5xl font-black ${step.textColor} opacity-20 select-none`}
                  >
                    {step.step}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${step.bgColor} ${step.textColor} border ${step.borderColor}`}
                  >
                    {step.sublabel}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-white/50 text-sm mb-7 leading-relaxed">
                  {step.description}
                </p>

                {/* Meta grid */}
                <div className="grid grid-cols-3 gap-3 mb-7">
                  {[
                    { icon: Clock, label: "Thời lượng", val: step.duration },
                    { icon: Layers2, label: "Module", val: step.modules },
                    { icon: Trophy, label: "Level đạt", val: step.level },
                  ].map((meta) => (
                    <div
                      key={meta.label}
                      className={`rounded-xl ${step.bgColor} border ${step.borderColor} p-3 text-center`}
                    >
                      <meta.icon
                        size={16}
                        className={`${step.textColor} mx-auto mb-1.5`}
                      />
                      <div className="text-xs text-white/40 mb-0.5">
                        {meta.label}
                      </div>
                      <div className="text-xs font-semibold text-white/80">
                        {meta.val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Level badge */}
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${step.accentFrom} ${step.accentTo} text-neutral-950 text-xs font-bold`}
                >
                  <Trophy size={13} />
                  Đầu ra: {step.level} Backend
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
