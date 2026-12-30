import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/sora/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CmsBridge from "@/components/CmsBridge";
import { company } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "KEN-GLOSS | Jasa Blasting & Painting Kapal, Marine Coating",
    template: "%s | KEN-GLOSS",
  },
  description:
    "Jasa blasting kapal, painting kapal, marine coating, industrial coating, dan perawatan permukaan struktur baja.",
  openGraph: {
    siteName: "KEN-GLOSS",
    locale: "id_ID",
    type: "website",
    images: ["/images/tongkang-primer.jpg"],
  },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    slogan: company.tagline,
    telephone: company.phone,
    url: company.url,
  };

  return (
    <html lang="id">
      <body>
        <CmsBridge />
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      </body>
    </html>
  );
}
