"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const CircularGallery = dynamic(() => import("@/components/ui/CircularGallery"), { ssr: false });

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const techItems = [
  { image: `${DI}/nodejs/nodejs-plain-wordmark.svg`,                    text: "Node.js" },
  { image: `${DI}/express/express-original-wordmark.svg`,               text: "Express.js" },
  { image: `${DI}/nestjs/nestjs-original-wordmark.svg`,                 text: "NestJS" },
  { image: `${DI}/typescript/typescript-original.svg`,                  text: "TypeScript" },
  { image: `${DI}/mongodb/mongodb-plain-wordmark.svg`,                  text: "MongoDB" },
  { image: `${DI}/postgresql/postgresql-plain-wordmark.svg`,            text: "PostgreSQL" },
  { image: `${DI}/redis/redis-plain-wordmark.svg`,                      text: "Redis" },
  { image: `${DI}/docker/docker-plain-wordmark.svg`,                    text: "Docker" },
  { image: `${DI}/csharp/csharp-original.svg`,                         text: "C# / .NET" },
  { image: `${DI}/dotnetcore/dotnetcore-original.svg`,                  text: "ASP.NET Core" },
  { image: `${DI}/entityframework/entityframework-original-wordmark.svg`, text: "Entity Framework" },
  { image: `${DI}/swagger/swagger-original-wordmark.svg`,               text: "OpenAPI / Swagger" },
  { image: `${DI}/microsoftsqlserver/microsoftsqlserver-plain-wordmark.svg`, text: "SQL Server" },
  { image: `${DI}/jest/jest-plain.svg`,                                 text: "Testing / Jest" },
  { image: `${DI}/sequelize/sequelize-original-wordmark.svg`,           text: "TypeORM / Sequelize" },
];

export function TechStackGallerySection() {
  return (
    <section className="py-20 md:py-28 bg-[#0a111e] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute top-[20%] left-[10%] w-[35%] h-[60%] bg-gradient-to-br from-green-500/4 to-transparent rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[35%] h-[60%] bg-gradient-to-bl from-violet-500/4 to-transparent rounded-full blur-[120px]" />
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
              Công nghệ
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Tech Stack bạn sẽ làm chủ
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base md:text-lg">
            Từ ngôn ngữ, framework đến database và DevOps — chương trình bao
            phủ toàn bộ hệ sinh thái backend hiện đại.
          </p>
        </motion.div>
      </div>

      {/* Full-width CircularGallery */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="h-[520px] md:h-[600px] w-full"
      >
        <CircularGallery
          items={techItems}
          bend={3}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollSpeed={2}
        />
      </motion.div>

      {/* Badge row hint */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center text-white/30 text-sm"
        >
          Kéo để khám phá → {techItems.length} công nghệ trong chương trình
        </motion.p>
      </div>
    </section>
  );
}
