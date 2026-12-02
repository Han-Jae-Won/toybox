import Image from "next/image";
import Link from "next/link";
import InstaPromo from "@/components/InstaPromo";
import { formatSize, toys } from "@/data/toys";

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pb-6 pt-14 sm:pt-20">
        <p className="text-sm font-semibold text-accent-2">TOY BOX</p>
        <h1 className="mt-2 font-display text-4xl leading-tight sm:text-6xl">
          바탕화면에 작은 즐거움을
          <br />
          <span className="text-accent">토이박스</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          귀엽고 쓸모 있는 PC 장난감을 모아 두었어요. 설치 없이 파일 하나로 바로 실행되고, 내 기록은 내 PC에만
          남아요.
        </p>
      </section>

      <section id="toys" className="mx-auto max-w-5xl scroll-mt-20 px-4 pb-20">
        <h2 className="mb-5 font-display text-2xl">장난감</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {toys.map((toy) => (
            <article key={toy.slug}
              className="group overflow-hidden rounded-3xl border border-line bg-card shadow-sm transition hover:shadow-lg">
              <Link href={`/toys/${toy.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-soft">
                  <Image src={toy.screenshots[0]?.src ?? toy.poster} alt={`${toy.name} 화면`} fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-[50%_66%] transition duration-500 group-hover:scale-105" />
                </div>
              </Link>
              <div className="p-5">
                <div className="flex items-center gap-3">
                  <Image src={toy.icon} alt="" width={44} height={44} className="rounded-xl bg-soft p-1" />
                  <div>
                    <Link href={`/toys/${toy.slug}`} className="font-display text-2xl hover:underline">
                      {toy.name}
                    </Link>
                    <p className="text-sm text-muted">{toy.tagline}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {toy.tags.map((t) => (
                    <span key={t} className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-accent-2">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a href={toy.download.url} download={toy.download.filename}
                    className="rounded-full bg-accent px-5 py-2.5 font-semibold text-white shadow-sm hover:brightness-110">
                    다운로드 · {formatSize(toy.download.size)}
                  </a>
                  <Link href={`/toys/${toy.slug}`} className="rounded-full px-4 py-2.5 font-medium text-muted hover:bg-soft">
                    자세히 보기
                  </Link>
                  <span className="text-xs text-muted">{toy.platform} · v{toy.version}</span>
                </div>
              </div>
            </article>
          ))}
          <div className="grid place-items-center rounded-3xl border-2 border-dashed border-line p-10 text-center text-muted">
            <div>
              <p className="text-4xl">🎁</p>
              <p className="mt-3 font-display text-xl">다음 장난감 준비 중</p>
              <p className="mt-1 text-sm">새 장난감이 나오면 여기에 추가돼요.</p>
            </div>
          </div>
        </div>
        <InstaPromo className="mt-10" />
      </section>
    </>
  );
}
