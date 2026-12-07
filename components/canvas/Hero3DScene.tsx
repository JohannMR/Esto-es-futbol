"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./Hero3DScene.module.css";

interface Hero3DSceneProps {
  progressRef: React.MutableRefObject<number>;
  pulseTriggerRef: React.MutableRefObject<number>;
}

export default function Hero3DScene({
  progressRef,
  pulseTriggerRef,
}: Hero3DSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050811, 0.017);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 160);
    camera.position.set(0, 2.2, 13);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    // 1. Holographic Football Pitch in Perspective
    const pitchGroup = new THREE.Group();
    pitchGroup.position.set(0, -3.6, -24);

    // Subtle grass-tinted digital grid
    const grid = new THREE.GridHelper(90, 45, 0x0047ff, 0x0b3b24);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.28;
    pitchGroup.add(grid);

    // Luminous pitch markings (sidelines, halfway, center circle, penalty boxes)
    const lineMatCyan = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.72,
    });
    const lineMatBlue = new THREE.LineBasicMaterial({
      color: 0x0047ff,
      transparent: true,
      opacity: 0.85,
    });

    const addRect = (
      w: number,
      d: number,
      zOffset: number,
      mat: THREE.LineBasicMaterial
    ) => {
      const hw = w / 2;
      const hd = d / 2;
      const pts = [
        new THREE.Vector3(-hw, 0.03, zOffset - hd),
        new THREE.Vector3(hw, 0.03, zOffset - hd),
        new THREE.Vector3(hw, 0.03, zOffset + hd),
        new THREE.Vector3(-hw, 0.03, zOffset + hd),
        new THREE.Vector3(-hw, 0.03, zOffset - hd),
      ];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      pitchGroup.add(new THREE.Line(geo, mat));
    };

    // Outer pitch
    addRect(36, 64, 0, lineMatCyan);
    // Penalty boxes
    addRect(18, 10, -27, lineMatBlue);
    addRect(18, 10, 27, lineMatBlue);

    // Halfway line
    const halfGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-18, 0.03, 0),
      new THREE.Vector3(18, 0.03, 0),
    ]);
    pitchGroup.add(new THREE.Line(halfGeo, lineMatCyan));

    // Center circle
    const circlePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      circlePts.push(new THREE.Vector3(Math.cos(a) * 5.2, 0.03, Math.sin(a) * 5.2));
    }
    pitchGroup.add(
      new THREE.Line(new THREE.BufferGeometry().setFromPoints(circlePts), lineMatCyan)
    );
    scene.add(pitchGroup);

    // 2. Central Geodesic 3D Ball (Icosahedron + Energy Core + Tactical Rings)
    const ballGroup = new THREE.Group();
    ballGroup.position.set(0, 0.4, -7.5);

    const outerGeo = new THREE.IcosahedronGeometry(3.15, 2);
    const outerWire = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const outerMesh = new THREE.LineSegments(outerWire, outerMat);
    ballGroup.add(outerMesh);

    const coreGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0047ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    ballGroup.add(coreMesh);

    const ringGeo = new THREE.TorusGeometry(4.2, 0.025, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI * 0.38;
    ballGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.8, 0.018, 8, 96),
      new THREE.MeshBasicMaterial({
        color: 0x0047ff,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
      })
    );
    ring2.rotation.y = Math.PI * 0.32;
    ring2.rotation.x = -Math.PI * 0.25;
    ballGroup.add(ring2);

    scene.add(ballGroup);

    // 3. Kickoff Pulse Shockwave Ring
    const pulseGeo = new THREE.RingGeometry(0.6, 0.95, 64);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
    pulseMesh.rotation.x = -Math.PI / 2;
    pulseMesh.position.set(0, -3.52, -7.5);
    scene.add(pulseMesh);

    // 4. Volumetric Stadium Floodlight Beams
    const beamGeo = new THREE.ConeGeometry(7, 28, 24, 1, true);
    const beamMatLeft = new THREE.MeshBasicMaterial({
      color: 0x0047ff,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const beamLeft = new THREE.Mesh(beamGeo, beamMatLeft);
    beamLeft.position.set(-14, 10, -16);
    beamLeft.rotation.z = -0.52;
    beamLeft.rotation.x = 0.25;
    scene.add(beamLeft);

    const beamMatRight = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.055,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const beamRight = new THREE.Mesh(beamGeo, beamMatRight);
    beamRight.position.set(14, 10, -16);
    beamRight.rotation.z = 0.52;
    beamRight.rotation.x = 0.25;
    scene.add(beamRight);

    // 5. Volumetric Particles
    const particleCount = isCoarsePointer ? 220 : 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x00d4ff);
    const cBlue = new THREE.Color(0x0047ff);
    const cWhite = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 20;
      positions[i * 3 + 2] = -Math.random() * 55 + 8;

      const pick = Math.random();
      const col = pick < 0.45 ? cCyan : pick < 0.85 ? cBlue : cWhite;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isCoarsePointer ? 0.14 : 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const scrollProgress = progressRef.current || 0;

      // Smooth pointer interpolation
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

      // Kickoff pulse check (1.5s duration)
      const timeSincePulse = (performance.now() - pulseTriggerRef.current) / 1000;
      const pulseActive = pulseTriggerRef.current > 0 && timeSincePulse >= 0 && timeSincePulse < 1.5;
      const pulseFactor = pulseActive ? 1 - timeSincePulse / 1.5 : 0;

      if (pulseActive) {
        const scale = 1 + timeSincePulse * 24;
        pulseMesh.scale.set(scale, scale, 1);
        pulseMat.opacity = Math.max(0, (1 - timeSincePulse / 1.5) * 0.85);
      } else {
        pulseMat.opacity = 0;
      }

      // Ball rotation & pointer chase
      const speedBoost = 1 + scrollProgress * 3.5 + pulseFactor * 4.5;
      outerMesh.rotation.y += dt * 0.22 * speedBoost;
      outerMesh.rotation.x += dt * 0.11 * speedBoost;
      coreMesh.rotation.y -= dt * 0.35 * speedBoost;
      ring1.rotation.z += dt * 0.28 * speedBoost;
      ring2.rotation.z -= dt * 0.22 * speedBoost;

      ballGroup.rotation.y = currentPointer.x * 0.32;
      ballGroup.rotation.x = currentPointer.y * 0.2;
      ballGroup.position.y = 0.4 + Math.sin(elapsed * 1.1) * 0.18;

      // Floodlights react to pointer
      beamLeft.rotation.z = -0.52 + currentPointer.x * 0.12;
      beamRight.rotation.z = 0.52 + currentPointer.x * 0.12;

      // Particles drift forward
      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      const pSpeed = dt * (1.8 + scrollProgress * 12 + pulseFactor * 14);
      for (let i = 0; i < particleCount; i++) {
        let z = posAttr.getZ(i) + pSpeed;
        if (z > 10) z = -47;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;

      // Camera advances into the portal on scroll
      camera.position.z = 13 - scrollProgress * 19;
      camera.position.x = currentPointer.x * 0.85;
      camera.position.y = 2.2 + currentPointer.y * 0.45 - scrollProgress * 1.4;
      camera.lookAt(0, 0.2, -12);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, pulseTriggerRef]);

  return <div ref={hostRef} className={styles.canvasHost} aria-hidden="true" />;
}
