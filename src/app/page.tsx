import Image from "next/image";

const plates = [
  { name: "크림", src: "/product/plate-cream.jpg" },
  { name: "피스타치오", src: "/product/plate-pistachio.jpg" },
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

      <section id="about" className="screen flex items-center px-6 py-16">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-20">
          <div className="text-center">
            <div className="grid grid-cols-2 gap-4 md:gap-8">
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
                  <figcaption className="mt-4">{name}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-sm">완성 전 예상 이미지예요. 실제 색은 조금 다를 수 있어요.</p>
          </div>
          <div>
            <h2 className="text-2xl leading-normal md:text-3xl md:leading-normal">
              부드러운 오브제와
              <br />
              함께하는 행복한 나날.
            </h2>
            <p className="mt-5">
              오브제두는 프랑스어 objet(물건)와 doux(부드러운)에서 온 이름이에요. 아침마다 손이 가는
              도자기 그릇을 만들어요.
            </p>
            <h3 className="mt-10 font-semibold">첫 번째 오브제, 판 콘 토마테 접시</h3>
            <p className="mt-2">
              판 콘 토마테는 구운 빵에 토마토와 올리브유를 올려 먹는 스페인식 토마토 빵이에요. 접시
              가운데의 작은 돌기에 마늘과 토마토를 갈고, 빵을 올려 그대로 식탁에 내면 돼요.
            </p>
            <p className="mt-4">크림과 피스타치오 두 가지 색, 두 가지 크기로 준비하고 있어요.</p>
            <p className="mt-10">
              만드는 과정과 출시 소식은 인스타그램에서 전할게요.
              <br />
              <a href="https://www.instagram.com/objetdoux" className="instagram">
                인스타그램 @objetdoux
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
