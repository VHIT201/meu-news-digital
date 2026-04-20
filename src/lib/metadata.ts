import { Metadata } from 'next';
import { constructMetadata } from './seo';

const DEFAULT_SOCIAL_IMAGE = '/images/zalo-mini/rectangle-2.png';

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
    title: options?.title || 'Headline - Media & Leadership Platform',
    description: options?.description || 'MeU Solutions là đơn vị hàng đầu trong việc kiểm thử và phát triển phần mềm máy tính, mang đến giải pháp chuyển đổi số toàn diện cho doanh nghiệp.',
    image: options?.image || DEFAULT_SOCIAL_IMAGE,
    url: options?.url,
    type: options?.type,
    keywords: options?.keywords,
    noIndex: options?.noIndex,
    siteFavicon: options?.siteFavicon,
  });
}
