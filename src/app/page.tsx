import Image from "next/image";

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6">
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
      <p>홈페이지를 준비하고 있습니다.</p>
    </main>
  );
}
