import type { Metadata, Viewport } from "next";
import { Inter, Be_Vietnam_Pro, Montserrat } from "next/font/google";
import "./globals.css";
// import Providers from "@/components/providers";
import { Providers } from "@/app/_providers";
import { Toaster } from "@components/ui/toaster";
import { generateSEOMetadata } from "@/lib/metadata";
import { DEFAULT_VIEWPORT } from "@/lib/seo";
// import Header from "@/components/common/header";
// import Footer from "@/components/common/footer";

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
      <body
        className={`${beVietnamPro.variable} ${inter.variable} ${montserrat.variable} font-sans antialiased`}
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
          {/* <Footer /> */}
        </Providers>
      </body>
    </html>
  );
}
