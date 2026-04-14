import { generateSEOMetadata } from '@/lib/metadata';
import { generateStructuredData } from '@/lib/seo';
import HomePageClient from './HomePageClient';

export async function generateMetadata() {
  return generateSEOMetadata({
    title: 'Headline - Media & Leadership Platform',
    description:
      'Headline là nền tảng truyền thông và lãnh đạo toàn diện, cung cấp các giải pháp hiện đại hóa quy trình, nâng cao trải nghiệm hội viên và bảo mật dữ liệu tuyệt đối.',
    keywords: [
      'Headline',
      'truyền thông',
      'lãnh đạo',
      'số hóa quy trình',
      'bảo mật dữ liệu',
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
