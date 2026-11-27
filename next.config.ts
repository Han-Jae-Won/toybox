import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // 인스타 릴스 댓글 DM 으로 보내는 짧은 주소 (어디서 왔는지 통계에 남도록 UTM 붙임)
        source: "/ig",
        destination: "/toys/desktop-pet?utm_source=instagram&utm_medium=social&utm_campaign=reels_dm",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        // 프로그램 파일은 브라우저가 열지 않고 내려받게
        source: "/downloads/:file*",
        headers: [
          { key: "Content-Type", value: "application/octet-stream" },
          { key: "Content-Disposition", value: "attachment" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
