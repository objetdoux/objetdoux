import type { Metadata, Viewport } from "next";
import { Gowun_Dodum } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

// 한글 글자 조각은 unicode-range로 필요한 만큼만 받으므로 미리 불러오지 않는다.
const gowunDodum = Gowun_Dodum({
  weight: "400",
  preload: false,
  variable: "--font-gowun",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.objetdoux.com"),
  title: "오브제두",
  description: "가운데에 강판이 있는 크림색 도자기 접시. 토마토를 갈고, 그 위에 빵을 올려요.",
};

export const viewport: Viewport = { themeColor: "#8f9884" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={gowunDodum.variable}>
      <body>{children}</body>
    </html>
  );
}
