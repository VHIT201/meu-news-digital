"use client";

import {
  SolutionsSection,
  PartnersSection,
  ContactSection,
  NewsSection,
} from "@/app/(main)/(home)/components";
import { HeroSlider } from "@/components";

export default function HomePageClient() {
  return (
    <div className="homepage">
      {/* Hero Section (Slider variation) */}
      <section id="hero">
        <HeroSlider />
      </section>

      {/* Giai phap (Solutions) - Trang chu tap trung vao Giai Phap */}
      <SolutionsSection />

      {/* Tin tuc moi nhat (Latest News) - Rut gon hoac giu lai mot phan */}
      <NewsSection />

      {/* Cac phan khac đa co trang rieng, chung ta co the de mot phan gioi thieu ngan hoac bo qua de khach hang bam vao menu */}
      <PartnersSection />
      
      <ContactSection />
    </div>
  );
}
