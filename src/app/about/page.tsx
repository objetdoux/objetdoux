import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "소개 | 오브제두" };

export default function About() {
  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col items-center px-6 py-10">
      <Link href="/" aria-label="첫 페이지로">
        <Image
          src="/brand/objetdoux-wordmark-fraunces-soft.png"
          alt="objetdoux"
          width={2400}
          height={720}
          sizes="160px"
          loading="eager"
          className="h-auto w-40"
        />
      </Link>
      <div className="my-auto space-y-12 py-16">
        <h1 className="sr-only">오브제두 소개</h1>
        <section>
          <p lang="fr" className="signature">
            des objets doux, des jours heureux
          </p>
          <p className="mt-2">부드러운 오브제와 함께하는 행복한 나날.</p>
          <p className="mt-6">
            오브제두는 프랑스어 objet(물건)와 doux(부드러운)에서 온 이름이에요.
          </p>
        </section>
        <section>
          <h2 className="font-semibold">첫 번째 오브제</h2>
          <p className="mt-2">
            토마토를 갈아 바로 먹는 크림색 도자기 접시예요. 지금 만들고 있고, 완성되면 네이버
            스마트스토어에서 만날 수 있어요.
          </p>
        </section>
      </div>
    </main>
  );
}
