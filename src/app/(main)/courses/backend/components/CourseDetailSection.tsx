"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  CheckCircle2,
  Clock,
  CalendarDays,
  BookOpen,
} from "lucide-react";
import { stackMeta } from "../data";

interface CourseDetailSectionProps {
  defaultStack?: "nodejs" | "dotnet";
}

export function CourseDetailSection({
  defaultStack = "nodejs",
}: CourseDetailSectionProps) {
  const [activeStack, setActiveStack] = useState<"nodejs" | "dotnet">(defaultStack);
  const [activeCourse, setActiveCourse] = useState<1 | 2>(1);
  const [openPhases, setOpenPhases] = useState<Record<number, boolean>>({ 0: true });

  const stack = stackMeta[activeStack];
  const course = activeCourse === 1 ? stack.course1 : stack.course2;

  const togglePhase = (idx: number) =>
    setOpenPhases((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <section
      id="course-detail"
      className="py-20 md:py-28 bg-[#0a111e] relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <BookOpen size={14} className="text-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Nội dung chi tiết
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Chương trình học đầy đủ
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Mỗi module được thiết kế kỹ lưỡng — từ lý thuyết đến thực hành lab
            thực tế.
          </p>
        </motion.div>

        {/* Stack Tabs */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex gap-1 p-1 rounded-2xl bg-white/[0.03] border border-white/8">
            {(["nodejs", "dotnet"] as const).map((id) => {
              const s = stackMeta[id];
              const isActive = activeStack === id;
              return (
                <button
                  key={id}
                  onClick={() => {
                    setActiveStack(id);
                    setOpenPhases({ 0: true });
                  }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r ${s.accentClass} text-white shadow-lg`
                      : "text-white/50 hover:text-white/80 hover:bg-white/5"
                  }`}
                >
                  <s.icon size={16} />
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Course Level Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex gap-1 p-1 rounded-xl bg-white/[0.02] border border-white/6">
            {([1, 2] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  setActiveCourse(lvl);
                  setOpenPhases({ 0: true });
                }}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCourse === lvl
                    ? "bg-white/10 text-white border border-white/10"
                    : "text-white/40 hover:text-white/60"
                }`}
              >
                Khóa {lvl} — {lvl === 1 ? "Cơ bản" : "Nâng cao"}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeStack}-${activeCourse}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Course Meta */}
            <div
              className={`grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 p-5 rounded-2xl bg-white/[0.02] border ${stack.borderClass}`}
            >
              {[
                { icon: Clock, label: "Thời lượng", val: course.duration },
                { icon: CalendarDays, label: "Lịch học", val: course.schedule },
                {
                  icon: BookOpen,
                  label: "Số module",
                  val: `${course.phases.reduce((a, p) => a + p.modules.length, 0)} module`,
                },
                {
                  icon: CheckCircle2,
                  label: "Đầu ra",
                  val: activeCourse === 1 ? "Intern – Fresher" : "Junior+ – Middle",
                },
              ].map((m) => (
                <div key={m.label} className="flex items-start gap-3">
                  <m.icon size={16} className={`${stack.textClass} mt-0.5 flex-shrink-0`} />
                  <div>
                    <div className="text-xs text-white/40 mb-0.5">{m.label}</div>
                    <div className="text-sm font-medium text-white/80">{m.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* LEFT: Phase Accordion */}
              <div className="lg:col-span-2 space-y-3">
                {course.phases.map((phase, phaseIdx) => {
                  const isOpen = !!openPhases[phaseIdx];
                  return (
                    <div
                      key={phaseIdx}
                      className={`border ${stack.borderClass} rounded-2xl overflow-hidden transition-colors duration-300 ${isOpen ? "bg-white/[0.03]" : "bg-white/[0.01] hover:bg-white/[0.02]"}`}
                    >
                      <button
                        className="w-full flex items-center gap-4 p-5 text-left"
                        onClick={() => togglePhase(phaseIdx)}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl ${stack.bgClass} border ${stack.borderClass} flex items-center justify-center flex-shrink-0`}
                        >
                          <phase.icon size={18} className={stack.textClass} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-white/40 mb-0.5">
                            Giai đoạn {phaseIdx + 1}
                          </div>
                          <h4 className="text-sm font-semibold text-white truncate">
                            {phase.title.replace(/^Giai đoạn \d+[: ]+/, "")}
                          </h4>
                        </div>
                        <ChevronDown
                          size={18}
                          className={`text-white/40 transition-transform duration-300 flex-shrink-0 ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 space-y-4">
                              {phase.modules.map((mod) => (
                                <div
                                  key={mod.number}
                                  className="rounded-xl bg-white/[0.02] border border-white/5 p-4"
                                >
                                  <div className="flex items-center gap-3 mb-3">
                                    <span
                                      className={`w-6 h-6 rounded-lg ${stack.bgClass} ${stack.textClass} text-xs font-bold flex items-center justify-center flex-shrink-0`}
                                    >
                                      {mod.number}
                                    </span>
                                    <h5 className="text-sm font-semibold text-white/90">
                                      {mod.title}
                                    </h5>
                                  </div>
                                  <ul className="space-y-1.5">
                                    {mod.topics.map((topic) => (
                                      <li
                                        key={topic}
                                        className="flex items-start gap-2"
                                      >
                                        <span className={`text-xs ${stack.textClass} mt-0.5`}>
                                          •
                                        </span>
                                        <span className="text-xs text-white/55 leading-relaxed">
                                          {topic}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* RIGHT: Goals + Outcomes */}
              <div className="space-y-5">
                {/* Goals */}
                <div
                  className={`rounded-2xl bg-white/[0.02] border ${stack.borderClass} p-6`}
                >
                  <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">
                    Mục tiêu khóa học
                  </h4>
                  <ul className="space-y-3">
                    {course.goals.map((g, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={15}
                          className={`${stack.textClass} mt-0.5 flex-shrink-0`}
                        />
                        <span className="text-xs text-white/65 leading-relaxed">
                          {g}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcomes */}
                <div
                  className={`rounded-2xl bg-gradient-to-br ${stack.bgClass} border ${stack.borderClass} p-6`}
                >
                  <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">
                    Kết quả đầu ra
                  </h4>
                  <ul className="space-y-2.5">
                    {course.outcomes.map((o, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className={`text-base ${stack.textClass} leading-none mt-0.5`}>
                          ✓
                        </span>
                        <span className="text-xs text-white/70 leading-relaxed">
                          {o}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Capstone (Course 2 only) */}
                {"capstoneRequirements" in course && (
                  <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-6">
                    <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">
                      Capstone yêu cầu
                    </h4>
                    <ul className="space-y-2">
                      {(course as typeof stack.course2).capstoneRequirements.map(
                        (req, i) => (
                          <li key={i} className="flex items-center gap-2.5">
                            <span
                              className={`w-5 h-5 rounded-md ${stack.bgClass} ${stack.textClass} text-xs font-bold flex items-center justify-center flex-shrink-0`}
                            >
                              {i + 1}
                            </span>
                            <span className="text-xs text-white/60">{req}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
