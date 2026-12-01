"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface AmbientStageProps {
  accentColor: string;
}

/**
 * Intel Iris Xe–optimized Three.js 3D Hero & Ambient Backdrop:
 * - Orbital 3D luminous cinema/vinyl rings + 220 depth bokeh particles (4 draw calls total).
 * - Antialias disabled, DPR capped at 1.5, low-power WebGL context, silent probe,
 *   pointer parallax, reduced-motion awareness, and background-tab pause.
 */
export function AmbientStage({ accentColor }: AmbientStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetColorRef = useRef<THREE.Color>(new THREE.Color(accentColor));

  useEffect(() => {
    targetColorRef.current.set(accentColor);
  }, [accentColor]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Probe WebGL silently first so software/headless browsers never log WebGL errors.
    const probeCanvas = document.createElement("canvas");
    const hasWebGL = Boolean(
      probeCanvas.getContext("webgl2", { powerPreference: "low-power" }) ||
        probeCanvas.getContext("webgl", { powerPreference: "low-power" })
    );
    if (!hasWebGL) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 8.5);

    // 1. Orbital Cinema/Vinyl 3D Rings positioned in the opening hero focal zone
    const reelGroup = new THREE.Group();
    reelGroup.position.set(0, 0.75, -1.5);
    scene.add(reelGroup);

    const currentColor = new THREE.Color(targetColorRef.current);

    const ringOuterGeo = new THREE.TorusGeometry(2.65, 0.014, 12, 96);
    const ringOuterMat = new THREE.MeshBasicMaterial({
      color: currentColor,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.x = Math.PI * 0.38;
    reelGroup.add(ringOuter);

    const ringMidGeo = new THREE.TorusGeometry(2.05, 0.011, 12, 84);
    const ringMidMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
    });
    const ringMid = new THREE.Mesh(ringMidGeo, ringMidMat);
    ringMid.rotation.x = -Math.PI * 0.32;
    ringMid.rotation.y = Math.PI * 0.22;
    reelGroup.add(ringMid);

    const ringInnerGeo = new THREE.TorusGeometry(1.42, 0.009, 10, 72);
    const ringInnerMat = new THREE.MeshBasicMaterial({
      color: currentColor,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.y = Math.PI * 0.42;
    reelGroup.add(ringInner);

    // 2. Soft circular radial bokeh texture (32x32)
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.5)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    // 220 depth particles -> single GPU draw call
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 1.5;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.19,
      map: spriteTexture,
      color: currentColor,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    let frameId = 0;
    let isVisible = !document.hidden;
    let pointerX = 0;
    let pointerY = 0;
    const startTime = performance.now();

    function handlePointerMove(e: PointerEvent) {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      pointerY = -(e.clientY / window.innerHeight - 0.5) * 0.3;
    }

    function renderFrame(now: number) {
      if (!renderer || !isVisible) return;
      const t = (now - startTime) * 0.00035;

      ringOuter.rotation.z = t * 0.65;
      ringOuter.rotation.y = Math.sin(t * 0.5) * 0.25;

      ringMid.rotation.z = -t * 0.52;
      ringMid.rotation.x = -Math.PI * 0.32 + Math.cos(t * 0.4) * 0.14;

      ringInner.rotation.x = t * 0.85;
      ringInner.rotation.z = -t * 0.4;

      points.rotation.y = t * 0.25;
      points.rotation.x = Math.sin(t * 0.35) * 0.06;

      // Smooth pointer parallax + accent color interpolation
      camera.position.x += (pointerX - camera.position.x) * 0.035;
      camera.position.y += (pointerY - camera.position.y) * 0.035;
      camera.lookAt(0, 0.2, -1.5);

      ringOuterMat.color.lerp(targetColorRef.current, 0.04);
      ringInnerMat.color.lerp(targetColorRef.current, 0.04);
      pointsMat.color.lerp(targetColorRef.current, 0.04);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    }

    function handleResize() {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    }

    function handleVisibilityChange() {
      isVisible = !document.hidden;
      if (isVisible && !prefersReducedMotion) {
        frameId = window.requestAnimationFrame(renderFrame);
      } else if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      ringOuterGeo.dispose();
      ringOuterMat.dispose();
      ringMidGeo.dispose();
      ringMidMat.dispose();
      ringInnerGeo.dispose();
      ringInnerMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      spriteTexture.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Pure CSS Cupertino radial aura */}
      <div
        className="absolute -top-48 left-1/2 h-[560px] w-[920px] -translate-x-1/2 rounded-full opacity-25 blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: accentColor }}
      />
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
}
