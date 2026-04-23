import { generateSEOMetadata } from '@/lib/metadata';
import { generateStructuredData } from '@/lib/seo';
import HomePageClient from './HomePageClient';

export async function generateMetadata() {
  return generateSEOMetadata({
    title: 'MeU Solutions - Zalo Mini App Cases Study',
    description: 'Khám phá giải pháp Mini App Zalo cho Y khoa Vạn Hạnh và Noni4X. Đặt lịch, thanh toán, quản lý hồ sơ ngay trên Zalo.',
    keywords: [
      'Zalo Mini App',
      'Y khoa Vạn Hạnh Zalo',
      'Noni4X Zalo',
      'đặt lịch khám Zalo',
      'E-commerce Zalo',
      'MeU Solutions',
      'giải pháp doanh nghiệp'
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
