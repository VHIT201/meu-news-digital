import { Metadata } from 'next';
import { constructMetadata } from './seo';
import { getAssetPath } from './assets';


const DEFAULT_SOCIAL_IMAGE = getAssetPath('/images/zalo-mini/zalo-seo.png');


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
    title: options?.title || 'MeU Solutions - Zalo Mini App chuyên nghiệp',
    description: options?.description || 'Giải pháp Zalo Mini App toàn diện giúp doanh nghiệp bứt phá doanh số và tối ưu vận hành.',
    image: options?.image || DEFAULT_SOCIAL_IMAGE,
    url: options?.url,
    type: options?.type,
    keywords: options?.keywords || [
      'Zalo Mini App',
      'MeU Solutions',
      'Mini App cho doanh nghiệp',
      'phát triển Zalo Mini App',
    ],
    noIndex: options?.noIndex,
    siteFavicon: options?.siteFavicon,
  });
}
