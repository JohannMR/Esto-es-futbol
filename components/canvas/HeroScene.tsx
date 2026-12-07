"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import styles from "./HeroScene.module.css";

type HeroSceneProps = {
  progressRef: RefObject<number>;
};

const INK = 0x050811;
const ELECTRIC = 0x0047ff;
const CYAN = 0x00d4ff;
const SKY = 0x5ee7ff;

const beamVertex = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const beamFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying vec2 vUv;

  void main() {
    float top = pow(clamp(vUv.y, 0.0, 1.0), 2.4);
    float ground = smoothstep(0.22, 0.0, vUv.y);
    float alpha = top * 0.13 + ground * 0.05;
    gl_FragColor = vec4(uColor, alpha * uOpacity);
  }
`;

function makeGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255, 255, 255, 0.9)");
    gradient.addColorStop(0.18, "rgba(94, 231, 255, 0.55)");
    gradient.addColorStop(0.48, "rgba(0, 212, 255, 0.18)");
    gradient.addColorStop(1, "rgba(0, 71, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makePitchTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#06141c";
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 14; i += 1) {
      ctx.fillStyle =
        i % 2 === 0
          ? "rgba(0, 212, 255, 0.035)"
          : "rgba(0, 71, 255, 0.028)";
      ctx.fillRect(0, (height / 14) * i, width, height / 14);
    }

    const margin = 26;
    ctx.strokeStyle = "rgba(196, 244, 255, 0.62)";
    ctx.lineWidth = 3;
    ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2);

    ctx.beginPath();
    ctx.moveTo(margin, height / 2);
    ctx.lineTo(width - margin, height / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 82, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(196, 244, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 5, 0, Math.PI * 2);
    ctx.fill();

    const boxWidth = 282;
    const boxHeight = 148;
    const goalWidth = 152;
    const goalHeight = 58;

    ctx.strokeStyle = "rgba(196, 244, 255, 0.52)";
    ctx.lineWidth = 2.5;

    ctx.strokeRect((width - boxWidth) / 2, margin, boxWidth, boxHeight);
    ctx.strokeRect(
      (width - boxWidth) / 2,
      height - margin - boxHeight,
      boxWidth,
      boxHeight,
    );
    ctx.strokeRect((width - goalWidth) / 2, margin, goalWidth, goalHeight);
    ctx.strokeRect(
      (width - goalWidth) / 2,
      height - margin - goalHeight,
      goalWidth,
      goalHeight,
    );

    ctx.fillStyle = "rgba(196, 244, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(width / 2, margin + 108, 4, 0, Math.PI * 2);
    ctx.arc(width / 2, height - margin - 108, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(0, 212, 255, 0.2)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 42; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 18, y + Math.random() * 10);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

function ellipsePoints(
  radiusX: number,
  radiusZ: number,
  y: number,
  centerZ: number,
  segments: number,
) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radiusX,
        y,
        centerZ + Math.sin(angle) * radiusZ,
      ),
    );
  }
  return points;
}

export default function HeroScene({ progressRef }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = motionQuery.matches;
    const compact =
      window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(INK);
    const fog = new THREE.FogExp2(INK, compact ? 0.021 : 0.016);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(57, width / height, 0.1, 260);
    camera.position.set(0, 1.2, 14);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !compact,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(INK, 1);
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);

    const textures: THREE.Texture[] = [];

    const glowTexture = makeGlowTexture();
    const pitchTexture = makePitchTexture();
    pitchTexture.anisotropy = Math.min(
      8,
      renderer.capabilities.getMaxAnisotropy(),
    );
    textures.push(glowTexture, pitchTexture);

    const pitchMaterial = new THREE.MeshBasicMaterial({
      map: pitchTexture,
      color: 0x9fd8e8,
      transparent: false,
      depthWrite: true,
    });
    const pitch = new THREE.Mesh(
      new THREE.PlaneGeometry(84, 168),
      pitchMaterial,
    );
    pitch.rotation.x = -Math.PI / 2;
    pitch.position.set(0, -3.2, -52);
    scene.add(pitch);

    const crowdCenterZ = -36;

    const rimMaterial = new THREE.LineBasicMaterial({
      color: ELECTRIC,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const rimUpper = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        ellipsePoints(28.5, 41.5, 8.4, crowdCenterZ, 96),
      ),
      rimMaterial,
    );
    const rimLower = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        ellipsePoints(27, 39.5, 2.6, crowdCenterZ, 96),
      ),
      rimMaterial,
    );
    const rimField = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        ellipsePoints(25.2, 37.2, -2.4, crowdCenterZ, 96),
      ),
      new THREE.LineBasicMaterial({
        color: CYAN,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    scene.add(rimUpper, rimLower, rimField);

    // Floating luminous stadium depth motes (soft bokeh orbs drifting in floodlight air)
    const moteCount = compact ? 70 : 140;
    const motePositions = new Float32Array(moteCount * 3);
    const moteSpeeds = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i += 1) {
      motePositions[i * 3] = (Math.random() - 0.5) * 46;
      motePositions[i * 3 + 1] = -2 + Math.random() * 16;
      motePositions[i * 3 + 2] = -60 + Math.random() * 72;
      moteSpeeds[i] = 0.25 + Math.random() * 0.55;
    }
    const moteGeometry = new THREE.BufferGeometry();
    moteGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(motePositions, 3),
    );
    const moteMaterial = new THREE.PointsMaterial({
      map: glowTexture,
      color: CYAN,
      size: compact ? 0.55 : 0.42,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeometry, moteMaterial);
    scene.add(motes);

    const polePositions: number[] = [];
    for (let i = 0; i < 24; i += 1) {
      const angle = (i / 24) * Math.PI * 2;
      const x = Math.cos(angle) * 28;
      const z = crowdCenterZ + Math.sin(angle) * 40.5;
      polePositions.push(x, 2.6, z, x, 8.4, z);
    }

    const poleGeometry = new THREE.BufferGeometry();
    poleGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(polePositions, 3),
    );
    const poleMaterial = new THREE.LineBasicMaterial({
      color: SKY,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
    });
    scene.add(new THREE.LineSegments(poleGeometry, poleMaterial));

    const beamGeometry = new THREE.ConeGeometry(5.6, 27, 26, 1, true);
    const beamMaterial = new THREE.ShaderMaterial({
      vertexShader: beamVertex,
      fragmentShader: beamFragment,
      uniforms: {
        uColor: { value: new THREE.Color(CYAN) },
        uOpacity: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    const beamGlowMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: CYAN,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const beams: {
      group: THREE.Group;
      baseZ: number;
      baseX: number;
      phase: number;
      glow: THREE.Sprite;
    }[] = [];

    const beamConfig = [
      { x: -18, z: -24, tilt: -0.12, phase: 0 },
      { x: -6, z: -38, tilt: -0.04, phase: 1.4 },
      { x: 6, z: -38, tilt: 0.04, phase: 2.6 },
      { x: 18, z: -24, tilt: 0.12, phase: 3.9 },
    ];

    beamConfig.forEach((config) => {
      const group = new THREE.Group();
      group.position.set(config.x, 10.6, config.z);
      group.rotation.z = config.tilt;
      group.rotation.x = 0.1;

      const cone = new THREE.Mesh(beamGeometry, beamMaterial);
      group.add(cone);

      const glow = new THREE.Sprite(beamGlowMaterial);
      glow.position.set(0, 13.5, 0);
      glow.scale.setScalar(3.2);
      group.add(glow);

      scene.add(group);
      beams.push({
        group,
        baseZ: config.tilt,
        baseX: 0.1,
        phase: config.phase,
        glow,
      });
    });

    const hazeMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: ELECTRIC,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const hazeSprites: THREE.Sprite[] = [];
    const hazeConfig = [
      { x: -26, y: 2, z: -64, sx: 32, sy: 13, o: 0.08 },
      { x: 25, y: 1.2, z: -58, sx: 28, sy: 11, o: 0.07 },
      { x: 0, y: 2.6, z: -84, sx: 46, sy: 16, o: 0.1 },
      { x: -10, y: 0.6, z: -46, sx: 20, sy: 8, o: 0.05 },
      { x: 12, y: 0.4, z: -42, sx: 22, sy: 9, o: 0.05 },
    ];

    hazeConfig.forEach((config) => {
      const material = hazeMaterial.clone();
      material.opacity = config.o;
      const sprite = new THREE.Sprite(material);
      sprite.position.set(config.x, config.y, config.z);
      sprite.scale.set(config.sx, config.sy, 1);
      scene.add(sprite);
      hazeSprites.push(sprite);
    });

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerSmooth = new THREE.Vector2(0, 0);

    const handlePointer = (event: PointerEvent) => {
      pointerTarget.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -((event.clientY / window.innerHeight) * 2 - 1),
      );
    };

    const handleTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      pointerTarget.set(
        (touch.clientX / window.innerWidth) * 2 - 1,
        -((touch.clientY / window.innerHeight) * 2 - 1),
      );
    };

    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });

    const timer = new THREE.Timer();
    let frameId = 0;
    let visible = true;

    const renderFrame = (time: number, progress: number) => {
      const eased = THREE.MathUtils.clamp(progress, 0, 1);

      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.04;
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.04;

      camera.position.z = 14 - eased * 22;
      camera.position.x = pointerSmooth.x * (0.75 - eased * 0.35);
      camera.position.y =
        1.2 +
        pointerSmooth.y * (0.45 - eased * 0.2) +
        Math.sin(time * 0.42) * 0.035;
      camera.lookAt(0, 2 - eased * 0.7, -28 - eased * 16);

      const posAttr = moteGeometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i += 1) {
        let y = posAttr.getY(i) + moteSpeeds[i] * 0.014;
        if (y > 14) y = -2;
        posAttr.setY(i, y);
        const x = posAttr.getX(i) + Math.sin(time * 0.4 + i) * 0.004;
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;
      moteMaterial.opacity = 0.32 + Math.sin(time * 0.7) * 0.08 + eased * 0.1;

      beams.forEach((beam, index) => {
        const sway = Math.sin(time * 0.22 + beam.phase) * 0.075;
        const swayX = Math.cos(time * 0.17 + beam.phase) * 0.05;
        beam.group.rotation.z = beam.baseZ + sway;
        beam.group.rotation.x = beam.baseX + swayX;
        beam.glow.material.opacity =
          0.62 + Math.sin(time * 0.8 + beam.phase) * 0.14 + eased * 0.1;
        const glowScale = 3 + Math.sin(time * 0.6 + index) * 0.25;
        beam.glow.scale.setScalar(glowScale);
      });

      beams.forEach((beam) => {
        beam.group.position.y = 10.6 + Math.sin(time * 0.35 + beam.phase) * 0.12;
      });

      hazeSprites.forEach((sprite, index) => {
        const base = hazeConfig[index].o;
        const material = sprite.material as THREE.SpriteMaterial;
        material.opacity = base * (0.82 + Math.sin(time * 0.28 + index) * 0.18);
      });

      beamMaterial.uniforms.uOpacity.value = 1 + eased * 0.45;
      rimMaterial.opacity = 0.14 + eased * 0.12;
      fog.density = (compact ? 0.021 : 0.016) - eased * 0.004;
      pitchMaterial.color.setHSL(0.52, 0.42, 0.52 + eased * 0.08);

      renderer.render(scene, camera);
    };

    const animate = (timestamp: number) => {
      frameId = window.requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      timer.update(timestamp);
      renderFrame(timer.getElapsed(), progressRef.current ?? 0);
    };

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      if (reduced) renderFrame(0, 0.12);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    resize();

    if (reduced) {
      renderFrame(0, 0.12);
    } else {
      animate(performance.now());
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("touchmove", handleTouch);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      const disposedGeometries = new Set<THREE.BufferGeometry>();
      const disposedMaterials = new Set<THREE.Material>();

      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry && !disposedGeometries.has(mesh.geometry)) {
          disposedGeometries.add(mesh.geometry);
          mesh.geometry.dispose();
        }

        const material = mesh.material;
        if (!material) return;

        const materials = Array.isArray(material) ? material : [material];
        materials.forEach((entry) => {
          if (disposedMaterials.has(entry)) return;
          disposedMaterials.add(entry);
          entry.dispose();
        });
      });

      textures.forEach((texture) => texture.dispose());
      timer.dispose();
      renderer.dispose();
      renderer.forceContextLoss();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef]);

  return <div ref={containerRef} className={styles.scene} />;
}
