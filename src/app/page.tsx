import Image from "next/image";

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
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
      <p className="text-balance">토마토를 갈아 바로 먹는 도자기 접시를 만들고 있어요.</p>
    </main>
  );
}
