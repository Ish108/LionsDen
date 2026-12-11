"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import Lenis from "lenis";

interface LionStage3DProps {
  activeDisciplineAngleDeg: number;
  introActive: boolean;
}

interface AnchorPose {
  rotX: number;
  rotY: number;
  rotZ: number;
  forgeLight: number;
}

const ANCHOR_POSES: Record<string, AnchorPose> = {
  hero: {
    rotX: 0.03,
    rotY: 0.0,
    rotZ: 0.0,
    forgeLight: 0.0,
  },
  academy: {
    rotX: 0.05,
    rotY: -0.5,
    rotZ: -0.02,
    forgeLight: 2.3,
  },
  disciplines: {
    rotX: 0.02,
    rotY: 0.0,
    rotZ: 0.0,
    forgeLight: 0.45,
  },
  lineage: {
    rotX: 0.02,
    rotY: 0.0,
    rotZ: 0.0,
    forgeLight: 0.35,
  },
  timetable: {
    rotX: 0.05,
    rotY: 0.5,
    rotZ: 0.01,
    forgeLight: 0.75,
  },
  results: {
    rotX: 0.0,
    rotY: 0.0,
    rotZ: 0.0,
    forgeLight: 0.35,
  },
  membership: {
    rotX: 0.02,
    rotY: 0.0,
    rotZ: 0.0,
    forgeLight: 0.25,
  },
  trial: {
    rotX: 0.03,
    rotY: 0.04,
    rotZ: -0.061,
    forgeLight: 0.38,
  },
};

function smootherstep01(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

function remapCorridor(rawT: number): number {
  // Lock cleanly in the section's anchor placeholder through +/- 24% of midpoint,
  // then transform smoothly and classily to the next section without lingering drift.
  const start = 0.24;
  const end = 0.76;
  return smootherstep01((rawT - start) / (end - start));
}

function addCranialDomeCurvature(
  geometry: THREE.PlaneGeometry,
  planeSize: number,
  domeDepth = 0.28
) {
  const posAttr = geometry.attributes.position as THREE.BufferAttribute;
  const half = planeSize * 0.5;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const nx = x / half;
    const ny = y / half;
    const r2 = Math.min(1, nx * nx + ny * ny);
    const cranialCurve = (1 - r2) * domeDepth - domeDepth * 0.45;
    posAttr.setZ(i, posAttr.getZ(i) + cranialCurve);
  }
  posAttr.needsUpdate = true;
  geometry.computeVertexNormals();
}

export function LionStage3D({
  activeDisciplineAngleDeg,
  introActive,
}: LionStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const introActiveRef = useRef(introActive);
  const compassAngleRef = useRef(activeDisciplineAngleDeg);

  useEffect(() => {
    introActiveRef.current = introActive;
  }, [introActive]);

  useEffect(() => {
    compassAngleRef.current = activeDisciplineAngleDeg;
  }, [activeDisciplineAngleDeg]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    (
      window as unknown as { __lionsDenLenis?: Lenis }
    ).__lionsDenLenis = lenis;

    const scene = new THREE.Scene();
    const getSize = () => ({
      w: window.innerWidth || 1440,
      h: window.innerHeight || 900,
    });
    const { w: initW, h: initH } = getSize();

    const FOV_DEG = 36;
    const CAM_Z = 8.2;
    const VISIBLE_HEIGHT =
      2 * Math.tan((FOV_DEG * Math.PI) / 360) * CAM_Z;

    const camera = new THREE.PerspectiveCamera(
      FOV_DEG,
      initW / initH,
      0.1,
      40
    );
    camera.position.set(0, 0, CAM_Z);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    container.appendChild(renderer.domElement);

    // Subtle metallic studio environment for warm antique-bronze reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Arena volumetric studio lighting balanced to preserve rich golden crown bronze
    const ambient = new THREE.AmbientLight(0xd9cfc2, 0.42);
    scene.add(ambient);

    const overheadSpot = new THREE.SpotLight(
      0xffcc70,
      20,
      20,
      Math.PI / 4.5,
      0.78,
      1.35
    );
    overheadSpot.position.set(0.3, 6.8, 5.2);
    scene.add(overheadSpot);

    const goldKey = new THREE.DirectionalLight(0xe29a21, 1.95);
    goldKey.position.set(-4.0, 2.6, 5.4);
    scene.add(goldKey);

    const steelRim = new THREE.DirectionalLight(0x90acc8, 1.35);
    steelRim.position.set(4.8, 1.8, -2.5);
    scene.add(steelRim);

    const forgePointLight = new THREE.PointLight(0xff921c, 0, 7, 1.8);
    forgePointLight.position.set(0.95, -0.35, 1.3);
    scene.add(forgePointLight);

    // Master root group containing ONLY the decoupled sculpted fierce 3D Roaring Lion bust
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const texLoader = new THREE.TextureLoader();
    const roarAlbedoTex = texLoader.load("/textures/lion-roar-albedo.webp");
    roarAlbedoTex.colorSpace = THREE.SRGBColorSpace;
    const depthTex = texLoader.load("/textures/lion-depth.webp");
    const normalTex = texLoader.load("/textures/lion-normal.webp");
    const roughnessTex = texLoader.load("/textures/lion-roughness.webp");

    // 1. High-resolution sculpted front bronze mesh with genuine cranial curvature
    const PLANE_SIZE = 3.45;
    const LION_MANE_WORLD_DIAMETER = 2.48;
    const lionGeo = new THREE.PlaneGeometry(PLANE_SIZE, PLANE_SIZE, 160, 160);
    addCranialDomeCurvature(lionGeo, PLANE_SIZE, 0.3);

    const lionSolidMat = new THREE.MeshPhysicalMaterial({
      map: roarAlbedoTex,
      displacementMap: depthTex,
      displacementScale: 0.88,
      displacementBias: -0.14,
      normalMap: normalTex,
      normalScale: new THREE.Vector2(1.35, 1.35),
      roughnessMap: roughnessTex,
      roughness: 0.34,
      metalness: 0.84,
      clearcoat: 0.16,
      clearcoatRoughness: 0.34,
      envMapIntensity: 0.82,
      transparent: false,
      alphaTest: 0.32,
      side: THREE.DoubleSide,
    });
    const lionMesh = new THREE.Mesh(lionGeo, lionSolidMat);
    lionMesh.position.z = 0.06;
    rootGroup.add(lionMesh);

    // 2. Volumetric solid cast-bronze back cranial shell (gives 3/4 angles chunky metallic depth)
    const shellGeo = new THREE.SphereGeometry(0.92, 42, 32);
    shellGeo.scale(0.92, 1.04, 0.44);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b2714,
      metalness: 0.86,
      roughness: 0.36,
      clearcoat: 0.16,
      envMapIntensity: 0.8,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.position.set(0, 0.02, -0.12);
    rootGroup.add(shellMesh);

    const live = {
      wx: 0,
      wy: 0,
      scale: 0.72,
      rotX: 0.03,
      rotY: 0,
      rotZ: 0,
      forgeLight: 0,
      opacity: 0,
      initialized: false,
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (prefersReducedMotion || introActiveRef.current) return;
      pointerTargetRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTargetRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    const handleResize = () => {
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const measureTargetFromDOM = () => {
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const visibleWidth = VISIBLE_HEIGHT * (vw / vh);
      const refY = vh * 0.5;

      const anchorNodes = Array.from(
        document.querySelectorAll<HTMLElement>("[data-lion-anchor]")
      );

      interface MeasuredAnchor {
        id: string;
        wx: number;
        wy: number;
        fitScale: number;
        secMidY: number;
        pose: AnchorPose;
      }

      const anchors: MeasuredAnchor[] = [];
      for (const el of anchorNodes) {
        const rect = el.getBoundingClientRect();
        if (rect.width < 12 || rect.height < 12) continue;

        const id = el.dataset.lionAnchor || "hero";
        const scaleMult = parseFloat(el.dataset.lionScale || "1");
        const secEl = el.closest<HTMLElement>("[data-lion-section]");
        const secRect = secEl ? secEl.getBoundingClientRect() : rect;
        const secMidY = secRect.top + secRect.height * 0.5;

        const ndcX = ((rect.left + rect.width * 0.5) / vw) * 2 - 1;
        const ndcY = 1 - ((rect.top + rect.height * 0.5) / vh) * 2;
        const wx = ndcX * (visibleWidth * 0.5);
        const wy = ndcY * (VISIBLE_HEIGHT * 0.5);

        const boxWorldSize =
          (Math.min(rect.width, rect.height) / vh) * VISIBLE_HEIGHT;
        const fitScale = (boxWorldSize / LION_MANE_WORLD_DIAMETER) * scaleMult;

        anchors.push({
          id,
          wx,
          wy,
          fitScale,
          secMidY,
          pose: ANCHOR_POSES[id] || ANCHOR_POSES.hero,
        });
      }

      if (anchors.length === 0) {
        return {
          wx: 0,
          wy: 0,
          scale: 0.65,
          ...ANCHOR_POSES.hero,
          inFooterFade: 0,
        };
      }

      anchors.sort((a, b) => a.secMidY - b.secMidY);

      let a = anchors[0];
      let b = anchors[0];
      let corridorT = 0;

      if (refY <= anchors[0].secMidY) {
        a = anchors[0];
        b = anchors[0];
        corridorT = 0;
      } else if (refY >= anchors[anchors.length - 1].secMidY) {
        a = anchors[anchors.length - 1];
        b = anchors[anchors.length - 1];
        corridorT = 0;
      } else {
        for (let i = 0; i < anchors.length - 1; i++) {
          const cur = anchors[i];
          const nxt = anchors[i + 1];
          if (refY >= cur.secMidY && refY <= nxt.secMidY) {
            a = cur;
            b = nxt;
            const span = Math.max(1, nxt.secMidY - cur.secMidY);
            corridorT = remapCorridor((refY - cur.secMidY) / span);
            break;
          }
        }
      }

      const lerp = (u: number, v: number) => u + (v - u) * corridorT;

      const lastTrialSec = document.querySelector<HTMLElement>(
        '[data-lion-section="trial"]'
      );
      let inFooterFade = 1;
      if (lastTrialSec) {
        const trialRect = lastTrialSec.getBoundingClientRect();
        if (trialRect.bottom < vh * 0.42) {
          inFooterFade = Math.max(
            0,
            Math.min(1, (trialRect.bottom - vh * 0.14) / (vh * 0.28))
          );
        }
      }

      return {
        wx: lerp(a.wx, b.wx),
        wy: lerp(a.wy, b.wy),
        scale: lerp(a.fitScale, b.fitScale),
        rotX: lerp(a.pose.rotX, b.pose.rotX),
        rotY: lerp(a.pose.rotY, b.pose.rotY),
        rotZ: lerp(a.pose.rotZ, b.pose.rotZ),
        forgeLight: lerp(a.pose.forgeLight, b.pose.forgeLight),
        inFooterFade,
      };
    };

    let lastScrollY = window.scrollY || 0;
    let scrollVelocity = 0;

    const tick = (time: number) => {
      lenis.raf(time * 1000);

      const curScrollY = window.scrollY || 0;
      const instantVel = Math.min(2.2, Math.abs(curScrollY - lastScrollY) * 0.018);
      lastScrollY = curScrollY;
      scrollVelocity = scrollVelocity * 0.88 + instantVel * 0.12;

      const target = measureTargetFromDOM();
      const targetOpacity = introActiveRef.current ? 0 : target.inFooterFade;

      if (!live.initialized) {
        live.wx = target.wx;
        live.wy = target.wy;
        live.scale = target.scale;
        live.rotX = target.rotX;
        live.rotY = target.rotY;
        live.rotZ = target.rotZ;
        live.forgeLight = target.forgeLight;
        live.opacity = targetOpacity;
        live.initialized = true;
      } else {
        // Welded 1:1 DOM-anchor position tracking so Lion stays rock-solid in its placeholder
        live.wx = target.wx;
        live.wy = target.wy;
        live.scale = target.scale;

        const rotBlend = prefersReducedMotion ? 1 : 0.22;
        live.rotX += (target.rotX - live.rotX) * rotBlend;
        live.rotY += (target.rotY - live.rotY) * rotBlend;
        live.rotZ += (target.rotZ - live.rotZ) * rotBlend;
        live.forgeLight += (target.forgeLight - live.forgeLight) * rotBlend;
        live.opacity =
          !introActiveRef.current && target.inFooterFade >= 0.99
            ? 1
            : live.opacity + (targetOpacity - live.opacity) * 0.25;
      }

      // Rock-solid seated pose across all sections (fierce roaring bronze emblem consistent everywhere)
      rootGroup.position.set(live.wx, live.wy, 0);
      rootGroup.scale.setScalar(live.scale);
      rootGroup.rotation.set(live.rotX, live.rotY, live.rotZ);

      // Subtle bronze highlight shift across compass angle & pointer hover (light only, head stays steady)
      const rad = ((compassAngleRef.current - 90) * Math.PI) / 180;
      const ptrX = prefersReducedMotion ? 0 : pointerTargetRef.current.x * 1.45;
      const ptrY = prefersReducedMotion ? 0 : pointerTargetRef.current.y * 0.95;
      goldKey.position.set(
        -2.6 + Math.cos(rad) * 2.0 + ptrX,
        2.2 - Math.sin(rad) * 1.0 + ptrY,
        5.4
      );
      steelRim.position.set(4.8 - ptrX * 0.8, 1.8 - ptrY * 0.6, -2.5);

      rootGroup.visible = live.opacity > 0.03;
      container.style.opacity = String(live.opacity);
      const kineticBoost = prefersReducedMotion ? 0 : scrollVelocity * 0.65;
      forgePointLight.intensity = (live.forgeLight + kineticBoost) * live.opacity;
      forgePointLight.position.set(live.wx + 0.85 + ptrX * 0.35, live.wy - 0.35 + ptrY * 0.25, 1.4);
      overheadSpot.target.position.set(live.wx, live.wy, 0);
      overheadSpot.target.updateMatrixWorld();

      renderer.render(scene, camera);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      lenis.destroy();

      lionGeo.dispose();
      lionSolidMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();

      roarAlbedoTex.dispose();
      depthTex.dispose();
      normalTex.dispose();
      roughnessTex.dispose();

      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}

export default LionStage3D;
