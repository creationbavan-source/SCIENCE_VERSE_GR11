import React, { Component, ErrorInfo, ReactNode, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { AlertTriangle, ChevronDown, ChevronUp, Cpu, Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useProgress } from '../../store/useProgressStore';

export function detectWebGLCapabilities(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fallback to 2D view
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface LabOrbitHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  reset: () => void;
}

interface LabOrbitRigProps {
  defaultPosition?: [number, number, number];
  defaultTarget?: [number, number, number];
  minDistance?: number;
  maxDistance?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  enablePan?: boolean;
}

const TOUCH_CONFIG = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN,
};

export const LabOrbitRig = React.forwardRef<LabOrbitHandle, LabOrbitRigProps>(
  (
    {
      defaultPosition = [0, 2.2, 6.5],
      defaultTarget = [0, 0, 0],
      minDistance = 2.6,
      maxDistance = 11,
      autoRotate = false,
      autoRotateSpeed = 0.9,
      enablePan = true,
    },
    ref
  ) => {
    const controlsRef = useRef<OrbitControlsImpl | null>(null);
    const { camera } = useThree();
    const desiredDistRef = useRef<number | null>(null);
    const resettingRef = useRef(false);
    const defaultPosVec = useRef(new THREE.Vector3(...defaultPosition));
    const defaultTargetVec = useRef(new THREE.Vector3(...defaultTarget));
    const tempDir = useRef(new THREE.Vector3());

    useEffect(() => {
      defaultPosVec.current.set(...defaultPosition);
      defaultTargetVec.current.set(...defaultTarget);
      desiredDistRef.current = null;
      resettingRef.current = true;
    }, [defaultPosition[0], defaultPosition[1], defaultPosition[2], defaultTarget[0], defaultTarget[1], defaultTarget[2]]);

    useImperativeHandle(ref, () => ({
      zoomIn: () => {
        const ctrl = controlsRef.current;
        if (!ctrl) return;
        resettingRef.current = false;
        const currDist = camera.position.distanceTo(ctrl.target);
        desiredDistRef.current = Math.max(minDistance, currDist * 0.78);
      },
      zoomOut: () => {
        const ctrl = controlsRef.current;
        if (!ctrl) return;
        resettingRef.current = false;
        const currDist = camera.position.distanceTo(ctrl.target);
        desiredDistRef.current = Math.min(maxDistance, currDist * 1.28);
      },
      reset: () => {
        desiredDistRef.current = null;
        resettingRef.current = true;
      },
    }));

    useFrame((_, delta) => {
      const ctrl = controlsRef.current;
      if (!ctrl) return;
      const dt = Math.min(delta, 0.05);

      if (resettingRef.current) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultPosVec.current.x, 7, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultPosVec.current.y, 7, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultPosVec.current.z, 7, dt);
        ctrl.target.x = THREE.MathUtils.damp(ctrl.target.x, defaultTargetVec.current.x, 7, dt);
        ctrl.target.y = THREE.MathUtils.damp(ctrl.target.y, defaultTargetVec.current.y, 7, dt);
        ctrl.target.z = THREE.MathUtils.damp(ctrl.target.z, defaultTargetVec.current.z, 7, dt);
        ctrl.update();
        if (camera.position.distanceTo(defaultPosVec.current) < 0.03) {
          resettingRef.current = false;
        }
      } else if (desiredDistRef.current !== null) {
        tempDir.current.subVectors(camera.position, ctrl.target);
        const currentDist = tempDir.current.length();
        const nextDist = THREE.MathUtils.damp(currentDist, desiredDistRef.current, 9, dt);
        tempDir.current.normalize().multiplyScalar(nextDist);
        camera.position.copy(ctrl.target).add(tempDir.current);
        ctrl.update();
        if (Math.abs(nextDist - desiredDistRef.current) < 0.03) {
          desiredDistRef.current = null;
        }
      }
    });

    return (
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.08}
        enablePan={enablePan}
        panSpeed={0.65}
        rotateSpeed={0.8}
        zoomSpeed={0.85}
        minDistance={minDistance}
        maxDistance={maxDistance}
        autoRotate={autoRotate}
        autoRotateSpeed={autoRotateSpeed}
        touches={TOUCH_CONFIG}
        onStart={() => {
          resettingRef.current = false;
          desiredDistRef.current = null;
        }}
      />
    );
  }
);

LabOrbitRig.displayName = 'LabOrbitRig';

interface CameraHudControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  showLabels: boolean;
  onToggleLabels: () => void;
}

export const CameraHudControls: React.FC<CameraHudControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onReset,
  autoRotate,
  onToggleAutoRotate,
  showLabels,
  onToggleLabels,
}) => (
  <div className="flex flex-wrap items-center justify-end gap-1.5 pointer-events-auto">
    <button
      type="button"
      onClick={onZoomIn}
      title="Zoom In"
      aria-label="Zoom In"
      className="min-w-[44px] min-h-[44px] px-2.5 py-2 rounded-lg bg-[#070b16]/95 border border-white/15 text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors cursor-pointer inline-flex items-center justify-center"
    >
      <ZoomIn className="w-4 h-4" />
    </button>
    <button
      type="button"
      onClick={onZoomOut}
      title="Zoom Out"
      aria-label="Zoom Out"
      className="min-w-[44px] min-h-[44px] px-2.5 py-2 rounded-lg bg-[#070b16]/95 border border-white/15 text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors cursor-pointer inline-flex items-center justify-center"
    >
      <ZoomOut className="w-4 h-4" />
    </button>
    <button
      type="button"
      onClick={onReset}
      title="Reset Camera"
      aria-label="Reset Camera"
      className="min-w-[44px] min-h-[44px] px-2.5 py-2 rounded-lg bg-[#070b16]/95 border border-white/15 text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors cursor-pointer inline-flex items-center justify-center"
    >
      <RotateCcw className="w-4 h-4" />
    </button>
    <button
      type="button"
      onClick={onToggleAutoRotate}
      title={autoRotate ? 'Pause Auto-Rotate' : 'Auto-Rotate'}
      className={`min-h-[44px] px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
        autoRotate
          ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
          : 'bg-[#070b16]/95 border-white/15 text-slate-300 hover:text-white'
      }`}
    >
      {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
      <span className="hidden sm:inline">{autoRotate ? 'Rotating' : 'Rotate'}</span>
    </button>
    <button
      type="button"
      onClick={onToggleLabels}
      className={`min-h-[44px] px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
        showLabels
          ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-200'
          : 'bg-[#070b16]/95 border-white/15 text-slate-300 hover:text-white'
      }`}
    >
      {showLabels ? 'Labels: On' : 'Labels: Off'}
    </button>
  </div>
);

interface LabViewportProps {
  children: ReactNode;
  fallback2D: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

export const LabViewport: React.FC<LabViewportProps> = ({
  children,
  fallback2D,
  cameraPosition = [0, 2.2, 6.5],
  fov = 45,
  className = 'w-full h-full',
}) => {
  const { state, setPerformanceMode } = useProgress();
  const [caps, setCaps] = useState<{ supported: boolean; isSoftwareGl: boolean }>({
    supported: true,
    isSoftwareGl: false,
  });
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setCaps(detectWebGLCapabilities());
    if (typeof window !== 'undefined') {
      const checkMobile = () =>
        window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
      setIsMobileDevice(checkMobile());
    }
  }, []);

  const use2D = state.performanceMode === '2d' || !caps.supported || contextLost;

  if (use2D) {
    return (
      <div className={`relative overflow-hidden bg-[#060a14] ${className}`}>
        {fallback2D}
        {caps.supported && (
          <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
            {contextLost && (
              <span className="inline-flex items-center gap-1.5 text-xs text-amber-300 bg-slate-900/90 border border-amber-500/30 px-2.5 py-1 rounded">
                <AlertTriangle className="w-3.5 h-3.5" />
                WebGL Context Restoring
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setContextLost(false);
                setPerformanceMode('3d');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 bg-slate-900/95 border border-emerald-500/30 px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Cpu className="w-3.5 h-3.5" />
              Switch to 3D Mode
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#050811] touch-none ${className}`}
      style={{ touchAction: 'none' }}
    >
      <CanvasErrorBoundary fallback={fallback2D}>
        <Canvas
          dpr={caps.isSoftwareGl ? 1 : isMobileDevice ? [1, 1.25] : [1, 1.5]}
          camera={{
            position: cameraPosition,
            fov: isMobileDevice ? Math.max(fov, 50) : fov,
            near: 0.1,
            far: 100,
          }}
          gl={{
            antialias: !caps.isSoftwareGl,
            powerPreference: 'high-performance',
            alpha: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onCreated={({ gl }) => {
            const dom = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            dom.addEventListener('webglcontextlost', handleLost, false);
            dom.addEventListener('webglcontextrestored', handleRestored, false);
          }}
        >
          <color attach="background" args={['#050811']} />
          <fog attach="fog" args={['#050811', 14, 34]} />
          <ambientLight intensity={0.4} />
          <hemisphereLight args={['#7dd3fc', '#0f172a', 0.65]} />
          <directionalLight position={[6, 8, 6]} intensity={1.35} color="#fffbeb" />
          <pointLight position={[-6, 4, -5]} intensity={0.95} color="#10b981" />
          <pointLight position={[5, -3, -4]} intensity={0.75} color="#8b5cf6" />
          <Environment resolution={isMobileDevice ? 64 : 128}>
            <Lightformer form="rect" intensity={1.6} color="#e0f2fe" scale={[8, 4, 1]} position={[0, 6, 4]} target={[0, 0, 0]} />
            <Lightformer form="rect" intensity={1.1} color="#10b981" scale={[6, 3, 1]} position={[-6, 2, -2]} target={[0, 0, 0]} />
            <Lightformer form="ring" intensity={0.9} color="#a855f7" scale={[4, 4, 1]} position={[6, -1, -3]} target={[0, 0, 0]} />
          </Environment>
          {children}
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

interface ResponsiveLabFrameProps {
  viewport: ReactNode;
  inspector: ReactNode;
  inspectorTitle: string;
  dock: ReactNode;
  hudRight?: ReactNode;
  interactionHint?: string;
}

export const ResponsiveLabFrame: React.FC<ResponsiveLabFrameProps> = ({
  viewport,
  inspector,
  inspectorTitle,
  dock,
  hudRight,
  interactionHint = 'Drag to rotate · Pinch or scroll to zoom · Tap structures to inspect',
}) => {
  const [desktopInspectorOpen, setDesktopInspectorOpen] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  return (
    <div className="space-y-3">
      {/* Main 3D Stage */}
      <div className="relative w-full h-[340px] sm:h-[460px] md:h-[600px] rounded-xl overflow-hidden border border-white/10 bg-[#050811]">
        {viewport}

        {/* Top-Right Camera & Label Controls */}
        {hudRight && (
          <div className="absolute top-3 right-3 z-20 max-w-[calc(100%-1.5rem)] pointer-events-none">
            {hudRight}
          </div>
        )}

        {/* Desktop Floating Top-Left Inspector (Hidden on mobile so 3D view stays 100% unobstructed) */}
        <div className="hidden md:block absolute top-3 left-3 z-10 w-80 lg:w-96 pointer-events-auto">
          <div className="bg-[#070b16]/92 border border-white/15 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setDesktopInspectorOpen((v) => !v)}
              className="w-full px-3.5 py-2 flex items-center justify-between text-xs font-medium text-slate-300 hover:text-white border-b border-white/10 cursor-pointer"
            >
              <span className="truncate">{inspectorTitle}</span>
              {desktopInspectorOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
            </button>
            {desktopInspectorOpen && <div className="p-3.5 max-h-[360px] overflow-y-auto">{inspector}</div>}
          </div>
        </div>

        {/* Collapsible Bottom Control Dock (Overlay on md+, compact bottom bar on mobile) */}
        <div className="hidden md:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[95%] max-w-4xl flex-col items-center pointer-events-none">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="pointer-events-auto mb-1 px-3 py-1 rounded-t-lg bg-[#070b16]/95 border border-white/15 text-[11px] font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            {dockCollapsed ? '▴ Show Lab Controls' : '▾ Hide Controls'}
          </button>
          {!dockCollapsed && (
            <div className="pointer-events-auto w-full bg-[#070b16]/95 border border-white/15 rounded-xl p-2.5">
              {dock}
            </div>
          )}
        </div>

        {/* Subtle bottom-left interaction hint on desktop */}
        <div className="hidden lg:block absolute bottom-3 left-3 z-0 pointer-events-none text-[11px] text-slate-400/80 bg-[#050811]/75 px-2.5 py-1 rounded-md border border-white/5">
          {interactionHint}
        </div>
      </div>

      {/* Mobile Controls Dock (Below Canvas so 3D Canvas is completely unobstructed on phones!) */}
      <div className="md:hidden bg-[#070b16] border border-white/12 rounded-xl p-3 space-y-2">
        <div className="text-[11px] text-slate-400 text-center">{interactionHint}</div>
        {dock}
      </div>

      {/* Mobile Scientific Explanation Panel (Full width below controls) */}
      <div className="md:hidden bg-[#070b16] border border-white/12 rounded-xl p-3.5">
        {inspector}
      </div>
    </div>
  );
};
