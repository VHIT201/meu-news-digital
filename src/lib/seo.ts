import { Metadata, Viewport } from "next";
import baseConfig from "@/configs/base";
import { getAssetPath } from "./assets";


// ─── Site-wide constants ────────────────────────────────────────────────────
export const SITE_NAME = "MeU Solutions - Zalo Mini App";
// SITE_URL = full URL including base path. NEXT_PUBLIC_FRONTEND_URL should already
// include the base path on production (e.g. https://meucorp.com/zalo-mini-app).
// Do NOT append NEXT_PUBLIC_BASE_PATH again to avoid duplication.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_FRONTEND_URL || "https://meu-showcase.com.vn"
).replace(/\/$/, "");

// Origin-only URL (domain without base path) for constructing absolute asset URLs
// since getAssetPath() already prepends BASE_PATH.
const SITE_ORIGIN = (() => {
  try {
    return new URL(SITE_URL).origin;
  } catch {
    return SITE_URL;
  }
})();
export const TWITTER_HANDLE = "@meusolutions";

export const DEFAULT_VIEWPORT: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const DEFAULT_DESCRIPTION =
  "MeU Solutions cung cấp giải pháp Zalo Mini App chuyên nghiệp, giúp doanh nghiệp tiếp cận khách hàng trên hệ sinh thái Zalo với trải nghiệm mượt mà, không cần cài đặt.";

const DEFAULT_KEYWORDS = [
  "Zalo Mini App",
  "MeU Solutions",
  "phát triển ứng dụng Zalo",
  "giải pháp chuyển đổi số",
  "Mini App chuyên nghiệp",
  "quản trị thành viên Zalo",
];

// ─── Types ──────────────────────────────────────────────────────────────────
interface SeoProps {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
  keywords?: string[];
  noIndex?: boolean;
  siteFavicon?: string;
}

/**
 * Construct SEO metadata for Next.js pages
 * Optimized for Vietnamese market and social sharing (Zalo, Facebook)
 */
export function constructMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  image = getAssetPath("/images/zalo-mini/zalo-seo.png"),
  url = "",
  type = "website",
  keywords = [],
  noIndex = false,
  siteFavicon,
}: SeoProps): Metadata {
  const baseUrl = SITE_URL;

  // Build absolute image URL.
  // If image comes from getAssetPath(), it already has BASE_PATH prepended
  // (e.g. "/zalo-mini-app/images/..."), so we use SITE_ORIGIN (domain only)
  // to avoid duplicating the base path.
  const imageUrl = image.startsWith("http")
    ? image
    : image.startsWith("/")
      ? `${SITE_ORIGIN}${image}`
      : `${baseConfig.imageDomain}/${image}`;

  // For page URLs, use SITE_URL (which already includes base path)
  // and only append the relative page path (e.g. "/registration")
  const fullUrl = url.startsWith("http") ? url : `${baseUrl}${url}`;

  return {
    metadataBase: new URL(baseUrl),

    title: {
      default: title,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    keywords: keywords.length > 0 ? keywords : DEFAULT_KEYWORDS,
    authors: [{ name: SITE_NAME, url: baseUrl }],
    creator: SITE_NAME,
    publisher: SITE_NAME,

    icons: {
      icon: siteFavicon
        ? siteFavicon.startsWith("http")
          ? siteFavicon
          : `${baseConfig.imageDomain}/${siteFavicon}`
        : getAssetPath("/imgs/meu-logo.png"),
      apple: getAssetPath("/imgs/meu-logo.png"),
    },

    manifest: getAssetPath("/manifest.json"),

    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    openGraph: {
      type: type === "product" ? "website" : type,
      title,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} | ${SITE_NAME}`,
        },
      ],
      locale: "vi_VN",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
    },

    alternates: {
      canonical: fullUrl,
    },

    // Additional meta for Vietnamese market
    other: {
      "zalo-platform-site-verification": process.env.ZALO_VERIFICATION || "",
      "facebook-domain-verification": process.env.FB_DOMAIN_VERIFICATION || "",
    },
  };
}

/**
 * Generate structured data for SEO
 */
interface StructuredDataInput {
  name?: string;
  description?: string;
  image?: string;
  price?: number;
  inStock?: boolean;
  title?: string;
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
  url?: string;
  [key: string]: unknown;
}

export function generateStructuredData(
  type: "Product" | "Article" | "Organization",
  data: StructuredDataInput,
) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://your-domain.com";
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Your App Name";

  const schemas = {
    Product: {
      "@context": "https://schema.org",
      "@type": "Product",
      name: data.name,
      description: data.description,
      image: data.image?.startsWith("http")
        ? data.image
        : `${baseUrl}${data.image}`,
      brand: {
        "@type": "Brand",
        name: siteName,
      },
      offers: {
        "@type": "Offer",
        price: data.price,
        priceCurrency: "VND",
        availability: data.inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        seller: {
          "@type": "Organization",
          name: siteName,
        },
      },
    },

    Article: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: data.title,
      description: data.description,
      image: data.image?.startsWith("http")
        ? data.image
        : `${baseUrl}${data.image}`,
      author: {
        "@type": "Person",
        name: data.author || siteName,
      },
      publisher: {
        "@type": "Organization",
        name: siteName,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/images/logo.png`,
        },
      },
      datePublished: data.publishedAt,
      dateModified: data.updatedAt || data.publishedAt,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${baseUrl}${data.url}`,
      },
    },

    Organization: {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Headline - Nền tảng kết nối Doanh nhân & Lãnh đạo",
      alternateName: "Headline",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 300,
        height: 120,
      },
      sameAs: [
        "https://www.facebook.com/vccihochiminh",
        "https://vcci-hcm.org.vn",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+84-28-3823-6678",
        contactType: "customer service",
        areaServed: "VN",
        availableLanguage: ["Vietnamese"],
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "171 Võ Thị Sáu, Phường Võ Thị Sáu",
        addressLocality: "Quận 3",
        addressRegion: "TP. Hồ Chí Minh",
        addressCountry: "VN",
      },
    },
  };

  return schemas[type];
}

/**
 * Validate image for social sharing (Zalo/Facebook requirements)
 */
export function validateSocialImage(imageUrl: string): {
  isValid: boolean;
  warnings: string[];
} {
  const warnings: string[] = [];

  // Check if image is absolute URL
  if (!imageUrl.startsWith("http")) {
    warnings.push("Image should be an absolute URL for social sharing");
  }

  // Zalo/Facebook recommendations
  if (!imageUrl.includes("1200x630") && !imageUrl.includes("og-image")) {
    warnings.push("Image should be 1200x630px for optimal social sharing");
  }

  return {
    isValid: warnings.length === 0,
    warnings,
  };
}

/**
 * Generate breadcrumb structured data
 */
export function generateBreadcrumbStructuredData(
  breadcrumbs: Array<{ name: string; url: string }>,
) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://your-domain.com";

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}
