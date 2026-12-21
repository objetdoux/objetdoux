import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";

// 로고와 같은 서체. 프랑스어 문구에만 쓴다.
const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.objetdoux.com"),
  title: "오브제두 | objetdoux",
  alternates: { canonical: "/" },
  // 검색 사이트 소유 확인 코드. 구글 코드를 받으면 google: "..."로 더한다.
  verification: {
    other: { "naver-site-verification": "7f3b4292e83f1b281ed03b17850dd67d38287bfe" },
  },
  description: "부드러운 오브제와 함께하는 행복한 나날. 오브제두는 매일 쓰는 도자기 그릇을 만들어요.",
  // 카카오톡 등에서 링크를 공유할 때 보이는 정보. 이미지는 opengraph-image.png에서 온다.
  openGraph: {
    title: "오브제두",
    description: "부드러운 오브제와 함께하는 행복한 나날",
    url: "/",
    siteName: "오브제두",
    locale: "ko_KR",
    type: "website",
  },
};

// 검색 엔진에 브랜드 이름과 공식 계정을 알려 준다.
const brand = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "오브제두",
      alternateName: "objetdoux",
      url: "https://www.objetdoux.com/",
    },
    {
      "@type": "Organization",
      name: "오브제두",
      alternateName: "objetdoux",
      url: "https://www.objetdoux.com/",
      logo: "https://www.objetdoux.com/apple-icon.png",
      sameAs: ["https://www.instagram.com/objetdoux"],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={fraunces.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(brand).replace(/</g, "\\u003c") }}
        />
        <Analytics />
      </body>
    </html>
  );
}
