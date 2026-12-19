import { SCALE_RADIUS, waveScales } from "./wave-scales";

const R = 180;
const f = (n: number) => n.toFixed(1);

const scales = waveScales
  .map(({ x, y, facing }) => {
    const r = SCALE_RADIUS * R;
    const point = (t: number) =>
      `${f(280 + x * R + r * Math.cos(t))} ${f(200 - y * R - r * Math.sin(t))}`;
    return `M${point(facing + 1.25)}A${f(r)} ${f(r)} 0 0 1 ${point(facing - 1.25)}`;
  })
  .join("");

export function PlateDrawing() {
  return (
    <svg
      className="drawing"
      viewBox="0 0 560 560"
      role="img"
      aria-label="접시를 위와 옆에서 본 도면. 지름은 아직 정하지 않았어요."
    >
      <circle cx="280" cy="200" r="180" />
      <circle cx="280" cy="200" r="172" />
      <path d={scales} />
      <path d="M100 440C130 492 180 500 210 500H350C380 500 430 492 460 440M107 440C136 484 182 491 212 491H348C378 491 424 484 453 440M100 440q3-5 7 0M460 440q-3-5-7 0" />
      <path d={`M176 491${"q4-8 8 0".repeat(26)}`} />
      <path d="M100 530H460M100 522V538M460 522V538" />
      <text x="280" y="556" textAnchor="middle">
        지름 미정
      </text>
    </svg>
  );
}
