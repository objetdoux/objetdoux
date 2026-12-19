import Image from "next/image";
import { PlateDrawing } from "@/components/plate-drawing";
import { PlateStage } from "@/components/plate-stage";

// 스마트스토어를 열면 주소를 넣는다. 값이 있으면 안내 문구 대신 구매 버튼이 보인다.
const STORE_URL: string | null = null;

export default function Page() {
  return (
    <>
      <header>
        <a href="#top" aria-label="오브제두 홈">
          <Image
            src="/brand/objetdoux-wordmark-fraunces-soft.png"
            alt="objetdoux"
            width={2400}
            height={720}
            sizes="150px"
            loading="eager"
          />
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#info">제품 정보</a>
          <a href="#story">이야기</a>
        </nav>
      </header>
      <main id="top">
        <div className="cook">
          <PlateStage />
          <div className="steps">
            <section>
              <h1>
                토마토를 갈고,
                <br />
                빵을 올려요.
              </h1>
              <p>가운데에 강판이 있는 도자기 접시예요. 갈던 접시 그대로 식탁에 올려요.</p>
            </section>
            <section>
              <h2>마늘 한 쪽을 먼저 갈아요.</h2>
              <p>돌기에 대고 둥글게 문질러요.</p>
            </section>
            <section>
              <h2>토마토는 반으로 갈라요.</h2>
              <p>자른 면을 대고 갈면 과육은 접시에, 껍질은 손에 남아요.</p>
            </section>
            <section>
              <h2>올리브유를 둘러요.</h2>
              <p>소금도 조금 뿌려요.</p>
            </section>
            <section>
              <h2>
                구운 빵을 올리면
                <br />판 콘 토마테예요.
              </h2>
              <p>스페인에서 아침으로 즐겨 먹는 토마토 빵이에요.</p>
            </section>
          </div>
        </div>

        <section className="info" id="info">
          <PlateDrawing />
          <div>
            <h2>가는 접시와 담는 접시가 하나예요.</h2>
            <dl>
              <dt>재질</dt>
              <dd>크림색 무광 도자기</dd>
              <dt>크기</dt>
              <dd>두 가지로 준비하고 있어요</dd>
              <dt>세척과 사용</dt>
              <dd>식기세척기와 전자레인지에 쓸 수 있게 만들고 있어요</dd>
              <dt>가격</dt>
              <dd>아직 정하지 않았어요</dd>
            </dl>
            {STORE_URL ? (
              <a className="buy" href={STORE_URL}>
                네이버 스마트스토어에서 구매
              </a>
            ) : (
              <p>
                아직 만드는 중이라 접시는 그림으로 보여드려요. 완성되면 네이버 스마트스토어에서 만날 수
                있어요.
              </p>
            )}
          </div>
        </section>

        <section className="story" id="story">
          <h2>
            매일 손이 가는,
            <br />
            부드러운 물건.
          </h2>
          <p>
            오브제두는 프랑스어 objet(물건)와 doux(부드러운)에서 온 이름이에요. 찬장 안쪽에 아껴
            두는 그릇보다, 아침마다 꺼내 쓰는 그릇을 만들고 싶어요.
          </p>
        </section>
      </main>
      <footer>오브제두 objetdoux</footer>
    </>
  );
}
