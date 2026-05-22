/**
 * SEO Metadata Usage Examples
 * 
 * This file demonstrates how to use the generateSEOMetadata utility
 * in different Next.js scenarios with site settings from API
 */

import { generateSEOMetadata } from '@/lib/metadata';
import { getAssetPath } from '@/lib/assets';
import type { Metadata } from 'next';


// ============================================
// Example 1: Root Layout (Default Site Settings)
// ============================================
// File: app/layout.tsx
export async function generateMetadata1(): Promise<Metadata> {
  return generateSEOMetadata();
  // Uses: site_name, seo_description, site_favicon from API
  // Uses: /images/E-COMMERCE.png as default social image
}

// ============================================
// Example 2: Custom Page Title
// ============================================
// File: app/(main)/about/page.tsx
export async function generateMetadata2(): Promise<Metadata> {
  return generateSEOMetadata({
    title: 'Về chúng tôi',
    description: 'Tìm hiểu về dịch vụ phát triển nền tảng tin tức số của MeU Solutions'
  });
  // Site settings (favicon) auto-loaded from API
  // Social image defaults to /images/sohoa.png
}

// ============================================
// Example 3: Blog Post / Article
// ============================================
// File: app/(main)/blog/[slug]/page.tsx
// interface BlogPageProps {
//   params: { slug: string };
// }

export async function generateMetadata3(): Promise<Metadata> {
  // Fetch post data (in real implementation, use params.slug)
  const post = { 
    title: 'Bài viết mới nhất',
    description: 'Nội dung bài viết...',
    image: getAssetPath('/uploads/post-image.jpg')

  };
  
  return generateSEOMetadata({
    title: post.title,
    description: post.description,
    image: post.image,
    type: 'article',
    keywords: ['CEO', 'đào tạo', 'doanh nghiệp']
  });
}

// ============================================
// Example 4: Registration Page with Custom Meta
// ============================================
// File: app/(main)/registration/page.tsx
export async function generateMetadata4(): Promise<Metadata> {
  return generateSEOMetadata({
    title: 'Đăng ký tham gia',
    description: 'Đăng ký tư vấn xây dựng giải pháp tin tức số chuyên nghiệp từ MeU Solutions',
    keywords: ['đăng ký tư vấn', 'nền tảng tin tức', 'meu solutions'],
    noIndex: false  // Allow indexing for this page
  });
}

// ============================================
// Example 5: Admin Pages (No Index)
// ============================================
// File: app/(admin)/admin/layout.tsx
export async function generateMetadata5(): Promise<Metadata> {
  return generateSEOMetadata({
    title: 'Admin Dashboard',
    description: 'Trang quản trị hệ thống',
    noIndex: true  // Prevent search engines from indexing admin pages
  });
}

// ============================================
// Example 6: Dynamic Product/Service Page
// ============================================
// File: app/(main)/programs/[id]/page.tsx
// interface ProgramPageProps {
//   params: { id: string };
// }

export async function generateMetadata6(): Promise<Metadata> {
  // Fetch program data (in real implementation, use params.id)
  const program = {
    name: 'Nền tảng Tin tức số Enterprise 2026',
    description: 'Giải pháp xây dựng báo điện tử và trang tin tức số cho doanh nghiệp',
    image: getAssetPath('/uploads/program-banner.jpg')

  };
  
  return generateSEOMetadata({
    title: program.name,
    description: program.description,
    image: program.image,
    type: 'product',
    keywords: ['giải pháp tin tức số', 'báo điện tử', 'meu solutions']
  });
}

// ============================================
// Key Benefits:
// ============================================
// ✅ Auto-fetches site_name, seo_description, site_favicon from API
// ✅ Uses stable default social image: /images/E-COMMERCE.png
// ✅ Consistent SEO across all pages with site settings
// ✅ Fallback to default values if API fails
// ✅ Override any field as needed per page
// ✅ Full TypeScript support
// ✅ Optimized for Vietnamese market (Zalo, Facebook sharing)

// ============================================
// Site Settings Used:
// ============================================
// - site_name: Default page title
// - seo_description: Default meta description
// - seo_title: SEO title override
// - site_favicon: Favicon URL
// - social image: /images/E-COMMERCE.png by default, or custom via options.image
