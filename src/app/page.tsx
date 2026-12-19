import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <h1>
        <Image
          src="/brand/objetdoux-wordmark-fraunces-soft.png"
          alt="오브제두"
          width={2400}
          height={720}
          sizes="320px"
          loading="eager"
          className="h-auto w-80"
        />
      </h1>
      <p lang="fr" className="signature">
        des objets doux, des jours heureux
      </p>
      <Link href="/about" className="absolute bottom-10 p-3">
        소개
      </Link>
    </main>
  );
}
