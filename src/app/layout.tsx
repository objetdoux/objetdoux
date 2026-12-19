import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";

// 로고와 같은 서체. 프랑스어 문구에만 쓴다.
const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.objetdoux.com"),
  title: "오브제두",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={fraunces.variable}>
      <body>{children}</body>
    </html>
  );
}
