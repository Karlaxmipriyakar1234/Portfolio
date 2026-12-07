import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "../../types/portfolio";
import { createProjectCardCanvas, getProjectArtworkDataUrl } from "../../utils/projectTextures";

interface CurvedWebGLCarouselProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const VERTEX_SHADER = `
  uniform float uVelocity;
  uniform float uCurve;
  varying vec2 vUv;
  varying float vBend;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    float distFromCenter = worldPosition.x;

    // Smooth cylindrical curvature across viewport
    float bend = (distFromCenter * distFromCenter) * uCurve;
    worldPosition.z -= bend;
    worldPosition.y += sin(distFromCenter * 0.45) * abs(uVelocity) * 0.08;

    vBend = clamp(abs(distFromCenter) * 0.12, 0.0, 0.55);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uHover;
  varying vec2 vUv;
  varying float vBend;

  void main() {
    vec2 uv = vUv;
    vec4 tex = texture2D(uTexture, uv);
    float shade = 1.0 - vBend * 0.35 + uHover * 0.06;
    gl_FragColor = vec4(tex.rgb * shade, tex.a);
  }
`;

export function CurvedWebGLCarousel({
  projects,
  onSelectProject
}: CurvedWebGLCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const targetOffsetRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const onSelectRef = useRef(onSelectProject);
  onSelectRef.current = onSelectProject;

  const fallbackThumbnails = useMemo(
    () => projects.map((p) => getProjectArtworkDataUrl(p)),
    [projects]
  );

  const goToIndex = (nextIdx: number) => {
    const clamped = ((nextIdx % projects.length) + projects.length) % projects.length;
    setActiveIndex(clamped);
    targetOffsetRef.current = clamped;
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || projects.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setWebglFailed(true);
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
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 540;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const cardSpacing = 3.55;
    const totalSpan = projects.length * cardSpacing;
    const geometry = new THREE.PlaneGeometry(2.95, 3.75, 28, 28);

    const meshes: Array<{
      mesh: THREE.Mesh;
      material: THREE.ShaderMaterial;
      texture: THREE.CanvasTexture;
      project: ProjectItem;
      index: number;
    }> = projects.map((project, index) => {
      const canvas = createProjectCardCanvas(project, 640, 800);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;

      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uTexture: { value: texture },
          uVelocity: { value: 0 },
          uCurve: { value: 0.082 },
          uHover: { value: 0 }
        },
        transparent: true
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      return { mesh, material, texture, project, index };
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(99, 99);
    let isDragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let draggedDistance = 0;
    let hoveredIndex = -1;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartOffset = targetOffsetRef.current;
      draggedDistance = 0;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        draggedDistance = Math.max(draggedDistance, Math.abs(dx));
        targetOffsetRef.current = dragStartOffset - dx / 220;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }

      if (draggedDistance < 8) {
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(meshes.map((m) => m.mesh));
        if (hits.length > 0) {
          const hitMesh = hits[0].object;
          const found = meshes.find((m) => m.mesh === hitMesh);
          if (found) {
            targetOffsetRef.current = Math.round(targetOffsetRef.current);
            onSelectRef.current(found.project);
            return;
          }
        }
      }

      // Snap softly to nearest card index
      const snapped = Math.round(targetOffsetRef.current);
      targetOffsetRef.current = snapped;
      const normalized = ((snapped % projects.length) + projects.length) % projects.length;
      setActiveIndex(normalized);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.fov = w < 640 ? 48 : 40;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      const prev = currentOffsetRef.current;
      currentOffsetRef.current += (targetOffsetRef.current - currentOffsetRef.current) * 0.1;
      const velocity = currentOffsetRef.current - prev;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshes.map((m) => m.mesh));
      hoveredIndex = hits.length > 0 ? meshes.findIndex((m) => m.mesh === hits[0].object) : -1;
      renderer.domElement.style.cursor = isDragging
        ? "grabbing"
        : hoveredIndex >= 0
          ? "pointer"
          : "grab";

      for (const item of meshes) {
        // Wrap card positions infinitely along horizontal track
        let rawX = (item.index - currentOffsetRef.current) * cardSpacing;
        rawX = ((((rawX + totalSpan / 2) % totalSpan) + totalSpan) % totalSpan) - totalSpan / 2;

        item.mesh.position.x = rawX;
        item.mesh.rotation.y = -rawX * 0.085;
        item.material.uniforms.uVelocity.value = velocity * 14;
        const targetHover = hoveredIndex === item.index ? 1 : 0;
        item.material.uniforms.uHover.value +=
          (targetHover - item.material.uniforms.uHover.value) * 0.14;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      for (const item of meshes) {
        item.material.dispose();
        item.texture.dispose();
      }
      renderer.dispose();
    };
  }, [projects]);

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <div className="curved-carousel-shell">
      {!webglFailed ? (
        <div
          className="curved-webgl-canvas-wrap"
          ref={containerRef}
          aria-label="3D Curved Landing Pages Showcase"
        />
      ) : (
        <div className="curved-fallback-strip">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className={`curved-fallback-card ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => onSelectProject(project)}
            >
              <img src={fallbackThumbnails[idx]} alt={project.title} />
            </button>
          ))}
        </div>
      )}

      {/* Active card HUD + accessible controls */}
      <div className="curved-hud-bar">
        <div className="curved-active-meta">
          <span className="mono-tag">
            {activeProject?.index} / 0{projects.length} — {activeProject?.year} ·{" "}
            {activeProject?.client}
          </span>
          <h3 className="curved-active-title">{activeProject?.title}</h3>
          <p className="curved-active-subtitle">{activeProject?.subtitle}</p>
          {activeProject && (
            <div className="curved-stack-chips">
              {activeProject.stack.slice(0, 4).map((tech) => (
                <span key={tech} className="curved-stack-chip">
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="curved-controls">
          <button
            type="button"
            className="circle-icon-btn"
            onClick={() => goToIndex(activeIndex - 1)}
            aria-label="Previous landing page"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            className="circle-icon-btn"
            onClick={() => goToIndex(activeIndex + 1)}
            aria-label="Next landing page"
          >
            <ArrowRight size={16} />
          </button>
          {activeProject && (
            <button
              type="button"
              className="pill-btn pill-btn-dark"
              onClick={() => onSelectProject(activeProject)}
            >
              <span>OPEN CASE STUDY</span>
              <ArrowUpRight size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Keyboard-accessible index dots */}
      <div className="curved-index-pills" role="tablist" aria-label="Select landing page">
        {projects.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`curved-index-pill ${idx === activeIndex ? "is-active" : ""}`}
            onClick={() => goToIndex(idx)}
          >
            <span className="mono-tag">{project.index}</span>
            <span>{project.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
