"use client";

import { useEffect, useRef } from "react";
import { plateShader } from "./plate-shader";
import { reliefTexture } from "./wave-scales";

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, plateShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const { size, data } = reliefTexture();
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = { res: at("res"), ctr: at("ctr"), R: at("R"), s: at("s") };

  return (progress: number) => {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(box.width * dpr);
    const h = Math.round(box.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);

    const wide = box.width > 760;
    gl.uniform2f(uniforms.res, w, h);
    gl.uniform2f(uniforms.ctr, w * (wide ? 0.71 : 0.54), h * (wide ? 0.48 : 0.64));
    gl.uniform1f(uniforms.R, wide ? Math.min(w * 0.325, h * 0.56) : Math.min(w * 0.6, h * 0.36));

    const step = (i: number) => {
      const x = Math.min(1, Math.max(0, (progress - i + 0.75) / 0.65));
      return x * x * (3 - 2 * x);
    };
    gl.uniform4f(uniforms.s, step(1), step(2), step(3), step(4));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/** 화면을 내리는 만큼 접시 위의 요리가 진행된다. 부모 요소의 스크롤 위치를 따른다. */
export function PlateStage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas?.parentElement;
    const track = stage?.parentElement;
    if (!canvas || !stage || !track) return;

    let render = createRenderer(canvas);
    if (!render) {
      stage.dataset.fallback = "true";
      return;
    }
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = track.getBoundingClientRect();
      if (box.bottom < 0) return;
      const progress = -box.top / stage.clientHeight;
      render?.(calm.matches ? Math.round(progress) : progress);
    };
    const ask = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const lost = (e: Event) => {
      e.preventDefault();
      render = null;
    };
    const restored = () => {
      render = createRenderer(canvas);
      ask();
    };

    const resize = new ResizeObserver(ask);
    resize.observe(canvas);
    window.addEventListener("scroll", ask, { passive: true });
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", ask);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, []);

  return (
    <div className="stage">
      <canvas
        ref={ref}
        role="img"
        aria-label="가운데에 물결 비늘 모양 강판이 있는 크림색 접시를 위에서 본 그림"
      />
    </div>
  );
}
