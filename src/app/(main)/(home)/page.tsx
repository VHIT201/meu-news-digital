import { generateSEOMetadata } from '@/lib/metadata';
import { generateStructuredData } from '@/lib/seo';
import HomePageClient from './HomePageClient';

export async function generateMetadata() {
  return generateSEOMetadata({
    title: 'MeU Solutions - Xây dựng nền tảng tin tức số chuyên nghiệp',
    description: 'MeU Solutions – Đối tác tin cậy chuyên xây dựng nền tảng tin tức số hiện đại, tốc độ cao, tối ưu SEO và mang lại trải nghiệm đọc tốt nhất cho người dùng.',
    keywords: [
      'tin tức số',
      'nền tảng tin tức số',
      'xây dựng website tin tức',
      'thiết kế website tin tức',
      'MeU Solutions',
      'giải pháp số hóa',
      'digital transformation'
    ],
    url: '/',
    type: 'website',
  });
}

const orgSchema = generateStructuredData('Organization', {});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <HomePageClient />
    </>
  );
}
