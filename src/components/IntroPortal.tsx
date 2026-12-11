"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { playRoarImpact, setSoundEnabled } from "@/lib/fight-audio";

interface IntroPortalProps {
  isOpen: boolean;
  onEnterComplete: () => void;
}

function addIntroCranialCurvature(
  geometry: THREE.PlaneGeometry,
  planeSize: number,
  domeDepth = 0.34
): Float32Array {
  const posAttr = geometry.attributes.position as THREE.BufferAttribute;
  const half = planeSize * 0.5;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const nx = x / half;
    const ny = y / half;
    const r2 = Math.min(1, nx * nx + ny * ny);
    const cranialCurve = (1 - r2) * domeDepth - domeDepth * 0.44;
    posAttr.setZ(i, posAttr.getZ(i) + cranialCurve);
  }
  posAttr.needsUpdate = true;
  geometry.computeVertexNormals();
  return new Float32Array(posAttr.array as Float32Array);
}

export default function IntroPortal({ isOpen, onEnterComplete }: IntroPortalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const mouthCtaRef = useRef<HTMLButtonElement>(null);
  const shockRingRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  const cameraZRef = useRef({ z: 7.8 });
  const divingRef = useRef(false);

  const [mouthReady, setMouthReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isEntering, setIsEntering] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setMouthReady(false);
    setIsEntering(false);
    setWebglFallback(false);
    divingRef.current = false;
    cameraZRef.current.z = 7.8;

    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Boolean(conn?.saveData)
    ) {
      onEnterComplete();
      return;
    }

    document.body.style.overflow = "hidden";
    const container = canvasHostRef.current;

    let disposed = false;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let lionGeo: THREE.PlaneGeometry | null = null;
    let lionMat: THREE.MeshPhysicalMaterial | null = null;
    let shellGeo: THREE.SphereGeometry | null = null;
    let shellMat: THREE.MeshPhysicalMaterial | null = null;
    let emberGeo: THREE.BufferGeometry | null = null;
    let emberMat: THREE.PointsMaterial | null = null;
    const textures: THREE.Texture[] = [];

    const cleanupMouse = { handler: null as ((e: PointerEvent) => void) | null };
    const cleanupResize = { handler: null as (() => void) | null };

    try {
      if (!container) throw new Error("Missing container");

      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 40);
      camera.position.set(0, -0.08, cameraZRef.current.z);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.14;
      container.appendChild(renderer.domElement);

      pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();

      // Volumetric studio lighting tuned for sculpted roaring bronze
      const ambient = new THREE.AmbientLight(0xd9cfc2, 0.36);
      scene.add(ambient);

      const overheadSpot = new THREE.SpotLight(0xffcf7a, 24, 22, Math.PI / 4.2, 0.72, 1.3);
      overheadSpot.position.set(0.15, 5.8, 5.4);
      scene.add(overheadSpot);

      const goldKey = new THREE.DirectionalLight(0xe29a21, 2.25);
      goldKey.position.set(-3.2, 2.4, 5.2);
      scene.add(goldKey);

      const jawEmber = new THREE.PointLight(0xff921c, 2.6, 8, 1.7);
      jawEmber.position.set(0, -0.25, 1.8);
      scene.add(jawEmber);

      const steelRim = new THREE.DirectionalLight(0x88a5c6, 1.45);
      steelRim.position.set(4.5, 1.6, -2.2);
      scene.add(steelRim);

      const texLoader = new THREE.TextureLoader();
      const albedoTex = texLoader.load("/textures/lion-roar-albedo.webp");
      albedoTex.colorSpace = THREE.SRGBColorSpace;
      const depthTex = texLoader.load("/textures/lion-depth.webp");
      const normalTex = texLoader.load("/textures/lion-normal.webp");
      const roughnessTex = texLoader.load("/textures/lion-roughness.webp");
      textures.push(albedoTex, depthTex, normalTex, roughnessTex);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      const PLANE_SIZE = 3.65;
      lionGeo = new THREE.PlaneGeometry(PLANE_SIZE, PLANE_SIZE, 144, 144);
      const basePos = addIntroCranialCurvature(lionGeo, PLANE_SIZE, 0.34);

      lionMat = new THREE.MeshPhysicalMaterial({
        map: albedoTex,
        displacementMap: depthTex,
        displacementScale: 0.94,
        displacementBias: -0.15,
        normalMap: normalTex,
        normalScale: new THREE.Vector2(1.42, 1.42),
        roughnessMap: roughnessTex,
        roughness: 0.32,
        metalness: 0.85,
        clearcoat: 0.18,
        clearcoatRoughness: 0.32,
        envMapIntensity: 0.88,
        transparent: false,
        alphaTest: 0.32,
        side: THREE.DoubleSide,
      });

      const lionMesh = new THREE.Mesh(lionGeo, lionMat);
      lionMesh.position.z = 0.08;
      rootGroup.add(lionMesh);

      shellGeo = new THREE.SphereGeometry(0.96, 36, 28);
      shellGeo.scale(0.92, 1.04, 0.44);
      shellMat = new THREE.MeshPhysicalMaterial({
        color: 0x3b2714,
        metalness: 0.86,
        roughness: 0.36,
        envMapIntensity: 0.8,
      });
      const shellMesh = new THREE.Mesh(shellGeo, shellMat);
      shellMesh.position.set(0, 0.02, -0.14);
      rootGroup.add(shellMesh);

      // 90 rising molten-gold arena embers
      const EMBER_COUNT = 90;
      const emberPositions = new Float32Array(EMBER_COUNT * 3);
      const emberSpeeds = new Float32Array(EMBER_COUNT);
      for (let i = 0; i < EMBER_COUNT; i++) {
        emberPositions[i * 3] = (Math.random() - 0.5) * 6.5;
        emberPositions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
        emberPositions[i * 3 + 2] = (Math.random() - 0.3) * 3.2;
        emberSpeeds[i] = 0.25 + Math.random() * 0.55;
      }
      emberGeo = new THREE.BufferGeometry();
      emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPositions, 3));
      emberMat = new THREE.PointsMaterial({
        color: 0xe29a21,
        size: 0.045,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const embers = new THREE.Points(emberGeo, emberMat);
      scene.add(embers);

      // Smooth 1.25s camera push-in to framed peak roar
      gsap.to(cameraZRef.current, {
        z: 4.35,
        duration: 1.25,
        ease: "expo.out",
      });

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
        pointer.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      };
      cleanupMouse.handler = onPointerMove;
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const onResize = () => {
        if (!renderer) return;
        const nw = window.innerWidth || 1440;
        const nh = window.innerHeight || 900;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      cleanupResize.handler = onResize;
      window.addEventListener("resize", onResize);

      const startMs = performance.now();
      const renderLoop = (now: number) => {
        if (disposed || !renderer || !lionGeo || !emberGeo) return;
        const t = (now - startMs) * 0.001;

        // Real-time roaring jaw & mane breathing displacement (no shakiness)
        const posAttr = lionGeo.attributes.position as THREE.BufferAttribute;
        const roarPulse = Math.sin(t * 2.1) * 0.5 + 0.5;
        for (let i = 0; i < posAttr.count; i++) {
          const bx = basePos[i * 3];
          const by = basePos[i * 3 + 1];
          const bz = basePos[i * 3 + 2];
          // Lower-center jaw flare & outer mane ripple
          const jawMask = Math.exp(-(bx * bx * 2.4 + Math.pow(by + 0.45, 2) * 3.2));
          const dist = Math.hypot(bx, by);
          const maneRipple = Math.sin(dist * 4.5 - t * 3.2) * 0.012 * Math.min(1, dist);
          posAttr.setZ(i, bz + jawMask * 0.055 * roarPulse + maneRipple);
        }
        posAttr.needsUpdate = true;

        // Animate gold embers rising slowly in 3D space
        const eAttr = emberGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < EMBER_COUNT; i++) {
          let ey = eAttr.getY(i) + emberSpeeds[i] * 0.011;
          let ex = eAttr.getX(i) + Math.sin(t * 1.4 + i) * 0.0022;
          if (ey > 2.6) {
            ey = -2.4;
            ex = (Math.random() - 0.5) * 6.5;
          }
          eAttr.setXY(i, ex, ey);
        }
        eAttr.needsUpdate = true;

        // Subtle pointer-responsive bronze bust angle & rim light sweep
        const targetRotY = pointer.x * 0.14;
        const targetRotX = -pointer.y * 0.08 + 0.02;
        rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
        rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

        goldKey.position.x = -2.8 + pointer.x * 2.2;
        goldKey.position.y = 2.2 + pointer.y * 1.3;
        jawEmber.intensity = 2.2 + roarPulse * 1.1;

        camera.position.z = cameraZRef.current.z;
        camera.position.y = divingRef.current ? -0.18 : -0.06;
        camera.lookAt(0, divingRef.current ? -0.22 : -0.04, 0);

        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(renderLoop);
      };

      rafId = window.requestAnimationFrame(renderLoop);
    } catch {
      setWebglFallback(true);
    }

    // Reveal the mouth portal CTA after crisp push-in peaks (~1.05s)
    const mouthTimer = window.setTimeout(() => {
      setMouthReady(true);
    }, 1050);

    return () => {
      disposed = true;
      window.clearTimeout(mouthTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (cleanupMouse.handler) window.removeEventListener("pointermove", cleanupMouse.handler);
      if (cleanupResize.handler) window.removeEventListener("resize", cleanupResize.handler);
      document.body.style.overflow = "";

      lionGeo?.dispose();
      lionMat?.dispose();
      shellGeo?.dispose();
      shellMat?.dispose();
      emberGeo?.dispose();
      emberMat?.dispose();
      textures.forEach((tex) => tex.dispose());
      envRT?.dispose();
      pmremGenerator?.dispose();
      if (renderer) {
        renderer.dispose();
        if (container && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [isOpen, onEnterComplete]);

  useEffect(() => {
    if (!mouthReady) return;
    if (shockRingRef.current) {
      gsap.fromTo(
        shockRingRef.current,
        { scale: 0.4, opacity: 0.85 },
        { scale: 2.8, opacity: 0, duration: 0.85, ease: "power2.out" }
      );
    }
    if (mouthCtaRef.current) {
      gsap.fromTo(
        mouthCtaRef.current,
        { opacity: 0, scale: 0.28, y: 10, filter: "blur(6px)" },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.52,
          ease: "back.out(1.4)",
        }
      );
    }
  }, [mouthReady]);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    setSoundEnabled(!nextMuted);
    if (!nextMuted) {
      playRoarImpact(true);
    }
  };

  const handleEnterDen = useCallback(() => {
    if (isEntering) return;
    setIsEntering(true);
    divingRef.current = true;
    playRoarImpact(true);

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        onEnterComplete();
      },
    });

    if (mouthCtaRef.current) {
      tl.to(mouthCtaRef.current, {
        scale: 1.45,
        opacity: 0,
        duration: 0.26,
        ease: "power2.in",
      });
    }

    // Push WebGL 3D camera straight through the roaring jaws
    tl.to(
      cameraZRef.current,
      {
        z: 0.55,
        duration: 0.95,
        ease: "expo.in",
      },
      0.04
    );

    // Smooth DOM scale lockstep zoom into the mouth portal
    if (stageRef.current) {
      tl.to(
        stageRef.current,
        {
          scale: 16,
          duration: 1.0,
          ease: "expo.in",
          transformOrigin: "50% 63%",
        },
        0.04
      );
    }

    if (flashRef.current) {
      tl.to(
        flashRef.current,
        { opacity: 0.58, duration: 0.38, ease: "power2.in" },
        0.46
      ).to(
        flashRef.current,
        { opacity: 0, duration: 0.42, ease: "power2.out" },
        0.84
      );
    }

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        { opacity: 0, duration: 0.52, ease: "power2.out" },
        0.78
      );
    }
  }, [isEntering, onEnterComplete]);

  const handleSkip = () => {
    if (isEntering) return;
    setIsEntering(true);
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
      onComplete: () => {
        document.body.style.overflow = "";
        onEnterComplete();
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      data-intro-portal="true"
      role="dialog"
      aria-modal="true"
      aria-label="Lion's Den Intro Portal"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#060607]"
    >
      {/* Top Bar Telemetry + Sound Toggle */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-8">
        <div className="font-mono-tech flex items-center gap-3 text-[11px] text-[#A6A8B0]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E29A21]" />
          <span>LION&apos;S DEN FIGHT CLUB // WEBGL ROAR</span>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          className="pointer-events-auto font-mono-tech flex min-h-[40px] cursor-pointer items-center gap-2 border border-[#2D3038] bg-[#0B0C0E]/85 px-3 py-1.5 text-[11px] text-[#F4F2EC] backdrop-blur-sm transition-colors hover:border-[#E29A21] hover:text-[#E29A21]"
          aria-label={isMuted ? "Unmute intro audio" : "Mute intro audio"}
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#E29A21]" />
          )}
          <span>{isMuted ? "SOUND OFF" : "SOUND ON"}</span>
        </button>
      </div>

      {/* Scaling WebGL Lion Portal Stage */}
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center will-change-transform"
      >
        <div className="relative h-full w-full overflow-hidden">
          {webglFallback && (
            <img
              src="/media/intro-poster.jpg"
              alt="Roaring Lion's Den bronze guardian"
              className="h-full w-full object-cover"
            />
          )}

          {/* Real-Time 60fps Three.js Roaring Bronze Lion Canvas (0 KB video download) */}
          <div
            ref={canvasHostRef}
            data-intro-webgl="true"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          />

          {/* Edge vignette around obsidian arena */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, transparent 34%, rgba(6,6,7,0.84) 76%, #060607 100%)",
            }}
          />

          {/* Shockwave Ring Pulse when roaring jaws peak */}
          <div
            ref={shockRingRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[63%] z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E29A21] opacity-0"
          />

          {/* Mouth Portal CTA centered inside the roaring jaws */}
          <div className="pointer-events-none absolute left-1/2 top-[63%] z-20 -translate-x-1/2 -translate-y-1/2">
            <button
              ref={mouthCtaRef}
              type="button"
              onClick={handleEnterDen}
              disabled={!mouthReady || isEntering}
              className={`group cursor-pointer whitespace-nowrap border border-[#E29A21]/90 bg-[#08090A]/90 px-5 py-2.5 backdrop-blur-md transition-colors duration-300 hover:border-[#F2AC33] hover:bg-[#E29A21] hover:text-[#08090A] focus-visible:outline-2 focus-visible:outline-[#E29A21] sm:px-7 sm:py-3 ${
                mouthReady ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
              }`}
              style={{
                boxShadow:
                  "0 0 36px rgba(226, 154, 33, 0.38), inset 0 0 18px rgba(226, 154, 33, 0.2)",
              }}
            >
              <span className="font-mono-tech flex items-center gap-2.5 text-xs font-medium tracking-[0.22em] text-[#F4F2EC] transition-colors group-hover:text-[#08090A] sm:text-sm">
                <span>ENTER THE DEN</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E29A21] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#08090A]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Golden Portal Flash during jaw dive */}
      <div
        ref={flashRef}
        className="pointer-events-none fixed inset-0 z-40 opacity-0"
        style={{
          background:
            "radial-gradient(circle at 50% 54%, rgba(226,154,33,0.95) 0%, rgba(184,125,43,0.5) 35%, rgba(8,9,10,0.98) 78%)",
        }}
      />

      {/* Bottom Controls */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-center justify-between px-5 py-5 sm:px-8">
        <p className="font-mono-tech text-[10px] text-[#888C96] sm:text-[11px]">
          {mouthReady
            ? "JAW PORTAL ARMED // CLICK ENTER THE DEN"
            : "AWAKENING THE PRIDE..."}
        </p>
        <button
          type="button"
          onClick={handleSkip}
          className="pointer-events-auto font-mono-tech inline-flex min-h-[44px] cursor-pointer items-center border border-[#2D3038] bg-[#0B0C0E]/85 px-4 py-2 text-[11px] text-[#A6A8B0] transition-colors hover:border-[#E29A21] hover:text-[#F4F2EC]"
        >
          SKIP INTRO →
        </button>
      </div>
    </div>
  );
}
