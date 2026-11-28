'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
export default function Scene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 5;
    const geometry = new THREE.IcosahedronGeometry(1.45, 2);
    const material = new THREE.MeshBasicMaterial({ color: 0x769bdb, wireframe: true, transparent: true, opacity: 0.55 });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    element.appendChild(renderer.domElement);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = element;
      if (!w || !h) return;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(resize); observer.observe(element); resize();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) renderer.setAnimationLoop(() => { mesh.rotation.y += 0.003; mesh.rotation.x += 0.001; renderer.render(scene, camera); });
    return () => { observer.disconnect(); renderer.setAnimationLoop(null); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div className="scene" ref={host} aria-hidden="true" />;
}
