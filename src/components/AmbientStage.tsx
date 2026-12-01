"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface AmbientStageProps {
  accentColor: string;
}

/**
 * Music-themed Three.js WebGL Stage tuned for Intel Iris Xe:
 * - Tilted 3D vinyl record grooves slowly spinning in perspective
 * - Live undulating 3D harmonic audio waveform ribbon
 * - Soft floating studio dust particles
 * - Antialias off, DPR capped <= 1.5, low-power WebGL, silent capability probe,
 *   pointer parallax, reduced-motion respect, and visibility pause.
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
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.3, 9.2);

    const currentColor = new THREE.Color(targetColorRef.current);
    const disposables: Array<{ dispose: () => void }> = [];

    // 1. 3D Vinyl Platter & Micro-Grooves
    const vinylGroup = new THREE.Group();
    vinylGroup.position.set(0, 0.65, -2.0);
    vinylGroup.rotation.x = -Math.PI * 0.36;
    vinylGroup.rotation.y = Math.PI * 0.08;
    scene.add(vinylGroup);

    const grooveRadii = [
      { inner: 0.72, outer: 0.75, opacity: 0.42, tinted: true },
      { inner: 1.15, outer: 1.165, opacity: 0.14, tinted: false },
      { inner: 1.58, outer: 1.595, opacity: 0.18, tinted: false },
      { inner: 2.04, outer: 2.055, opacity: 0.14, tinted: false },
      { inner: 2.48, outer: 2.51, opacity: 0.3, tinted: true },
    ];

    const tintedRingMats: THREE.MeshBasicMaterial[] = [];

    for (const groove of grooveRadii) {
      const geo = new THREE.RingGeometry(groove.inner, groove.outer, 88);
      const mat = new THREE.MeshBasicMaterial({
        color: groove.tinted ? currentColor : 0xffffff,
        transparent: true,
        opacity: groove.opacity,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(geo, mat);
      vinylGroup.add(mesh);
      disposables.push(geo, mat);
      if (groove.tinted) tintedRingMats.push(mat);
    }

    // Subtle tone-arm / radial index ticks on the vinyl disc
    const tickPoints = new Float32Array([
      0.8, 0, 0.01,
      2.46, 0, 0.01,
      -0.8, 0, 0.01,
      -2.46, 0, 0.01,
    ]);
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute("position", new THREE.BufferAttribute(tickPoints, 3));
    const tickMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
    });
    const tickLines = new THREE.LineSegments(tickGeo, tickMat);
    vinylGroup.add(tickLines);
    disposables.push(tickGeo, tickMat);

    // 2. Live 3D Harmonic Audio Waveform Ribbon across lower stage
    const waveSegments = 96;
    const wavePositions = new Float32Array(waveSegments * 3);
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePositions, 3));
    const waveMat = new THREE.LineBasicMaterial({
      color: currentColor,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });
    const waveLine = new THREE.Line(waveGeo, waveMat);
    waveLine.position.set(0, -1.65, -1.2);
    scene.add(waveLine);
    disposables.push(waveGeo, waveMat);

    // 3. Soft studio dust bokeh sprite
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.45)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.16,
      map: spriteTexture,
      color: currentColor,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);
    disposables.push(pointsGeo, pointsMat, spriteTexture);

    let frameId = 0;
    let isVisible = !document.hidden;
    let pointerX = 0;
    let pointerY = 0;
    const startTime = performance.now();

    function updateWaveform(t: number) {
      const attr = waveGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < waveSegments; i++) {
        const u = i / (waveSegments - 1);
        const x = (u - 0.5) * 14;
        const envelope = Math.sin(u * Math.PI);
        const y =
          (Math.sin(u * 14 + t * 2.4) * 0.28 +
            Math.cos(u * 27 - t * 1.7) * 0.12) *
          envelope;
        const z = Math.sin(u * 8 + t) * 0.35;
        attr.setXYZ(i, x, y, z);
      }
      attr.needsUpdate = true;
    }

    updateWaveform(0);

    function handlePointerMove(e: PointerEvent) {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      pointerY = -(e.clientY / window.innerHeight - 0.5) * 0.32;
    }

    function renderFrame(now: number) {
      if (!renderer || !isVisible) return;
      const t = (now - startTime) * 0.00075;

      // Smooth 33 RPM turntable-inspired rotation
      vinylGroup.rotation.z = -t * 0.45;
      updateWaveform(t);
      points.rotation.y = t * 0.12;

      camera.position.x += (pointerX - camera.position.x) * 0.035;
      camera.position.y += (0.3 + pointerY - camera.position.y) * 0.035;
      camera.lookAt(0, 0, -1.8);

      for (const mat of tintedRingMats) {
        mat.color.lerp(targetColorRef.current, 0.04);
      }
      waveMat.color.lerp(targetColorRef.current, 0.04);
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
      for (const d of disposables) d.dispose();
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
      <div
        className="absolute -top-48 left-1/2 h-[560px] w-[920px] -translate-x-1/2 rounded-full opacity-25 blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: accentColor }}
      />
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
}
