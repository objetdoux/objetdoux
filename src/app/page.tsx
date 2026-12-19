import Image from "next/image";

const plates = [
  { name: "크림", src: "/product/plate-cream-shallow.jpg" },
  { name: "피스타치오", src: "/product/plate-pistachio-shallow.jpg" },
];

export default function Page() {
  return (
    <main>
      <section className="screen relative flex flex-col items-center justify-center px-6 text-center">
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
        <a href="#about" aria-label="소개로 내려가기" className="absolute bottom-8 p-4">
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" aria-hidden>
            <path d="M1 1l10 10L21 1" strokeWidth="1.5" />
          </svg>
        </a>
      </section>

      <section id="about" className="screen flex items-center px-5 py-12 md:px-6 md:py-16">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-20">
          <div className="grid grid-cols-2 gap-3 text-center md:gap-8">
            {plates.map(({ name, src }) => (
              <figure key={name}>
                <Image
                  src={src}
                  alt={`위에서 본 ${name}색 접시. 가운데에 작은 돌기가 둥글게 모여 있다.`}
                  width={496}
                  height={496}
                  sizes="(min-width: 768px) 290px, 45vw"
                  className="plate"
                />
                <figcaption className="mt-4 text-sm md:text-base">{name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="text-[15px] md:text-[17px]">
            <h2 className="text-xl leading-normal md:text-3xl md:leading-normal">
              부드러운 오브제와
              <br />
              함께하는 행복한 나날.
            </h2>
            <p className="mt-4 md:mt-5">
              첫 번째 오브제는 판 콘 토마테 접시예요. 가운데 돌기에 토마토를 갈고, 구운 빵을 올려
              그대로 식탁에 내요.
            </p>
            <p className="mt-3">지름 16cm, 크림과 피스타치오 두 가지 색으로 준비하고 있어요.</p>
            <a href="https://www.instagram.com/objetdoux" className="instagram mt-5">
              인스타그램 @objetdoux
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
