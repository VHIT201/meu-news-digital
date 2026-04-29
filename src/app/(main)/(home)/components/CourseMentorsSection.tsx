"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { mentors } from "@/configs/courses-data";

export const CourseMentorsSection = () => {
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
            <Users size={13} className="text-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Mentor
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Học từ{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Chuyên Gia Thực Chiến
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Đội ngũ mentor đang làm việc tại các công ty hàng đầu —
            mang kiến thức thực tế vào từng buổi học.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {mentors.map((mentor, i) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`group bg-white/[0.02] border ${mentor.trackBorder} rounded-2xl p-6 hover:bg-white/[0.04] transition-all duration-500 text-center relative overflow-hidden`}
            >
              {/* Glow */}
              <div
                className={`absolute -top-12 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ${mentor.trackBg}`}
              />

              <div className="relative z-10">
                {/* Avatar */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mentor.avatarGradient} flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 group-hover:scale-105 transition-transform duration-300 shadow-lg`}
                >
                  {mentor.avatar}
                </div>

                {/* Name */}
                <h3 className="text-white font-bold text-sm mb-1">{mentor.name}</h3>
                <p className="text-white/50 text-xs mb-1">{mentor.role}</p>
                <p className={`text-xs font-semibold ${mentor.trackColor} mb-3`}>
                  @ {mentor.company}
                </p>

                {/* Track badge */}
                <span
                  className={`inline-block px-2.5 py-1 rounded-full ${mentor.trackBg} border ${mentor.trackBorder} text-[10px] font-bold ${mentor.trackColor} uppercase tracking-wider mb-4`}
                >
                  {mentor.track}
                </span>

                {/* Experience */}
                <p className="text-white/30 text-xs mb-3">{mentor.experience} kinh nghiệm</p>

                {/* Specialties */}
                <div className="flex flex-wrap justify-center gap-1">
                  {mentor.specialties.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-white/50"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
