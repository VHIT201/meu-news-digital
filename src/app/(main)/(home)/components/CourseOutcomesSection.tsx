"use client";

import { motion } from "framer-motion";
import { Briefcase, TrendingUp, DollarSign, ArrowUpRight, Building2, BarChart3 } from "lucide-react";
import { jobOutcomes } from "@/configs/courses-data";

// ─── Deterministic starfield (computed once at module load, no Math.random) ───
function lcg(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

function makeBoxShadow(count: number, seed: number) {
  const rng = lcg(seed);
  const arr: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(rng() * 2000);
    const y = Math.floor(rng() * 2000);
    arr.push(`${x}px ${y}px #fff`);
  }
  return arr.join(",");
}

const STARS_SM = makeBoxShadow(700, 0xdeadbeef);
const STARS_MD = makeBoxShadow(300, 0xcafebabe);
const STARS_LG = makeBoxShadow(80,  0x13571357);

function StarsBg() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <style>{`
        @keyframes stars-drift {
          from { transform: translateY(0); }
          to   { transform: translateY(-2000px); }
        }
        .st-sm { animation: stars-drift 220s linear infinite; will-change: transform; }
        .st-md { animation: stars-drift 160s linear infinite; will-change: transform; }
        .st-lg { animation: stars-drift 100s linear infinite; will-change: transform; }
      `}</style>
      {/* small */}
      <i className="st-sm" style={{ position:"absolute", top:0,    left:0, display:"block", width:2, height:2, borderRadius:"50%", opacity:0.6, boxShadow: STARS_SM }} />
      <i className="st-sm" style={{ position:"absolute", top:2000, left:0, display:"block", width:2, height:2, borderRadius:"50%", opacity:0.6, boxShadow: STARS_SM }} />
      {/* medium */}
      <i className="st-md" style={{ position:"absolute", top:0,    left:0, display:"block", width:3, height:3, borderRadius:"50%", opacity:0.55, boxShadow: STARS_MD }} />
      <i className="st-md" style={{ position:"absolute", top:2000, left:0, display:"block", width:3, height:3, borderRadius:"50%", opacity:0.55, boxShadow: STARS_MD }} />
      {/* large */}
      <i className="st-lg" style={{ position:"absolute", top:0,    left:0, display:"block", width:5, height:5, borderRadius:"50%", opacity:0.5, boxShadow: STARS_LG }} />
      <i className="st-lg" style={{ position:"absolute", top:2000, left:0, display:"block", width:5, height:5, borderRadius:"50%", opacity:0.5, boxShadow: STARS_LG }} />
    </div>
  );
}
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogClose,
  MorphingDialogDescription,
  MorphingDialogContainer,
} from "../../../../../components/motion-primitives/morphing-dialog";

const demandConfig: Record<string, { dotColor: string; label: string; desc: string; level: number }> = {
  "Rất cao": {
    dotColor: "#4ade80",
    label: "Nhu cầu rất cao",
    desc: "Thị trường đang thiếu hụt nghiêm trọng nhân sự chất lượng. Cơ hội việc làm dồi dào từ startup đến tập đoàn lớn.",
    level: 3,
  },
  "Cao": {
    dotColor: "#fbbf24",
    label: "Nhu cầu cao",
    desc: "Nhiều công ty đang tuyển dụng. Nếu có kỹ năng tốt, bạn sẽ dễ dàng tìm được vị trí phù hợp.",
    level: 2,
  },
  "Trung bình": {
    dotColor: "#38bdf8",
    label: "Nhu cầu ổn định",
    desc: "Thị trường ổn định với nhu cầu tuyển dụng đều đặn. Cần có portfolio tốt để nổi bật.",
    level: 1,
  },
};

const trackColors: Record<string, [string, string]> = {
  Frontend: ["#60A5FA", "#22D3EE"],
  Backend:  ["#4ADE80", "#10B981"],
  "UI/UX":  ["#F472B6", "#FB7185"],
  BA:       ["#FBBF24", "#F59E0B"],
  Tester:   ["#34D399", "#14B8A6"],
  DevOps:   ["#A78BFA", "#818CF8"],
  AI:       ["#FB923C", "#F87171"],
};

export const CourseOutcomesSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      {/* CSS starfield — zero WebGL, compositor-thread only */}
      <StarsBg />
      {/* Edge fades for readability */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#040B16]/70 via-transparent to-[#040B16]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040B16]/50 via-transparent to-[#040B16]/50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/[0.08] mb-6">
            <Briefcase size={12} className="text-amber-500" />
            <span className="text-xs font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Cơ hội việc làm
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Học xong{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              làm được gì?
            </span>
          </h2>
          <p className="text-white/40 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Click vào từng lộ trình để xem chi tiết vị trí, mức lương và cơ hội thực tế.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {jobOutcomes.map((outcome, i) => {
            const demand = demandConfig[outcome.demand] ?? demandConfig["Cao"];
            const colors = trackColors[outcome.track] ?? ["#60A5FA", "#22D3EE"];

            return (
              <motion.div
                key={outcome.track}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <MorphingDialog transition={{ type: "spring", bounce: 0.05, duration: 0.3 }}>
                  <MorphingDialogTrigger className="w-full text-left">
                    {/* ── Card ── */}
                    <div
                      className="group relative rounded-2xl border border-white/[0.07] bg-[#0a111e] hover:bg-[#0c1523] transition-colors duration-300 cursor-pointer overflow-hidden"
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 48px -16px ${colors[0]}30, 0 0 0 1px ${colors[0]}18`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                      }}
                    >
                      {/* Colored top accent */}
                      <div
                        className="h-[3px] w-full"
                        style={{ background: `linear-gradient(90deg, ${colors[0]}, ${colors[1]})` }}
                      />

                      <div className="p-5 flex flex-col gap-5">
                        {/* Row 1: Track name + arrow */}
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-1.5" style={{ color: `${colors[0]}99` }}>
                              Lộ trình
                            </p>
                            <h3 className="text-xl font-bold text-white tracking-tight leading-none">
                              {outcome.track}
                            </h3>
                          </div>
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 flex-shrink-0 mt-0.5"
                            style={{ background: `${colors[0]}15`, border: `1px solid ${colors[0]}28`, color: colors[0] }}
                          >
                            <ArrowUpRight size={14} />
                          </div>
                        </div>

                        {/* Row 2: Salary — focal point */}
                        <div>
                          <p className="text-[11px] text-white/30 mb-1 uppercase tracking-[0.12em]">
                            Mức lương / tháng
                          </p>
                          <p className="text-2xl font-bold tabular-nums tracking-tight" style={{ color: colors[0] }}>
                            {outcome.salaryRange}
                          </p>
                        </div>

                        {/* Divider */}
                        <div className="h-px w-full" style={{ backgroundColor: `${colors[0]}12` }} />

                        {/* Row 3: Positions + demand */}
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-white/30 mb-1">{outcome.positions.length} vị trí</p>
                            <p className="text-xs text-white/50 truncate max-w-[140px]">
                              {outcome.positions[0]}
                            </p>
                          </div>
                          {/* Demand bars */}
                          <div className="flex flex-col items-end gap-1">
                            <div className="flex items-center gap-[3px]">
                              {[1, 2, 3].map((lvl) => (
                                <div
                                  key={lvl}
                                  className="w-5 h-1 rounded-full"
                                  style={{ backgroundColor: lvl <= demand.level ? colors[0] : `${colors[0]}18` }}
                                />
                              ))}
                            </div>
                            <p className="text-[10px]" style={{ color: `${colors[0]}80` }}>
                              {demand.label}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </MorphingDialogTrigger>

                  {/* ── Dialog ── */}
                  <MorphingDialogContainer>
                    <MorphingDialogContent
                      style={{ borderRadius: "20px" }}
                      className="pointer-events-auto relative flex h-auto w-full flex-col overflow-hidden border border-white/[0.08] bg-[#07101c] sm:w-[480px]"
                    >
                      {/* Dialog header */}
                      <div
                        className="relative p-7 pb-6"
                        style={{
                          background: `linear-gradient(135deg, ${colors[0]}0d, ${colors[1]}08)`,
                          borderBottom: `1px solid ${colors[0]}15`,
                        }}
                      >
                        <div
                          className="absolute top-0 left-0 right-0 h-[3px]"
                          style={{ background: `linear-gradient(90deg, ${colors[0]}, ${colors[1]})` }}
                        />
                        <div className="flex items-center gap-4">
                          {/* Monogram */}
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 select-none"
                            style={{
                              background: `linear-gradient(135deg, ${colors[0]}20, ${colors[1]}28)`,
                              border: `1px solid ${colors[0]}25`,
                              color: colors[0],
                            }}
                          >
                            <BarChart3 size={20} strokeWidth={1.5} />
                          </div>
                          <div>
                            <MorphingDialogTitle className="text-2xl font-bold text-white tracking-tight">
                              {outcome.track}
                            </MorphingDialogTitle>
                            <MorphingDialogSubtitle className="text-white/35 text-sm mt-0.5">
                              Lộ trình sự nghiệp
                            </MorphingDialogSubtitle>
                          </div>
                        </div>
                      </div>

                      {/* Dialog body */}
                      <MorphingDialogDescription
                        disableLayoutAnimation
                        variants={{
                          initial: { opacity: 0, y: 12 },
                          animate: { opacity: 1, y: 0 },
                          exit: { opacity: 0, y: 12 },
                        }}
                        className="p-6 space-y-4 overflow-y-auto max-h-[60vh]"
                      >
                        {/* Demand */}
                        <div
                          className="flex items-start gap-3 p-4 rounded-xl"
                          style={{
                            background: `${colors[0]}09`,
                            border: `1px solid ${colors[0]}1a`,
                          }}
                        >
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ background: `${colors[0]}18`, color: colors[0] }}
                          >
                            <TrendingUp size={15} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-white mb-1">{demand.label}</p>
                            <p className="text-xs text-white/45 leading-relaxed">{demand.desc}</p>
                          </div>
                        </div>

                        {/* Positions */}
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <Building2 size={13} className="text-white/30" />
                            <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                              Vị trí làm việc
                            </span>
                          </div>
                          <div className="space-y-2">
                            {outcome.positions.map((pos, idx) => (
                              <div
                                key={pos}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.025] border border-white/[0.05]"
                              >
                                <span
                                  className="text-xs font-mono font-bold w-5 text-right flex-shrink-0"
                                  style={{ color: `${colors[0]}90` }}
                                >
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <div
                                  className="w-px h-3 flex-shrink-0"
                                  style={{ backgroundColor: `${colors[0]}30` }}
                                />
                                <span className="text-sm text-white/75">{pos}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Salary */}
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <DollarSign size={13} className="text-white/30" />
                            <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">
                              Mức lương
                            </span>
                          </div>
                          <div
                            className="p-5 rounded-xl"
                            style={{
                              background: `linear-gradient(135deg, ${colors[0]}10, ${colors[1]}08)`,
                              border: `1px solid ${colors[0]}22`,
                            }}
                          >
                            <div className="flex items-baseline gap-2 mb-1">
                              <span
                                className="text-3xl font-bold tracking-tight"
                                style={{ color: colors[0] }}
                              >
                                {outcome.salaryRange}
                              </span>
                              <span className="text-white/35 text-sm">/tháng</span>
                            </div>
                            <p className="text-xs text-white/25 mt-2">
                              Fresher – Junior · TP.HCM / Hà Nội · 2025
                            </p>
                          </div>
                        </div>

                        {/* Tips */}
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/[0.06] border border-amber-500/15">
                          <div className="w-6 h-6 rounded-md bg-amber-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <TrendingUp size={13} className="text-amber-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-amber-400 mb-1">Lời khuyên</p>
                            <p className="text-xs text-white/45 leading-relaxed">
                              Xây dựng portfolio mạnh và tham gia dự án thực tế trong khóa học để tăng cơ hội tuyển dụng lên 3–4 lần.
                            </p>
                          </div>
                        </div>
                      </MorphingDialogDescription>

                      <MorphingDialogClose className="text-white/35 hover:text-white/75" />
                    </MorphingDialogContent>
                  </MorphingDialogContainer>
                </MorphingDialog>
              </motion.div>
            );
          })}
        </div>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-white/20 text-xs mt-10 tracking-wide"
        >
          Click vào thẻ để xem chi tiết · Dữ liệu cập nhật 2025
        </motion.p>
      </div>
    </section>
  );
};