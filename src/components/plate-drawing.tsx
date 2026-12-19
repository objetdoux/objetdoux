// 가운데에 낱개 돌기 강판이 있는 접시를 위에서 본 선 그림.
const CENTER = 200;
const RINGS = 7;

const bumps = Array.from({ length: RINGS }, (_, ring) => {
  const r = 14 + ring * 13.5;
  const count = Math.round((2 * Math.PI * r) / 11.5);
  return Array.from({ length: count }, (_, i) => {
    const a = ((i + (ring % 2) / 2) / count) * 2 * Math.PI;
    const at = (radius: number, side: number) =>
      `${(CENTER + radius * Math.cos(a) - side * Math.sin(a)).toFixed(1)} ${(CENTER + radius * Math.sin(a) + side * Math.cos(a)).toFixed(1)}`;
    return `M${at(r - 4.5, 0)}Q${at(r - 2, 5)} ${at(r + 5, 0)}Q${at(r - 2, -5)} ${at(r - 4.5, 0)}`;
  }).join("");
}).join("");

export function PlateDrawing() {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="가운데에 작은 돌기가 둥글게 모여 있는 접시를 위에서 본 그림"
      className="w-full max-w-[220px] md:max-w-[420px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <circle cx={CENTER} cy={CENTER} r="196" />
      <circle cx={CENTER} cy={CENTER} r="188" />
      <path d={bumps} />
    </svg>
  );
}
