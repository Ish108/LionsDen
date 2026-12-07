"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, label, [role="button"], [tabindex]:not([tabindex="-1"])';

export default function LionClawCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointerMq.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("claw-cursor-active");

    let posX = -120;
    let posY = -120;
    let isVisible = false;
    let isPressed = false;
    let isHoverInteractive = false;

    const applyTransform = () => {
      const el = cursorRef.current;
      if (!el) return;
      el.style.opacity = isVisible ? "1" : "0";
      const scale = isPressed ? 0.9 : isHoverInteractive ? 1.12 : 1;
      const rot = isPressed ? -14 : isHoverInteractive ? -4 : 0;
      el.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${rot}deg) scale(${scale})`;
      el.style.filter = isHoverInteractive
        ? "drop-shadow(0 0 10px rgba(226, 154, 33, 0.55)) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.75))"
        : "drop-shadow(0 4px 10px rgba(0, 0, 0, 0.75))";
    };

    const handlePointerMove = (e: PointerEvent) => {
      posX = e.clientX;
      posY = e.clientY;
      isVisible = true;
      const target = e.target instanceof Element ? e.target : null;
      isHoverInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      applyTransform();
    };

    const handlePointerDown = () => {
      isPressed = true;
      applyTransform();
    };

    const handlePointerUp = () => {
      isPressed = false;
      applyTransform();
    };

    const handlePointerLeave = () => {
      isVisible = false;
      applyTransform();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      document.documentElement.classList.remove("claw-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] origin-top-left transition-[filter] duration-150 will-change-transform"
      style={{
        width: 40,
        height: 40,
        opacity: 0,
        transform: "translate3d(-120px, -120px, 0)",
      }}
    >
      <img
        src="/cursors/lion-claw.png"
        alt=""
        width={40}
        height={40}
        draggable={false}
        className="h-full w-full select-none object-contain"
      />
    </div>
  );
}
