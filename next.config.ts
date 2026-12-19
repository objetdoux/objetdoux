import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 잠시 따로 있던 소개 페이지 주소를 첫 페이지의 소개 화면으로 보낸다.
  async redirects() {
    return [{ source: "/about", destination: "/#about", permanent: false }];
  },
};

export default nextConfig;
