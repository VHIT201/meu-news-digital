import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Be_Vietnam_Pro, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
// import Providers from "@/components/providers";
import { Providers } from "@/app/_providers";
import { Toaster } from "@components/ui/toaster";
import { generateSEOMetadata } from "@/lib/metadata";
import { DEFAULT_VIEWPORT } from "@/lib/seo";
// import Header from "@/components/common/header";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-be-vietnam-pro",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  variable: "--font-montserrat",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const viewport: Viewport = DEFAULT_VIEWPORT;

// Generate metadata from site settings
export async function generateMetadata(): Promise<Metadata> {
  return generateSEOMetadata();
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
       <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BZVKPHGL1Z"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              // Hàm tự động phát hiện website từ URL
              function detectWebsiteSource() {
                const hostname = window.location.hostname;
                const pathname = window.location.pathname;
                
                // Cấu hình mapping website - thêm website mới vào đây
                const websiteConfig = {
                  'meucorp.com': {
                    'tintucso': 'tintucso',
                    'ecommerce': 'ecommerce',
                    // Khi thêm website mới, thêm dòng sau:
                    // 'telegram-bot': 'telegram-bot',
                  }
                };
                
                // Tự động phát hiện từ URL
                for (const [domain, paths] of Object.entries(websiteConfig)) {
                  if (hostname.includes(domain)) {
                    for (const [path, name] of Object.entries(paths)) {
                      if (pathname.includes(path)) {
                        return name;
                      }
                    }
                    return domain;
                  }
                }
                
                // Fallback: dùng phần đầu của path
                const pathParts = pathname.split('/').filter(Boolean);
                return pathParts[0] || 'unknown';
              }

              const websiteSource = detectWebsiteSource();

              gtag('config', 'G-BZVKPHGL1Z', {
                'custom_map': {
                  'custom_event_1': 'website_source'
                }
              });

              // Gửi thông tin website cùng với page view
              gtag('event', 'page_view', {
                'website_source': websiteSource
              });
            `,
          }}
        />
      </head>
      <body
        className={`${beVietnamPro.variable} ${inter.variable} ${montserrat.variable} ${playfair.variable} font-sans antialiased`}
      >
        <Providers>
          {/* <Header/> */}
          <main className="min-h-screen">{children}</main>
          <Toaster
            richColors
            closeButton
            position="bottom-right"
            toastOptions={{
              duration: 3000,
              className: "p-3 gap-2",
              classNames: {
                closeButton:
                  "left-auto right-0 top-0 -translate-y-2.5 translate-x-0",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
