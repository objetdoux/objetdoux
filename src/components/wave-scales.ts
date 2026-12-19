// 물결 비늘 무늬: 황금각 나선 위에 놓인 초승달 모양 돌기. 반지름은 접시 반지름을 1로 본 값이다.
export const SCALE_RADIUS = 0.046;
const COUNT = 190;
const GOLDEN_ANGLE = 2.399963;

export const waveScales = Array.from({ length: COUNT }, (_, k) => {
  const r = (0.56 / Math.sqrt(COUNT)) * Math.sqrt(k + 0.6);
  const a = k * GOLDEN_ANGLE;
  return { x: r * Math.cos(a), y: r * Math.sin(a), facing: a + 0.55 };
});

const SIZE = 1024;
const SPAN = 1.25;

/** 무늬의 기울기(RG)와 오목한 정도(B)를 담은 텍스처. */
export function reliefTexture() {
  const h = new Float32Array(SIZE * SIZE);
  const unit = SPAN / SIZE;
  const reach = SCALE_RADIUS * 1.6;
  const toPixel = (v: number) => Math.floor((v + SPAN / 2) / unit);

  for (const { x: cx, y: cy, facing } of waveScales) {
    const cos = Math.cos(facing);
    const sin = Math.sin(facing);
    for (let y = toPixel(cy - reach); y <= toPixel(cy + reach); y++) {
      for (let x = toPixel(cx - reach); x <= toPixel(cx + reach); x++) {
        const dx = x * unit - SPAN / 2 - cx;
        const dy = y * unit - SPAN / 2 - cy;
        const d = Math.hypot(dx, dy);
        const toward = d ? (dx * cos + dy * sin) / d : 0;
        const w = Math.min(1, Math.max(0, (toward + 0.35) / 0.9));
        const v = Math.exp(-(((d - SCALE_RADIUS) / 0.0165) ** 2)) * w * w * (3 - 2 * w);
        const i = y * SIZE + x;
        if (v > h[i]) h[i] = v;
      }
    }
  }

  let blurred = h;
  const w = 11;
  for (let pass = 0; pass < 2; pass++) {
    for (const step of [1, SIZE]) {
      const next = new Float32Array(SIZE * SIZE);
      for (let i = w * SIZE + w; i < SIZE * SIZE - w * SIZE - w; i++) {
        let sum = 0;
        for (let j = -w; j <= w; j += 2) sum += blurred[i + j * step];
        next[i] = sum / 12;
      }
      blurred = next;
    }
  }

  const out = new Uint8Array(SIZE * SIZE * 4).fill(255);
  for (let i = 0; i < SIZE * SIZE; i++) out[i * 4] = out[i * 4 + 1] = 128;
  const byte = (v: number) => Math.max(0, Math.min(255, v));
  for (let y = 1; y < SIZE - 1; y++) {
    for (let x = 1; x < SIZE - 1; x++) {
      const i = y * SIZE + x;
      out[i * 4] = byte(127.5 + (h[i - 1] - h[i + 1]) * 3.6 * 127);
      out[i * 4 + 1] = byte(127.5 + (h[i - SIZE] - h[i + SIZE]) * 3.6 * 127);
      out[i * 4 + 2] = 255 * Math.max(0, 1 - Math.max(0, blurred[i] - h[i] * 0.9) * 1.5);
    }
  }
  return { size: SIZE, data: out };
}
