import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// 글꼴은 빌드 때 받지 않고 방문자 브라우저가 불러옴 (빌드가 글꼴 서버 상태에 흔들리지 않게)
const PRETENDARD =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";
const JUA = "https://fonts.googleapis.com/css2?family=Jua&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: { default: "토이박스 — 작고 귀여운 PC 장난감", template: "%s · 토이박스" },
  description: "바탕화면을 즐겁게 만드는 작은 PC 장난감 프로그램을 내려받는 곳이에요.",
  openGraph: {
    title: "토이박스 — 작고 귀여운 PC 장난감",
    description: "바탕화면을 즐겁게 만드는 작은 PC 장난감 프로그램을 내려받는 곳이에요.",
    images: ["/og.png"],
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={PRETENDARD} />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={JUA} />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <header className="sticky top-0 z-20 border-b border-line bg-background/85 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-soft text-xl">🧸</span>
              <span className="font-display text-2xl tracking-tight">토이박스</span>
            </Link>
            <Link href="/#toys" className="rounded-full px-4 py-2 text-sm font-medium text-muted hover:bg-soft">
              장난감 둘러보기
            </Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-muted">
            <p>토이박스 · 작고 귀여운 PC 장난감 모음</p>
            <p className="mt-1">모든 프로그램은 내 PC에서만 동작하고 개인 정보를 보내지 않아요.</p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
