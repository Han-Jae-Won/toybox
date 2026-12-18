import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";
import InstaPromo from "@/components/InstaPromo";
import { formatSize, getToy, toys } from "@/data/toys";

export function generateStaticParams() {
  return toys.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const toy = getToy((await params).slug);
  if (!toy) return {};
  return {
    title: toy.name,
    description: toy.tagline,
    openGraph: { title: `${toy.name} · 토이박스`, description: toy.description, images: ["/og.png"] },
  };
}

export default async function ToyPage({ params }: { params: Promise<{ slug: string }> }) {
  const toy = getToy((await params).slug);
  if (!toy) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link href="/" className="text-sm text-muted hover:underline">← 토이박스</Link>

      {/* 위: 소개 + 다운로드 / 영상 */}
      <section className="mt-6 grid items-start gap-10 md:grid-cols-[1fr_320px]">
        <div>
          <div className="flex items-center gap-4">
            <Image src={toy.icon} alt="" width={72} height={72} className="rounded-2xl bg-soft p-1.5" priority />
            <div>
              <h1 className="font-display text-4xl sm:text-5xl">{toy.name}</h1>
              <p className="mt-1 text-muted">{toy.tagline}</p>
            </div>
          </div>
          <p className="mt-6 text-lg leading-relaxed">{toy.description}</p>

          <div id="download" className="mt-8 rounded-3xl border border-line bg-card p-6 shadow-sm">
            <a href={toy.download.url} download={toy.download.filename}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-lg font-bold text-white shadow hover:brightness-110 sm:w-auto sm:inline-flex">
              ⬇ {toy.platform}용 다운로드
            </a>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
              <div><dt className="text-muted">버전</dt><dd className="font-medium">{toy.version}</dd></div>
              <div><dt className="text-muted">크기</dt><dd className="font-medium">{formatSize(toy.download.size)}</dd></div>
              <div><dt className="text-muted">파일</dt><dd className="font-medium">{toy.download.filename}</dd></div>
              <div><dt className="text-muted">업데이트</dt><dd className="font-medium">{toy.released}</dd></div>
            </dl>
            <div className="mt-4 rounded-xl bg-soft p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-muted">SHA-256 (내려받은 파일이 맞는지 확인용)</span>
                <CopyButton text={toy.download.sha256} />
              </div>
              <code className="mt-1 block break-all font-mono text-[11px]">{toy.download.sha256}</code>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              {toy.requirements.map((r) => <li key={r}>✓ {r}</li>)}
            </ul>
          </div>
        </div>

        {toy.video && (
          <video src={toy.video} poster={toy.poster} controls playsInline loop preload="metadata"
            className="mx-auto w-full max-w-[320px] rounded-3xl border border-line bg-black shadow-lg" />
        )}
      </section>

      {/* 처음 실행 안내 */}
      <section className="mt-14">
        <h2 className="font-display text-3xl">처음 실행할 때</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            ["내려받은 파일 실행", "DesktopPets.zip 의 압축을 풀고 DesktopPets.exe 를 두 번 클릭하면 바로 실행돼요. 설치 과정이 없어요."],
            ["'Windows의 PC 보호' 창이 뜨면", "서명되지 않은 작은 프로그램이라 처음엔 경고가 떠요. '추가 정보' → '실행'을 누르면 돼요."],
            ["트레이 아이콘에서 시작", "작업 표시줄 오른쪽의 치이카와 아이콘을 오른쪽 클릭하면 모든 기능이 있어요. 처음 켜는 데 10초쯤 걸려요."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-3xl border border-line bg-card p-5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-2 text-sm font-bold text-white">{i + 1}</span>
              <p className="mt-3 font-semibold">{t}</p>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 스크린샷 */}
      <section className="mt-14">
        <h2 className="font-display text-3xl">미리 보기</h2>
        <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-3">
          {toy.screenshots.map((s) => (
            <figure key={s.src} className="w-[200px] shrink-0 snap-start sm:w-[230px]">
              <Image src={s.src} alt={s.caption} width={540} height={960}
                className="rounded-2xl border border-line" sizes="230px" />
              <figcaption className="mt-2 text-sm text-muted">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 기능 */}
      <section className="mt-14">
        <h2 className="font-display text-3xl">할 수 있는 것</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {toy.features.map((f) => (
            <div key={f.title} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-xl text-accent-2">{f.title}</h3>
              <ul className="mt-3 space-y-2 text-[15px]">
                {f.items.map((it) => <li key={it} className="flex gap-2"><span className="text-accent">•</span>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 단축키 */}
      {toy.shortcuts && (
        <section className="mt-14">
          <h2 className="font-display text-3xl">단축키</h2>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {toy.shortcuts.map((s) => (
              <div key={s.keys} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3">
                <kbd className="rounded-lg bg-soft px-2.5 py-1 font-mono text-sm">{s.keys}</kbd>
                <span className="text-sm text-muted">{s.action}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 개인정보 / 삭제 */}
      <section className="mt-14 grid gap-5 sm:grid-cols-2">
        <div className="rounded-3xl border border-line bg-card p-6">
          <h2 className="font-display text-2xl">개인정보</h2>
          <ul className="mt-3 space-y-2 text-sm">{toy.privacy.map((p) => <li key={p}>🔒 {p}</li>)}</ul>
        </div>
        <div className="rounded-3xl border border-line bg-card p-6">
          <h2 className="font-display text-2xl">지우는 방법</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">{toy.uninstall.map((u) => <li key={u}>{u}</li>)}</ol>
        </div>
      </section>

      <InstaPromo className="mt-14" />

      <div className="mt-14 text-center">
        <a href={toy.download.url} download={toy.download.filename}
          className="inline-flex rounded-full bg-accent px-8 py-4 text-lg font-bold text-white shadow hover:brightness-110">
          ⬇ {toy.name} 다운로드 · {formatSize(toy.download.size)}
        </a>
      </div>
    </div>
  );
}
