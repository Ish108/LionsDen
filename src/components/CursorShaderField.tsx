"use client";

import { useEffect, useRef } from "react";

interface CursorShaderFieldProps {
  active?: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uTrail[8];
  uniform float uEnergy;
  uniform vec2 uVelocity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = vec2(uv.x * aspect, uv.y);

    if (uEnergy <= 0.002) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float wake = 0.0;
    float emberField = 0.0;
    float ringWave = 0.0;

    // 8-point bronze wake trail behind the lion claw
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float weight = 1.0 - (fi / 8.0);
      vec2 tp = vec2(uTrail[i].x * aspect, uTrail[i].y);
      float d = length(p - tp);

      // Anisotropic fluid distortion along cursor velocity
      float n = noise(p * 14.0 - uVelocity * 2.5 + vec2(uTime * 0.9, -uTime * 0.6));
      float warpedDist = d + (n - 0.5) * 0.026 * weight;

      float radius = 0.072 * (0.45 + 0.55 * weight);
      float core = exp(-(warpedDist * warpedDist) / (radius * radius));
      wake += core * weight * 0.24;

      if (i == 0) {
        // Subtle heat-haze shockwave ring at tip
        float ringR = 0.042 + 0.025 * sin(uTime * 5.0);
        float ring = exp(-pow((warpedDist - ringR) * 48.0, 2.0));
        ringWave = ring * 0.22;

        // Crisp spark interference grains in the wake
        float grain = noise(p * 42.0 + vec2(uTime * 3.4, uTime * 2.1));
        emberField = smoothstep(0.74, 0.98, grain) * exp(-d * 10.5);
      }
    }

    float intensity = clamp((wake + ringWave + emberField * 0.65) * uEnergy, 0.0, 0.42);

    vec3 deepBronze = vec3(0.706, 0.412, 0.094);
    vec3 moltenGold = vec3(0.886, 0.604, 0.129);
    vec3 highlight = vec3(0.988, 0.855, 0.52);

    vec3 color = mix(deepBronze, moltenGold, clamp(wake * 1.4, 0.0, 1.0));
    color = mix(color, highlight, clamp(emberField * 0.9 + ringWave, 0.0, 1.0));

    gl_FragColor = vec4(color * intensity, intensity);
  }
`;

export default function CursorShaderField({ active = true }: CursorShaderFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        premultipliedAlpha: true,
        powerPreference: "low-power",
      }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uTrail = gl.getUniformLocation(program, "uTrail");
    const uEnergy = gl.getUniformLocation(program, "uEnergy");
    const uVelocity = gl.getUniformLocation(program, "uVelocity");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    const trail = new Float32Array(16);
    for (let i = 0; i < 8; i++) {
      trail[i * 2] = 0.5;
      trail[i * 2 + 1] = 0.5;
    }

    const pointer = { x: 0.5, y: 0.5, vx: 0, vy: 0, energy: 0 };
    let lastX = 0.5;
    let lastY = 0.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor((window.innerWidth || 1440) * dpr);
      const h = Math.floor((window.innerHeight || 900) * dpr);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();

    const handleMove = (e: PointerEvent) => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const nx = e.clientX / vw;
      const ny = 1 - e.clientY / vh;

      const dx = nx - lastX;
      const dy = ny - lastY;
      const speed = Math.min(1, Math.hypot(dx, dy) * 28);

      pointer.x = nx;
      pointer.y = ny;
      pointer.vx = dx * 12;
      pointer.vy = dy * 12;
      pointer.energy = Math.min(1, Math.max(pointer.energy, 0.25 + speed * 0.75));
      lastX = nx;
      lastY = ny;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("resize", resize);

    let rafId = 0;
    const startMs = performance.now();

    const render = (now: number) => {
      // Shift ring-buffer trail smoothly toward head
      for (let i = 7; i > 0; i--) {
        const px = trail[(i - 1) * 2];
        const py = trail[(i - 1) * 2 + 1];
        trail[i * 2] += (px - trail[i * 2]) * 0.55;
        trail[i * 2 + 1] += (py - trail[i * 2 + 1]) * 0.55;
      }
      trail[0] += (pointer.x - trail[0]) * 0.65;
      trail[1] += (pointer.y - trail[1]) * 0.65;

      // Decay smoothly when stationary so obsidian canvas remains crisp
      pointer.energy *= 0.93;
      pointer.vx *= 0.9;
      pointer.vy *= 0.9;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (pointer.energy > 0.005) {
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform1f(uTime, (now - startMs) * 0.001);
        gl.uniform2fv(uTrail, trail);
        gl.uniform1f(uEnergy, pointer.energy);
        gl.uniform2f(uVelocity, pointer.vx, pointer.vy);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      data-cursor-shader="true"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] h-full w-full"
    />
  );
}
