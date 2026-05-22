import { Metadata } from 'next';
import { constructMetadata } from './seo';
import { getAssetPath } from './assets';


const DEFAULT_SOCIAL_IMAGE = getAssetPath('/images/E-COMMERCE.png');


export async function generateSEOMetadata(options?: {
  title?: string;
  description?: string;
  image?: string;
  siteFavicon?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  keywords?: string[];
  noIndex?: boolean;
}): Promise<Metadata> {
  // Temporary: Disable API fetch to avoid transition delays on page change
  // We use static defaults for now.
  
  return constructMetadata({
    title: options?.title || 'MeU Solutions - Xây dựng nền tảng tin tức số chuyên nghiệp',
    description: options?.description || 'MeU Solutions – Đối tác tin cậy chuyên xây dựng nền tảng tin tức số hiện đại, tốc độ cao và dễ quản lý. Giúp bạn sở hữu website tin tức chuyên nghiệp, tối ưu SEO và mang lại trải nghiệm đọc tốt nhất cho người dùng.',
    image: options?.image || DEFAULT_SOCIAL_IMAGE,
    url: options?.url,
    type: options?.type,
    keywords: options?.keywords || [
      'MeU Solutions',
      'tin tức số',
      'nền tảng tin tức số',
      'xây dựng website tin tức',
      'Chuyển đổi số',
    ],
    noIndex: options?.noIndex,
    siteFavicon: options?.siteFavicon,
  });
}
