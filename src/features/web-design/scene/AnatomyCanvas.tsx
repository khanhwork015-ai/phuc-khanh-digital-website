"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { AnatomyLayerKey } from "@/messages/types";

interface AnatomyCanvasProps {
  activeLayer: AnatomyLayerKey;
  onReady: () => void;
  onFail: () => void;
}

export function AnatomyCanvas({ activeLayer, onReady, onFail }: AnatomyCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeLayerRef = useRef<AnatomyLayerKey>(activeLayer);

  useEffect(() => {
    activeLayerRef.current = activeLayer;
  }, [activeLayer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      onFail();
      return;
    }

    const initialWidth = Math.max(container.clientWidth, 320);
    const initialHeight = Math.max(container.clientHeight, 240);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(initialWidth, initialHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0.15, 5.2);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe6a3, 1.8);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe9be57, 1.1);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(0.14, -0.22, 0);
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    const desktopBaseGeo = new THREE.BoxGeometry(3.8, 2.35, 0.08);
    const desktopBaseMat = new THREE.MeshStandardMaterial({
      color: 0x111113,
      roughness: 0.45,
      metalness: 0.35
    });
    const desktopBase = new THREE.Mesh(desktopBaseGeo, desktopBaseMat);
    desktopBase.position.set(-0.28, 0, -0.35);

    const desktopEdgeGeo = new THREE.EdgesGeometry(desktopBaseGeo);
    const desktopEdgeMat = new THREE.LineBasicMaterial({
      color: 0xe9be57,
      transparent: true,
      opacity: 0.42
    });
    desktopBase.add(new THREE.LineSegments(desktopEdgeGeo, desktopEdgeMat));
    rootGroup.add(desktopBase);
    disposables.push(desktopBaseGeo, desktopBaseMat, desktopEdgeGeo, desktopEdgeMat);

    const structureGroup = new THREE.Group();
    const headerBarGeo = new THREE.BoxGeometry(3.35, 0.22, 0.04);
    const headerBarMat = new THREE.MeshStandardMaterial({
      color: 0x1d1d22,
      roughness: 0.4,
      metalness: 0.2
    });
    const headerBar = new THREE.Mesh(headerBarGeo, headerBarMat);
    headerBar.position.set(-0.28, 0.85, 0.05);

    const colLeftGeo = new THREE.BoxGeometry(1.95, 1.25, 0.04);
    const colLeftMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.5,
      metalness: 0.25,
      transparent: true,
      opacity: 0.92
    });
    const colLeft = new THREE.Mesh(colLeftGeo, colLeftMat);
    colLeft.position.set(-0.98, -0.05, 0.06);

    const colLeftEdgeGeo = new THREE.EdgesGeometry(colLeftGeo);
    const colLeftEdgeMat = new THREE.LineBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.35
    });
    colLeft.add(new THREE.LineSegments(colLeftEdgeGeo, colLeftEdgeMat));

    const colRightGeo = new THREE.BoxGeometry(1.22, 1.25, 0.04);
    const colRight = new THREE.Mesh(colRightGeo, colLeftMat);
    colRight.position.set(0.78, -0.05, 0.06);

    structureGroup.add(headerBar, colLeft, colRight);
    rootGroup.add(structureGroup);
    disposables.push(
      headerBarGeo,
      headerBarMat,
      colLeftGeo,
      colLeftMat,
      colLeftEdgeGeo,
      colLeftEdgeMat,
      colRightGeo
    );

    const conversionGroup = new THREE.Group();
    const ctaPlaneGeo = new THREE.BoxGeometry(1.42, 0.34, 0.06);
    const ctaPlaneMat = new THREE.MeshStandardMaterial({
      color: 0xe9be57,
      roughness: 0.28,
      metalness: 0.55
    });
    const ctaPlane = new THREE.Mesh(ctaPlaneGeo, ctaPlaneMat);
    ctaPlane.position.set(-1.24, -0.35, 0.34);

    const proofBadgeGeo = new THREE.BoxGeometry(1.12, 0.54, 0.05);
    const proofBadgeMat = new THREE.MeshStandardMaterial({
      color: 0x222019,
      roughness: 0.4,
      metalness: 0.35
    });
    const proofBadge = new THREE.Mesh(proofBadgeGeo, proofBadgeMat);
    proofBadge.position.set(0.78, 0.14, 0.38);

    const proofEdgeGeo = new THREE.EdgesGeometry(proofBadgeGeo);
    const proofEdgeMat = new THREE.LineBasicMaterial({
      color: 0xe9be57,
      transparent: true,
      opacity: 0.72
    });
    proofBadge.add(new THREE.LineSegments(proofEdgeGeo, proofEdgeMat));

    conversionGroup.add(ctaPlane, proofBadge);
    rootGroup.add(conversionGroup);
    disposables.push(
      ctaPlaneGeo,
      ctaPlaneMat,
      proofBadgeGeo,
      proofBadgeMat,
      proofEdgeGeo,
      proofEdgeMat
    );

    const mobileGroup = new THREE.Group();
    const phoneBodyGeo = new THREE.BoxGeometry(1.06, 1.96, 0.09);
    const phoneBodyMat = new THREE.MeshStandardMaterial({
      color: 0x111113,
      roughness: 0.35,
      metalness: 0.45
    });
    const phoneBody = new THREE.Mesh(phoneBodyGeo, phoneBodyMat);

    const phoneEdgeGeo = new THREE.EdgesGeometry(phoneBodyGeo);
    const phoneEdgeMat = new THREE.LineBasicMaterial({
      color: 0xe9be57,
      transparent: true,
      opacity: 0.85
    });
    phoneBody.add(new THREE.LineSegments(phoneEdgeGeo, phoneEdgeMat));

    const phoneCtaGeo = new THREE.BoxGeometry(0.76, 0.22, 0.03);
    const phoneCta = new THREE.Mesh(phoneCtaGeo, ctaPlaneMat);
    phoneCta.position.set(0, -0.42, 0.06);

    const phoneCardGeo = new THREE.BoxGeometry(0.76, 0.56, 0.025);
    const phoneCard = new THREE.Mesh(phoneCardGeo, colLeftMat);
    phoneCard.position.set(0, 0.24, 0.055);

    mobileGroup.add(phoneBody, phoneCta, phoneCard);
    mobileGroup.position.set(1.62, -0.22, 0.68);
    rootGroup.add(mobileGroup);
    disposables.push(
      phoneBodyGeo,
      phoneBodyMat,
      phoneEdgeGeo,
      phoneEdgeMat,
      phoneCtaGeo,
      phoneCardGeo
    );

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onFail();
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener("pointermove", handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      const w = Math.max(entry.contentRect.width, 280);
      const h = Math.max(entry.contentRect.height, 210);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isInView = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let disposed = false;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      if (disposed) {
        return;
      }
      rafId = window.requestAnimationFrame(animate);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isInView || !isTabVisible) {
        return;
      }

      elapsed += dt;
      const layer = activeLayerRef.current;

      const targetRotY = (layer === "mobile" ? -0.34 : layer === "conversion" ? -0.14 : -0.22) + pointerX * 0.14;
      const targetRotX = (layer === "structure" ? 0.2 : 0.12) - pointerY * 0.09;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

      const structureTargetZ = layer === "structure" ? 0.28 : 0.04;
      const conversionTargetZ = layer === "conversion" ? 0.56 : 0.16;
      const mobileTargetZ = layer === "mobile" ? 0.96 : 0.58;
      const mobileTargetX = layer === "mobile" ? 1.24 : 1.62;

      structureGroup.position.z += (structureTargetZ - structureGroup.position.z) * 0.08;
      conversionGroup.position.z += (conversionTargetZ - conversionGroup.position.z) * 0.08;
      mobileGroup.position.z += (mobileTargetZ - mobileGroup.position.z) * 0.08;
      mobileGroup.position.x += (mobileTargetX - mobileGroup.position.x) * 0.08;
      mobileGroup.position.y = -0.22 + Math.sin(elapsed * 1.4) * 0.035;

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    onReady();
    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      container.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFail, onReady]);

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
