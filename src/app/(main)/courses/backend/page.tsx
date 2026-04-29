"use client";

import { useState } from "react";
import {
  HeroBannerSection,
  StackPickerSection,
  TechStackGallerySection,
  TargetAudienceSection,
  LearningPathSection,
  CourseDetailSection,
  SampleProjectsSection,
  OutcomesSection,
  PackagingSection,
  CourseMenuSection,
  CTASection,
} from "./components";

export default function BackendCoursesPage() {
  const [selectedStack, setSelectedStack] = useState<"nodejs" | "dotnet">("nodejs");

  return (
    <div className="bg-[#040B16]">
      {/* 1. Hero Banner */}
      <HeroBannerSection />

      {/* 2. Stack Picker */}
      <StackPickerSection onSelect={setSelectedStack} />

      {/* 3. Tech Stack Circular Gallery */}
      <TechStackGallerySection />

      {/* 4. Target Audience */}
      <TargetAudienceSection />

      {/* 4. Learning Path Visual */}
      <LearningPathSection />

      {/* 5 & 6. Course Detail (Khóa 1 + Khóa 2, tab Node.js/.NET) */}
      <CourseDetailSection defaultStack={selectedStack} />

      {/* 7. Sample Projects */}
      <SampleProjectsSection />

      {/* 8. Level Outcomes */}
      <OutcomesSection />

      {/* 9. Packaging Options */}
      <PackagingSection />

      {/* 10. Course Menu (FlowingMenu) */}
      <CourseMenuSection />

      {/* 11. CTA / Register */}
      <CTASection />
    </div>
  );
}
