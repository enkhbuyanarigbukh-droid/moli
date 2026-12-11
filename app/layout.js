import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-nunito",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

// Absolute address of the deployed site, used for share previews (og:image).
// Set NEXT_PUBLIC_SITE_ORIGIN, e.g. https://moli.vercel.app — Vercel fills it in automatically.
const origin =
  process.env.NEXT_PUBLIC_SITE_ORIGIN ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Moli — Ирээдүйгээ мэдлэгтэйгээр сонго";
const description =
  "1–12-р ангийн сурагчдад зориулсан мэргэжил сонголтын платформ: тест, 43 мэргэжил, 61 их сургууль, мэргэжилтэнтэй шууд дуудлага.";

export const metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  applicationName: "Moli",
  openGraph: { title, description, siteName: "Moli", locale: "mn_MN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport = {
  themeColor: "#07041a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before the first paint: decides whether the opening titles play,
// so returning visitors never see a flash of the intro.
const introScript = `(function(){var r=document.documentElement;try{var seen=sessionStorage.getItem("moli-intro");var calm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;r.dataset.intro=(seen||calm)?"done":"playing";}catch(e){r.dataset.intro="done";}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="mn" className={`${nunito.variable} ${fredoka.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
