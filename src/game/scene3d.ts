import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { getWorldForLevel, LEVELS } from './levels';
import {
  applyPromptyCosmetics,
  buildPromptedObject,
  createCloud,
  createCoralReefProp,
  createCyberTowerProp,
  createFloatingIsland,
  createIceCrystalSpire,
  createJunglePalmTree,
  createPromptyPet,
  createPromptyRobot,
  createRingedPlanet,
  createSpaceBeacon,
  createStarGoalLandmark,
  createStormVaneProp,
  createStylizedTree,
  createVolcanoSpire,
  type PromptyRig,
} from './proceduralModels';
import { createProceduralTextures, type ProceduralTextureSet } from './proceduralTextures';
import { soundEngine } from './soundEngine';
import type {
  EvaluationResult,
  ParsedPrompt,
  PromptyColorId,
  PromptyHatId,
  PromptyPetId,
  PromptyTrailId,
  SandboxAction,
  StepEvaluationResult,
  StepHazard,
  WorldAmbientEffect,
} from './types';

export type SceneMode = 'title' | 'playing' | 'sandbox' | 'shop' | 'paused';

interface ParticleState {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  scale: number;
  color: THREE.Color;
}

interface BuiltObjectEntry {
  stepIndex: number;
  group: THREE.Group;
  baseScale: THREE.Vector3;
  originPos: THREE.Vector3;
  material: string;
}

interface ZoneDescriptor {
  stepIndex: number;
  hazard: StepHazard;
  entryPos: THREE.Vector3;
  exitPos: THREE.Vector3;
  ringPos: THREE.Vector3;
  ringMesh: THREE.Mesh;
  pressureButton?: THREE.Mesh;
  energyGate?: THREE.Mesh;
  boulder?: THREE.Mesh;
  boulderOrigin?: THREE.Vector3;
  caveBats?: THREE.Group[];
  riverMesh?: THREE.Mesh;
  lavaMesh?: THREE.Mesh;
  meteors?: THREE.Mesh[];
  magnetGate?: THREE.Mesh;
  laserBeams?: THREE.Mesh[];
  windRibbons?: THREE.Mesh[];
  foamBars?: THREE.Mesh[];
  lavaEmbers?: THREE.Mesh[];
  zoneCenterX?: number;
  zoneSpan?: number;
}

interface ActiveSimulation {
  result: EvaluationResult;
  phase: 'printing' | 'acting' | 'done';
  timer: number;
  activeStepIdx: number;
  stepTimer: number;
  walkAudioTimer: number;
  stepSoundPlayed: boolean;
  resultDelivered: boolean;
  onComplete: (res: EvaluationResult) => void;
}

const PARTICLE_COUNT = 180;
const RAINBOW_TRAIL_HEX = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0xa855f7];

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export class PromptArchitectScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private isSoftwareGl: boolean;
  private textures: ProceduralTextureSet;

  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private rimLight: THREE.DirectionalLight;
  private envTex: THREE.Texture | null = null;

  private levelRoot = new THREE.Group();
  private buildGroup = new THREE.Group();
  private sandboxRing: THREE.Mesh;
  private laserBeam: THREE.Mesh;

  private prompty: PromptyRig;
  private petGroup: THREE.Group | null = null;
  private petId: PromptyPetId = 'none';
  private petWorldPos = new THREE.Vector3();
  private equippedTrail: PromptyTrailId = 'none';
  private trailEmitTimer = 0;
  private trailColorIndex = 0;

  private starMesh: THREE.Group | null = null;
  private clouds: THREE.Group[] = [];
  private ambientPoints: THREE.Points | null = null;
  private ambientKind: WorldAmbientEffect | 'none' = 'none';
  private ringedPlanet: THREE.Group | null = null;

  // Dynamic multi-zone level state (1..3 zones for all 84 levels across 7 worlds)
  private zones: ZoneDescriptor[] = [];
  private goalPos = new THREE.Vector3(6.8, 0, 0);
  private levelCamDist = 19.6;
  private levelCamY = 6.9;
  private levelLookY = 0.6;

  // Built objects (either multi-step campaign entries or single sandbox object)
  private builtEntries: Map<number, BuiltObjectEntry> = new Map();
  private sandboxObj: THREE.Group | null = null;
  private sandboxObjBaseScale = new THREE.Vector3(1, 1, 1);

  // Sandbox interactive toy state
  private sandboxPrintProgress = 1;
  private sandboxActionTimer = 0;
  private sandboxActionType: SandboxAction | null = null;
  private sandboxMaterial = 'wood';

  // Pooled particle system (zero per-frame allocations)
  private particleMesh: THREE.InstancedMesh;
  private particles: ParticleState[] = [];
  private particleCursor = 0;

  // Reusable scratch objects (zero GC in loop)
  private readonly _dummy = new THREE.Object3D();
  private readonly _camTargetPos = new THREE.Vector3();
  private readonly _camLookAt = new THREE.Vector3();
  private readonly _currentLookAt = new THREE.Vector3(0, 1.2, 0);
  private readonly _petTargetPos = new THREE.Vector3();

  // State & camera rig
  private mode: SceneMode = 'title';
  private currentLevelId = 1;
  private isSandboxLoaded = false;
  private elapsed = 0;
  private lastTime = 0;
  private frameId = 0;
  private disposed = false;

  // Orbit drag state
  private dragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private orbitYaw = 0;
  private orbitPitch = 0;

  // Juice: camera trauma & hitstop
  private trauma = 0;
  private hitstop = 0;

  // Active simulation sequence
  private sim: ActiveSimulation | null = null;

  private resizeObserver: ResizeObserver;

  constructor(container: HTMLElement) {
    this.container = container;
    this.isSoftwareGl = detectSoftwareWebGL();

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 240);
    this.renderer.setSize(w, h);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x9bd9ff);
    this.scene.fog = new THREE.Fog(0xcbeaff, 34, 115);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTex;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(44, w / h, 0.2, 190);
    this.camera.position.set(0, 7.2, 21.5);
    this.camera.lookAt(0, 3.3, 0);

    // 3-point warm/cool outdoor studio rig
    this.hemiLight = new THREE.HemisphereLight(0xbbe6ff, 0x8b6240, 0.92);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4d6, 1.75);
    this.sunLight.position.set(16, 24, 16);
    this.sunLight.castShadow = !this.isSoftwareGl;
    this.sunLight.shadow.mapSize.width = 1024;
    this.sunLight.shadow.mapSize.height = 1024;
    this.sunLight.shadow.camera.left = -22;
    this.sunLight.shadow.camera.right = 22;
    this.sunLight.shadow.camera.top = 16;
    this.sunLight.shadow.camera.bottom = -12;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 65;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.02;
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.55);
    this.rimLight.position.set(-16, 12, -16);
    this.scene.add(this.rimLight);

    this.textures = createProceduralTextures(
      this.isSoftwareGl ? 1 : Math.min(4, this.renderer.capabilities.getMaxAnisotropy()),
    );

    this.scene.add(this.levelRoot);
    this.scene.add(this.buildGroup);

    this.prompty = createPromptyRobot(this.textures);
    this.scene.add(this.prompty.root);

    // Sandbox turntable hologram ring
    const ringGeo = new THREE.RingGeometry(1.4, 1.65, 28);
    ringGeo.rotateX(-Math.PI / 2);
    this.sandboxRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      }),
    );
    this.sandboxRing.visible = false;
    this.scene.add(this.sandboxRing);

    const beamGeo = new THREE.CylinderGeometry(1.7, 2.2, 6.5, 18, 1, true);
    this.laserBeam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    this.laserBeam.visible = false;
    this.scene.add(this.laserBeam);

    // Pooled InstancedMesh particles
    const pGeo = new THREE.IcosahedronGeometry(0.16, 0);
    const pMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.1,
    });
    this.particleMesh = new THREE.InstancedMesh(pGeo, pMat, PARTICLE_COUNT);
    this.particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleMesh.frustumCulled = false;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.particles.push({
        active: false,
        pos: new THREE.Vector3(0, -100, 0),
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        scale: 0,
        color: new THREE.Color(0xfacc15),
      });
      this._dummy.position.set(0, -100, 0);
      this._dummy.scale.setScalar(0.001);
      this._dummy.updateMatrix();
      this.particleMesh.setMatrixAt(i, this._dummy.matrix);
      this.particleMesh.setColorAt(i, this.particles[i].color);
    }
    this.particleMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(this.particleMesh);

    const cloudCoords: [number, number, number, number][] = [
      [-18, 10.5, -18, 1.3],
      [17, 11.8, -22, 1.5],
      [-4, 13.5, -26, 1.2],
      [23, 7.5, -13, 1.0],
      [-24, 6.5, -11, 0.95],
    ];
    for (const [x, y, z, s] of cloudCoords) {
      const c = createCloud(s);
      c.position.set(x, y, z);
      this.clouds.push(c);
      this.scene.add(c);
    }

    this.loadLevel(1);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    dom.addEventListener('webglcontextlost', this.onContextLost);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.lastTime = performance.now();
    this.tick();
  }

  private onContextLost = (e: Event): void => {
    e.preventDefault();
  };

  private onPointerDown = (e: PointerEvent): void => {
    this.dragging = true;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    const dx = e.clientX - this.dragStartX;
    const dy = e.clientY - this.dragStartY;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.orbitYaw = THREE.MathUtils.clamp(this.orbitYaw - dx * 0.0055, -0.9, 0.9);
    this.orbitPitch = THREE.MathUtils.clamp(this.orbitPitch + dy * 0.004, -0.25, 0.45);
  };

  private onPointerUp = (): void => {
    this.dragging = false;
  };

  private handleResize(): void {
    if (this.disposed) return;
    const w = Math.max(this.container.clientWidth, 320);
    const h = Math.max(this.container.clientHeight, 240);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private disposePet(): void {
    if (!this.petGroup) return;
    this.scene.remove(this.petGroup);
    this.petGroup.traverse((n) => {
      const m = n as THREE.Mesh;
      if (m.isMesh) {
        m.geometry?.dispose();
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material?.dispose();
      }
    });
    this.petGroup = null;
  }

  public setCosmetics(
    hatId: PromptyHatId,
    colorId: PromptyColorId,
    petId: PromptyPetId = 'none',
    trailId: PromptyTrailId = 'none',
  ): void {
    applyPromptyCosmetics(this.prompty, hatId, colorId);

    if (petId !== this.petId) {
      this.disposePet();
      this.petId = petId;
      const newPet = createPromptyPet(petId);
      if (newPet) {
        this.petGroup = newPet;
        this.petWorldPos.set(
          this.prompty.root.position.x - 0.95,
          this.prompty.root.position.y + 2.0,
          this.prompty.root.position.z + 0.78,
        );
        this.petGroup.position.copy(this.petWorldPos);
        this.scene.add(this.petGroup);
      }
    }

    this.equippedTrail = trailId;

    if (this.mode === 'shop') {
      const burstHex =
        trailId === 'fire_sparks'
          ? 0xf97316
          : trailId === 'cyber_cyan'
            ? 0x22d3ee
            : trailId === 'rainbow'
              ? 0xec4899
              : 0xfacc15;
      this.spawnBurst(
        this.prompty.root.position.x,
        this.prompty.root.position.y + 1.6,
        this.prompty.root.position.z,
        14,
        burstHex,
        3.6,
      );
    }
  }

  public setMode(mode: SceneMode): void {
    this.mode = mode;
    if (mode === 'playing' || mode === 'sandbox') {
      this.orbitYaw = 0;
      this.orbitPitch = 0;
    }
  }

  public resetCamera(): void {
    this.orbitYaw = 0;
    this.orbitPitch = 0;
  }

  // ---------------------------------------------------------------------------
  // SANDBOX WORKSHOP ISLAND
  // ---------------------------------------------------------------------------

  public loadSandbox(): void {
    this.isSandboxLoaded = true;
    this.sim = null;
    this.clearBuiltObjects();
    this.clearGroup(this.levelRoot);
    this.resetLevelRefs();

    this.scene.background = new THREE.Color(0x69c7ff);
    this.scene.fog = new THREE.Fog(0xd8f3ff, 36, 105);
    this.sunLight.intensity = 1.8;
    this.sunLight.color.setHex(0xfff4d6);
    this.hemiLight.intensity = 0.96;
    this.rimLight.intensity = 0.6;
    this.rimLight.color.setHex(0x7dd3fc);
    this.clouds.forEach((c) => (c.visible = true));

    const mainIsl = createFloatingIsland(16.5, 11.0, 0, 0x4ade80, 0xc07a4b);
    this.levelRoot.add(mainIsl);

    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.7, 0.22, 24),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.5,
        metalness: 0.15,
      }),
    );
    pad.position.set(1.2, 0.11, 0);
    pad.receiveShadow = true;
    this.levelRoot.add(pad);

    const padRim = new THREE.Mesh(
      new THREE.TorusGeometry(3.45, 0.12, 8, 28),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.6 }),
    );
    padRim.rotation.x = Math.PI / 2;
    padRim.position.set(1.2, 0.22, 0);
    this.levelRoot.add(padRim);

    const pillarColors = [0x3b82f6, 0xec4899, 0xf59e0b, 0x10b981];
    const corners: [number, number][] = [
      [-6.8, -4.0],
      [6.8, -4.0],
      [-6.8, 3.8],
      [6.8, 3.8],
    ];
    corners.forEach(([cx, cz], idx) => {
      const t = createStylizedTree(0.95, idx % 2 === 0 ? 0x16a34a : 0x22c55e);
      t.position.set(cx, 0, cz);
      this.levelRoot.add(t);

      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.3, 1.4, 8),
        new THREE.MeshStandardMaterial({ color: pillarColors[idx], roughness: 0.35 }),
      );
      post.position.set(cx * 0.72, 0.7, cz * 0.8);
      this.levelRoot.add(post);
    });

    this.sandboxRing.position.set(1.2, 0.26, 0);
    this.sandboxRing.visible = true;
    this.resetPrompty(-4.2, 0, 0.4);
  }

  public spawnSandboxObject(parsed: ParsedPrompt): void {
    if (!this.isSandboxLoaded) this.loadSandbox();
    this.clearBuiltObjects();

    const built = buildPromptedObject(parsed.object, parsed.material, parsed.trait, this.textures);
    this.sandboxObj = built.group;
    this.sandboxObjBaseScale.set(built.baseScaleX, built.baseScaleY, built.baseScaleZ);
    this.sandboxObj.position.set(1.2, 0.24, 0);
    this.sandboxObj.scale.set(0.01, 0.01, 0.01);
    this.buildGroup.add(this.sandboxObj);

    this.sandboxPrintProgress = 0;
    this.sandboxActionTimer = 0;
    this.sandboxActionType = null;
    this.sandboxMaterial = parsed.material;

    this.laserBeam.position.set(1.2, 3.2, 0);
    this.laserBeam.visible = true;
    this.sandboxRing.visible = false;

    soundEngine.playLaserPrint();
    this.spawnBurst(1.2, 1.4, 0, 22, 0x38bdf8, 4.8);
  }

  public clearSandboxObject(): void {
    this.clearBuiltObjects();
    this.sandboxActionType = null;
    this.sandboxActionTimer = 0;
    this.sandboxRing.visible = true;
    soundEngine.playClick(0.85);
  }

  public triggerSandboxAction(action: SandboxAction): void {
    if (!this.sandboxObj) return;
    this.sandboxActionType = action;
    this.sandboxActionTimer = 1.4;
    if (action === 'bounce') {
      soundEngine.playBoing();
      this.spawnBurst(1.2, 1.0, 0, 16, 0xec4899, 5.5);
    } else if (action === 'spin') {
      soundEngine.playClick(1.3);
      this.spawnBurst(1.2, 1.4, 0, 14, 0xfacc15, 4.8);
    } else if (action === 'test_water') {
      soundEngine.playSplash();
      this.spawnBurst(1.2, 1.2, 0, 22, 0x38bdf8, 5.2);
    } else if (action === 'test_fire') {
      soundEngine.playSizzle();
      this.spawnBurst(1.2, 1.4, 0, 22, 0xf97316, 5.8);
    }
  }

  public celebrateSandboxPatent(): void {
    soundEngine.playVictory();
    this.spawnBurst(1.2, 1.5, 0, 24, 0xfacc15, 6.4);
    this.spawnBurst(1.2, 1.8, 0, 22, 0xa855f7, 6.8);
    this.spawnBurst(1.2, 1.3, 0, 18, 0x38bdf8, 5.8);
  }

  // ---------------------------------------------------------------------------
  // 4-BIOME + MULTI-ZONE (1 / 2 / 3 STEPS) LEVEL GENERATOR FOR ALL 48 STAGES
  // ---------------------------------------------------------------------------

  private resetLevelRefs(): void {
    this.starMesh = null;
    this.zones = [];
    this.ambientPoints = null;
    this.ambientKind = 'none';
    this.ringedPlanet = null;
    this.sandboxRing.visible = false;
  }

  private createAmbientPoints(kind: WorldAmbientEffect): THREE.Points {
    const count = kind === 'stars' ? 240 : 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      if (kind === 'stars') {
        positions[i * 3] = (Math.random() - 0.5) * 110;
        positions[i * 3 + 1] = -8 + Math.random() * 52;
        positions[i * 3 + 2] = -25 - Math.random() * 55;
      } else {
        positions[i * 3] = (Math.random() - 0.5) * 34;
        positions[i * 3 + 1] = Math.random() * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const colorMap: Record<WorldAmbientEffect, number> = {
      clouds: 0xffffff,
      snow: 0xf0f9ff,
      embers: 0xfb923c,
      stars: 0xe0e7ff,
      bubbles: 0x67e8f9,
      leaves: 0x86efac,
      cyber: 0x22d3ee,
      storm: 0xbae6fd,
    };
    const mat = new THREE.PointsMaterial({
      color: colorMap[kind],
      size: kind === 'stars' ? 0.42 : kind === 'bubbles' ? 0.3 : 0.25,
      transparent: true,
      opacity: kind === 'stars' ? 0.9 : 0.8,
      depthWrite: false,
    });
    return new THREE.Points(geo, mat);
  }

  private createHologramRing(pos: THREE.Vector3, stepIndex: number): THREE.Mesh {
    const ringGeo = new THREE.RingGeometry(1.15, 1.42, 26);
    ringGeo.rotateX(-Math.PI / 2);
    const ringColors = [0x38bdf8, 0xa855f7, 0xf59e0b];
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: ringColors[stepIndex % ringColors.length],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.82,
      }),
    );
    ring.position.copy(pos);
    ring.position.y += 0.06;
    this.levelRoot.add(ring);
    return ring;
  }

  private decorateBiomeProp(
    worldId: number,
    x: number,
    y: number,
    z: number,
    scale = 1,
    isDark = false,
  ): void {
    if (worldId === 2) {
      const crys = createIceCrystalSpire(scale);
      crys.position.set(x, y, z);
      this.levelRoot.add(crys);
    } else if (worldId === 3) {
      const spire = createVolcanoSpire(scale);
      spire.position.set(x, y, z);
      this.levelRoot.add(spire);
    } else if (worldId === 4) {
      const beacon = createSpaceBeacon(scale);
      beacon.position.set(x, y, z);
      this.levelRoot.add(beacon);
    } else if (worldId === 5) {
      const coral = createCoralReefProp(scale);
      coral.position.set(x, y, z);
      this.levelRoot.add(coral);
    } else if (worldId === 6) {
      const palm = createJunglePalmTree(scale);
      palm.position.set(x, y, z);
      this.levelRoot.add(palm);
    } else if (worldId === 7) {
      const tower = createCyberTowerProp(scale);
      tower.position.set(x, y, z);
      this.levelRoot.add(tower);
    } else if (worldId === 8) {
      const vane = createStormVaneProp(scale);
      vane.position.set(x, y, z);
      this.levelRoot.add(vane);
    } else {
      const tree = createStylizedTree(scale, isDark ? 0x3b5998 : 0x16a34a);
      tree.position.set(x, y, z);
      this.levelRoot.add(tree);
    }
  }

  public loadLevel(levelId: number): void {
    this.isSandboxLoaded = false;
    this.currentLevelId = levelId;
    this.sim = null;
    this.clearBuiltObjects();
    this.clearGroup(this.levelRoot);
    this.resetLevelRefs();

    const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
    const world = getWorldForLevel(level.id);
    const isDark = Boolean(level.isDarkCave);
    const isVolcano = Boolean(level.isVolcano || world.id === 3);
    const isIce = Boolean(level.isIce || world.id === 2);
    const isSpace = Boolean(level.isSpace || world.id === 4);
    const isOcean = Boolean(level.isOcean || world.id === 5);
    const isJungle = Boolean(level.isJungle || world.id === 6);
    const isCyber = Boolean(level.isCyber || world.id === 7);
    const isNatureStorm = Boolean(level.isNatureStorm || world.id === 8);
    const isStorm = Boolean(level.isStorm || isNatureStorm);

    // Sky, fog, lights & clouds per biome
    this.scene.background = new THREE.Color(level.themeSkyTop);
    this.scene.fog = new THREE.Fog(
      level.themeSkyBottom,
      isSpace ? 45 : isCyber ? 34 : isDark ? 24 : 38,
      isSpace ? 150 : isCyber ? 115 : isDark ? 82 : 118,
    );
    this.sunLight.intensity = isDark ? 0.34 : isCyber ? 1.35 : isSpace ? 1.45 : isStorm ? 1.2 : 1.75;
    this.sunLight.color.setHex(
      isIce
        ? 0xe0f2fe
        : isVolcano
          ? 0xffedd5
          : isSpace
            ? 0xe0e7ff
            : isOcean
              ? 0xcffafe
              : isJungle
                ? 0xfef3c7
                : isCyber
                  ? 0xe0e7ff
                  : isNatureStorm
                    ? 0xd1fae5
                    : 0xfff4d6,
    );
    this.hemiLight.intensity = isDark ? 0.32 : isCyber ? 0.62 : isSpace ? 0.68 : isVolcano ? 0.82 : isNatureStorm ? 0.86 : 0.94;
    this.rimLight.intensity = isDark ? 0.42 : isCyber ? 1.25 : isVolcano ? 1.05 : isSpace ? 1.1 : isOcean ? 0.95 : isNatureStorm ? 1.0 : 0.62;
    this.rimLight.color.setHex(
      isVolcano
        ? 0xf97316
        : isSpace
          ? 0x818cf8
          : isCyber
            ? 0xf472b6
            : isOcean
              ? 0x22d3ee
              : isJungle
                ? 0x4ade80
                : isIce
                  ? 0x38bdf8
                  : isNatureStorm
                    ? 0x2dd4bf
                    : 0x7dd3fc,
    );

    const showClouds = !isVolcano && !isSpace && !isDark && !isOcean && !isCyber;
    this.clouds.forEach((c) => {
      c.visible = showClouds;
    });

    // Ambient biome effects (snow, embers, stars + ringed planet, bubbles, leaves, cyber, storm)
    if (isSpace) {
      this.ambientKind = 'stars';
      this.ambientPoints = this.createAmbientPoints('stars');
      this.levelRoot.add(this.ambientPoints);
      this.ringedPlanet = createRingedPlanet();
      this.ringedPlanet.position.set(-15, 10.2, -34);
      this.levelRoot.add(this.ringedPlanet);
    } else if (isIce) {
      this.ambientKind = 'snow';
      this.ambientPoints = this.createAmbientPoints('snow');
      this.levelRoot.add(this.ambientPoints);
    } else if (isVolcano) {
      this.ambientKind = 'embers';
      this.ambientPoints = this.createAmbientPoints('embers');
      this.levelRoot.add(this.ambientPoints);
    } else if (isOcean) {
      this.ambientKind = 'bubbles';
      this.ambientPoints = this.createAmbientPoints('bubbles');
      this.levelRoot.add(this.ambientPoints);
    } else if (isJungle) {
      this.ambientKind = 'leaves';
      this.ambientPoints = this.createAmbientPoints('leaves');
      this.levelRoot.add(this.ambientPoints);
    } else if (isCyber) {
      this.ambientKind = 'cyber';
      this.ambientPoints = this.createAmbientPoints('cyber');
      this.levelRoot.add(this.ambientPoints);
    } else if (isNatureStorm) {
      this.ambientKind = 'storm';
      this.ambientPoints = this.createAmbientPoints('storm');
      this.levelRoot.add(this.ambientPoints);
    }

    const topHex = isDark ? 0x334155 : world.islandTopHex;
    const botHex = isDark ? 0x1e293b : world.islandBottomHex;

    // Distant floating background islands for horizon depth
    const bgCoords: [number, number, number, number, number][] = [
      [-24, -3.5, -20, 6.8, 5.5],
      [25, -2.0, -18, 7.6, 5.8],
      [0, -5.5, -28, 9.5, 6.2],
    ];
    for (const [bx, by, bz, bw, bd] of bgCoords) {
      const bgIsl = createFloatingIsland(bw, bd, by, topHex, botHex);
      bgIsl.position.set(bx, 0, bz);
      this.levelRoot.add(bgIsl);
      this.decorateBiomeProp(world.id, bx, by, bz, 0.95, isDark);
    }

    // -------------------------------------------------------------------------
    // COMPUTE MULTI-ZONE LAYOUT (N = 1, 2, or 3 steps)
    // -------------------------------------------------------------------------
    const N = level.steps.length;
    const startW = N === 1 ? 5.8 : N === 2 ? 4.4 : 3.8;
    const goalW = N === 1 ? 5.8 : N === 2 ? 4.6 : 4.0;
    const midW = N === 2 ? 3.4 : 2.8;
    const zoneSpan = N === 1 ? 6.6 : N === 2 ? 5.9 : 5.4;

    const totalW = startW + goalW + N * zoneSpan + Math.max(0, N - 1) * midW;
    let cursorX = -totalW / 2;

    // Determine starting elevation (if first step is wind_drop, start high!)
    let curY = level.steps[0].hazard === 'wind_drop' ? 3.4 : 0;
    let maxY = curY;

    // Starting island
    const startCenterX = cursorX + startW / 2;
    const startIsl = createFloatingIsland(startW, 6.4, curY, topHex, botHex);
    startIsl.position.set(startCenterX, 0, 0);
    this.levelRoot.add(startIsl);
    this.decorateBiomeProp(world.id, startCenterX - startW * 0.3, curY, -2.2, 0.95, isDark);

    const promptyStartX = startCenterX - startW * 0.14;
    const promptyStartY = curY;
    cursorX += startW;

    // Build each hazard zone + connecting platforms
    for (let i = 0; i < N; i++) {
      const step = level.steps[i];
      const zoneLeftX = cursorX;
      const zoneCenterX = cursorX + zoneSpan / 2;
      const zoneRightX = cursorX + zoneSpan;

      const isLast = i === N - 1;
      const nextPadW = isLast ? goalW : midW;
      const nextPadCenterX = zoneRightX + nextPadW / 2;

      const entryPos = new THREE.Vector3(zoneLeftX - 0.6, curY, 0);
      let nextY = curY;
      let ringPos = new THREE.Vector3(zoneCenterX, curY, 0);

      const zoneDesc: Partial<ZoneDescriptor> = {
        stepIndex: i,
        hazard: step.hazard,
        entryPos,
      };

      // Build the specific 3D obstacle geometry for step.hazard
      if (step.hazard === 'gap') {
        // Open canyon gap! Put a cute warning post near entry
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.1, 1.25, 6),
          new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 }),
        );
        post.position.set(zoneLeftX - 0.35, curY + 0.62, -1.8);
        const sign = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.48, 0.72),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 }),
        );
        sign.position.set(zoneLeftX - 0.35, curY + 1.15, -1.8);
        this.levelRoot.add(post, sign);
        ringPos.set(zoneCenterX, curY, 0);
      } else if (step.hazard === 'cliff') {
        // Solid lower approach floor + tall vertical cliff face rising +3.2 units!
        nextY = curY + 3.2;
        const approach = createFloatingIsland(zoneSpan, 6.4, curY, topHex, botHex);
        approach.position.set(zoneCenterX, 0, 0);
        this.levelRoot.add(approach);

        const cliffWall = new THREE.Mesh(
          new THREE.BoxGeometry(nextPadW - 0.2, 3.2, 6.2),
          new THREE.MeshStandardMaterial({
            color: isIce ? 0xbae6fd : isVolcano ? 0x44403c : isSpace ? 0x334155 : 0x9c6b49,
            roughness: 0.86,
            bumpMap: this.textures.stoneBump,
            bumpScale: 0.14,
            flatShading: true,
          }),
        );
        cliffWall.position.set(nextPadCenterX, curY + 1.6, 0);
        cliffWall.receiveShadow = true;
        cliffWall.castShadow = true;
        this.levelRoot.add(cliffWall);

        ringPos.set(zoneRightX - 0.65, curY, 0);
      } else if (step.hazard === 'button') {
        // Solid deck with red pressure pad + glowing cyan energy barrier gate
        const deck = createFloatingIsland(zoneSpan, 6.4, curY, topHex, botHex);
        deck.position.set(zoneCenterX, 0, 0);
        this.levelRoot.add(deck);

        const btnX = zoneCenterX - 1.1;
        const btnBase = new THREE.Mesh(
          new THREE.CylinderGeometry(1.25, 1.42, 0.22, 16),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.6 }),
        );
        btnBase.position.set(btnX, curY + 0.12, 0);
        this.levelRoot.add(btnBase);

        const pBtn = new THREE.Mesh(
          new THREE.CylinderGeometry(1.0, 1.08, 0.38, 16),
          new THREE.MeshStandardMaterial({
            color: 0xef4444,
            emissive: 0x991b1b,
            emissiveIntensity: 0.38,
            roughness: 0.3,
          }),
        );
        pBtn.position.set(btnX, curY + 0.38, 0);
        this.levelRoot.add(pBtn);
        zoneDesc.pressureButton = pBtn;

        const gateX = zoneRightX - 0.85;
        const pillarMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.35,
          metalness: 0.75,
        });
        const pL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.4, 0.45), pillarMat);
        pL.position.set(gateX, curY + 1.7, -2.2);
        const pR = pL.clone();
        pR.position.z = 2.2;
        const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 4.9), pillarMat);
        topBar.position.set(gateX, curY + 3.45, 0);
        this.levelRoot.add(pL, pR, topBar);

        const eGate = new THREE.Mesh(
          new THREE.BoxGeometry(0.2, 3.0, 4.0),
          new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            emissive: 0x0284c7,
            emissiveIntensity: 1.1,
            transparent: true,
            opacity: 0.65,
            roughness: 0.1,
          }),
        );
        eGate.position.set(gateX, curY + 1.6, 0);
        this.levelRoot.add(eGate);
        zoneDesc.energyGate = eGate;

        ringPos.set(btnX, curY + 0.56, 0);
      } else if (step.hazard === 'boulder') {
        // Solid bridge deck + cannon bastion firing a rolling boulder
        const deck = createFloatingIsland(zoneSpan, 6.4, curY, topHex, botHex);
        deck.position.set(zoneCenterX, 0, 0);
        this.levelRoot.add(deck);

        const cannonX = zoneRightX - 0.5;
        const barrel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.34, 0.46, 1.8, 12),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.8 }),
        );
        barrel.rotation.z = Math.PI / 2;
        barrel.position.set(cannonX, curY + 1.45, -1.65);
        this.levelRoot.add(barrel);

        const bOrig = new THREE.Vector3(cannonX - 0.9, curY + 1.45, -1.2);
        const boulder = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.68, 1),
          new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.9, flatShading: true }),
        );
        boulder.position.copy(bOrig);
        boulder.castShadow = true;
        this.levelRoot.add(boulder);
        zoneDesc.boulder = boulder;
        zoneDesc.boulderOrigin = bOrig;

        ringPos.set(zoneCenterX - 0.3, curY, 0);
      } else if (step.hazard === 'dark') {
        // Shadowy cave tunnel deck with stone arch + hovering bats
        const deck = createFloatingIsland(zoneSpan, 6.4, curY, 0x334155, 0x1e293b);
        deck.position.set(zoneCenterX, 0, 0);
        this.levelRoot.add(deck);

        const arch = new THREE.Mesh(
          new THREE.TorusGeometry(2.9, 0.55, 6, 12, Math.PI),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.92, flatShading: true }),
        );
        arch.position.set(zoneCenterX, curY, -1.9);
        this.levelRoot.add(arch);

        const bats: THREE.Group[] = [];
        const batMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.7 });
        const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        for (let b = 0; b < 3; b++) {
          const bat = new THREE.Group();
          const body = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), batMat);
          const wL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 0.24), batMat);
          wL.position.set(-0.28, 0.04, 0);
          const wR = wL.clone();
          wR.position.x = 0.28;
          const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), eyeMat);
          e1.position.set(-0.07, 0.05, 0.17);
          const e2 = e1.clone();
          e2.position.x = 0.07;
          bat.add(body, wL, wR, e1, e2);
          bat.position.set(zoneCenterX - 1.2 + b * 1.2, curY + 3.1 + (b % 2) * 0.45, -0.8 + b * 0.4);
          bats.push(bat);
          this.levelRoot.add(bat);
        }
        zoneDesc.caveBats = bats;
        ringPos.set(zoneCenterX - 0.5, curY, 0);
      } else if (step.hazard === 'water') {
        // Shimmering turquoise river channel
        const river = new THREE.Mesh(
          new THREE.BoxGeometry(zoneSpan + 0.35, 0.6, 6.2),
          new THREE.MeshStandardMaterial({
            color: 0x0284c7,
            emissive: 0x0369a1,
            emissiveIntensity: 0.22,
            roughness: 0.14,
            metalness: 0.15,
            transparent: true,
            opacity: 0.88,
          }),
        );
        river.position.set(zoneCenterX, curY - 0.34, 0);
        this.levelRoot.add(river);
        zoneDesc.riverMesh = river;

        for (let f = 0; f < 3; f++) {
          const foam = new THREE.Mesh(
            new THREE.BoxGeometry(0.38, 0.05, 4.8),
            new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.65 }),
          );
          foam.position.set(zoneLeftX + 1.2 + f * (zoneSpan / 3.2), curY - 0.02, 0);
          this.levelRoot.add(foam);
        }
        ringPos.set(zoneLeftX + 1.45, curY - 0.02, 0);
      } else if (step.hazard === 'lava') {
        // Molten lava canyon with slightly elevated jump-pad exit
        nextY = curY + 1.3;
        const lava = new THREE.Mesh(
          new THREE.BoxGeometry(zoneSpan + 0.35, 0.55, 6.2),
          new THREE.MeshStandardMaterial({
            color: 0xff5500,
            emissive: 0xff3d00,
            emissiveIntensity: 1.25,
            roughness: 0.35,
          }),
        );
        lava.position.set(zoneCenterX, curY - 0.75, 0);
        this.levelRoot.add(lava);
        zoneDesc.lavaMesh = lava;

        const lavaLight = new THREE.PointLight(0xff6b00, 10, 18, 1.5);
        lavaLight.position.set(zoneCenterX, curY + 1.0, 0);
        this.levelRoot.add(lavaLight);

        ringPos.set(zoneLeftX - 0.65, curY, 0);
      } else if (step.hazard === 'meteors') {
        // Storm/volcanic deck with falling glowing meteors overhead
        const deck = createFloatingIsland(zoneSpan, 6.4, curY, topHex, botHex);
        deck.position.set(zoneCenterX, 0, 0);
        this.levelRoot.add(deck);

        const meteorMat = new THREE.MeshStandardMaterial({
          color: 0xff7849,
          emissive: 0xf97316,
          emissiveIntensity: 1.4,
          roughness: 0.4,
          flatShading: true,
        });
        const meteors: THREE.Mesh[] = [];
        for (let mIdx = 0; mIdx < 4; mIdx++) {
          const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 0), meteorMat);
          m.position.set(
            zoneLeftX + 0.8 + mIdx * (zoneSpan / 4),
            curY + 5.5 + (mIdx % 3) * 2.0,
            ((mIdx % 2) - 0.5) * 1.4,
          );
          m.userData.baseX = m.position.x;
          m.userData.baseY = curY;
          meteors.push(m);
          this.levelRoot.add(m);
        }
        zoneDesc.meteors = meteors;
        ringPos.set(zoneCenterX - 0.6, curY, 0);
      } else if (step.hazard === 'wind_drop') {
        // Dramatic high cliff drop-off with soft wind ribbons!
        nextY = Math.max(0, curY - 3.4);
        for (let w = 0; w < 3; w++) {
          const ribbon = new THREE.Mesh(
            new THREE.BoxGeometry(2.2, 0.08, 0.25),
            new THREE.MeshBasicMaterial({
              color: 0xe0f2fe,
              transparent: true,
              opacity: 0.62,
            }),
          );
          ribbon.position.set(zoneCenterX, nextY + 1.0 + w * 0.9, -1.2 + w * 1.1);
          this.levelRoot.add(ribbon);
        }
        ringPos.set(zoneLeftX - 0.4, curY + 0.2, 0);
      } else if (step.hazard === 'magnet_gate') {
        // Gap with a floating retracted metallic drawbridge pulled over by magnet!
        const drawbridge = new THREE.Mesh(
          new THREE.BoxGeometry(zoneSpan - 0.4, 0.36, 2.8),
          new THREE.MeshStandardMaterial({
            color: 0x64748b,
            metalness: 0.82,
            roughness: 0.24,
            emissive: 0x0284c7,
            emissiveIntensity: 0.18,
          }),
        );
        // Starts retracted high/angled on the right side
        drawbridge.position.set(zoneRightX - 0.3, curY + 2.5, 0);
        drawbridge.rotation.z = 1.25;
        this.levelRoot.add(drawbridge);
        zoneDesc.magnetGate = drawbridge;

        ringPos.set(zoneLeftX - 0.55, curY, 0);
      } else if (step.hazard === 'laser') {
        // Sci-fi deck with dual pulsing crimson laser gate pillars
        const deck = createFloatingIsland(zoneSpan, 6.4, curY, topHex, botHex);
        deck.position.set(zoneCenterX, 0, 0);
        this.levelRoot.add(deck);

        const postMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          metalness: 0.85,
          roughness: 0.2,
        });
        const lL = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 3.2, 8), postMat);
        lL.position.set(zoneCenterX + 0.4, curY + 1.6, -2.1);
        const lR = lL.clone();
        lR.position.z = 2.1;
        this.levelRoot.add(lL, lR);

        const laserMat = new THREE.MeshBasicMaterial({
          color: 0xf43f5e,
          transparent: true,
          opacity: 0.88,
        });
        const beams: THREE.Mesh[] = [];
        for (let b = 0; b < 3; b++) {
          const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.2, 8), laserMat);
          beam.rotation.x = Math.PI / 2;
          beam.position.set(zoneCenterX + 0.4, curY + 0.75 + b * 0.85, 0);
          beams.push(beam);
          this.levelRoot.add(beam);
        }
        zoneDesc.laserBeams = beams;
        ringPos.set(zoneCenterX - 1.1, curY, 0);
      } else if (step.hazard === 'space_launch') {
        // Cosmic launch pad + elevated upper asteroid destination (+3.6 units!)
        nextY = curY + 3.6;
        const pad = new THREE.Mesh(
          new THREE.CylinderGeometry(1.55, 1.85, 0.28, 16),
          new THREE.MeshStandardMaterial({
            color: 0x334155,
            metalness: 0.75,
            roughness: 0.25,
          }),
        );
        pad.position.set(zoneLeftX - 0.5, curY + 0.14, 0);
        this.levelRoot.add(pad);

        // Glowing directional thruster chevron rings floating up toward the asteroid
        for (let r = 0; r < 2; r++) {
          const guide = new THREE.Mesh(
            new THREE.TorusGeometry(1.3, 0.08, 8, 24),
            new THREE.MeshBasicMaterial({
              color: 0x818cf8,
              transparent: true,
              opacity: 0.55,
            }),
          );
          guide.position.set(zoneCenterX, curY + 1.5 + r * 1.4, 0);
          guide.rotation.y = Math.PI / 2;
          this.levelRoot.add(guide);
        }
        ringPos.set(zoneLeftX - 0.5, curY + 0.26, 0);
      } else if (step.hazard === 'wind_storm') {
        // Stormy open ridge deck battered by horizontal gusts
        const deck = createFloatingIsland(zoneSpan, 6.4, curY, topHex, botHex);
        deck.position.set(zoneCenterX, 0, 0);
        this.levelRoot.add(deck);

        // Wind marker mast on the far edge
        const vane = createStormVaneProp(0.85);
        vane.position.set(zoneRightX - 0.9, curY, -2.1);
        this.levelRoot.add(vane);
        ringPos.set(zoneCenterX - 0.35, curY, 0);
      } else if (step.hazard === 'lava_lift') {
        // Glowing molten river canyon requiring an insulated elevator to ascend!
        nextY = curY + 3.2;
        const lava = new THREE.Mesh(
          new THREE.BoxGeometry(zoneSpan + 0.35, 0.55, 6.2),
          new THREE.MeshStandardMaterial({
            color: 0xff5500,
            emissive: 0xff3d00,
            emissiveIntensity: 1.3,
            roughness: 0.32,
          }),
        );
        lava.position.set(zoneCenterX, curY - 0.72, 0);
        this.levelRoot.add(lava);
        zoneDesc.lavaMesh = lava;

        const liftLight = new THREE.PointLight(0xff6b00, 9, 16, 1.5);
        liftLight.position.set(zoneCenterX, curY + 1.2, 0);
        this.levelRoot.add(liftLight);

        const liftBase = new THREE.Mesh(
          new THREE.BoxGeometry(2.6, 0.4, 3.0),
          new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.28 }),
        );
        liftBase.position.set(zoneCenterX - 0.4, curY - 0.15, 0);
        this.levelRoot.add(liftBase);

        ringPos.set(zoneCenterX - 0.4, curY + 0.05, 0);
      } else if (step.hazard === 'river_current') {
        // Surging rapid river channel with bright directional foam crests
        const river = new THREE.Mesh(
          new THREE.BoxGeometry(zoneSpan + 0.35, 0.62, 6.2),
          new THREE.MeshStandardMaterial({
            color: 0x0ea5e9,
            emissive: 0x0369a1,
            emissiveIntensity: 0.28,
            roughness: 0.12,
            metalness: 0.18,
            transparent: true,
            opacity: 0.9,
          }),
        );
        river.position.set(zoneCenterX, curY - 0.34, 0);
        this.levelRoot.add(river);
        zoneDesc.riverMesh = river;

        const foamBars: THREE.Mesh[] = [];
        for (let f = 0; f < 5; f++) {
          const foam = new THREE.Mesh(
            new THREE.BoxGeometry(0.45, 0.06, 1.35),
            new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.8 }),
          );
          foam.position.set(
            zoneLeftX + 0.9 + f * (zoneSpan / 5),
            curY - 0.01,
            ((f % 3) - 1) * 1.45,
          );
          foamBars.push(foam);
          this.levelRoot.add(foam);
        }
        zoneDesc.foamBars = foamBars;
        ringPos.set(zoneLeftX + 1.4, curY - 0.02, 0);
      }

      // Dynamic environmental hazard overlays (for both existing Worlds 1-7 and World 8)
      const dynHazards = step.dynamicHazards ?? [];
      if (dynHazards.includes('wind_gust') || step.hazard === 'wind_storm') {
        const ribbons: THREE.Mesh[] = [];
        for (let w = 0; w < 5; w++) {
          const r = new THREE.Mesh(
            new THREE.BoxGeometry(2.1 + (w % 2) * 0.8, 0.09, 0.18),
            new THREE.MeshBasicMaterial({
              color: 0xe0f2fe,
              transparent: true,
              opacity: 0.72,
            }),
          );
          r.position.set(
            zoneCenterX - 1.5 + w * 0.85,
            curY + 0.75 + (w % 4) * 0.65,
            ((w % 3) - 1) * 1.3,
          );
          r.userData.baseX = zoneLeftX;
          ribbons.push(r);
          this.levelRoot.add(r);
        }
        zoneDesc.windRibbons = ribbons;
      }
      if ((dynHazards.includes('lava_river') || step.hazard === 'lava_lift') && !zoneDesc.lavaEmbers) {
        const embers: THREE.Mesh[] = [];
        const emberMat = new THREE.MeshBasicMaterial({ color: 0xfdba74, transparent: true, opacity: 0.88 });
        for (let e = 0; e < 6; e++) {
          const em = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), emberMat);
          em.position.set(
            zoneLeftX + 0.7 + e * (zoneSpan / 6),
            curY - 0.2 + (e % 3) * 0.6,
            ((e % 3) - 1) * 1.5,
          );
          em.userData.baseY = curY - 0.4;
          embers.push(em);
          this.levelRoot.add(em);
        }
        zoneDesc.lavaEmbers = embers;
      }
      if (dynHazards.includes('water_river') && !zoneDesc.foamBars) {
        const foamBars: THREE.Mesh[] = [];
        for (let f = 0; f < 4; f++) {
          const foam = new THREE.Mesh(
            new THREE.BoxGeometry(0.36, 0.05, 1.15),
            new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.75 }),
          );
          foam.position.set(
            zoneLeftX + 1.0 + f * (zoneSpan / 4),
            curY - 0.01,
            ((f % 2) - 0.5) * 2.2,
          );
          foamBars.push(foam);
          this.levelRoot.add(foam);
        }
        zoneDesc.foamBars = foamBars;
      }

      // Create the next platform (either middle connecting island or final Goal island)
      const nextIsl = createFloatingIsland(nextPadW, 6.4, nextY, topHex, botHex);
      nextIsl.position.set(nextPadCenterX, 0, 0);
      this.levelRoot.add(nextIsl);

      if (isLast) {
        this.decorateBiomeProp(world.id, nextPadCenterX + nextPadW * 0.28, nextY, -2.2, 1.05, isDark);
      } else {
        this.decorateBiomeProp(world.id, nextPadCenterX, nextY, -2.35, 0.78, isDark);
      }

      const ringMesh = this.createHologramRing(ringPos, i);
      const exitPos = new THREE.Vector3(zoneRightX + (isLast ? 0.65 : nextPadW * 0.42), nextY, 0);

      this.zones.push({
        ...(zoneDesc as ZoneDescriptor),
        ringPos,
        ringMesh,
        exitPos,
        zoneCenterX,
        zoneSpan,
      });

      curY = nextY;
      if (curY > maxY) maxY = curY;
      cursorX = zoneRightX + nextPadW;
    }

    // Place the Golden Star Goal on the final island
    const goal = createStarGoalLandmark();
    this.starMesh = goal.starMesh;
    this.goalPos.set(totalW / 2 - goalW * 0.34, curY, 0);
    goal.group.position.copy(this.goalPos);
    this.levelRoot.add(goal.group);

    // Dynamic camera framing scaled smoothly to 1, 2, or 3 step width & max height
    this.levelCamDist = N === 1 ? 19.6 : N === 2 ? 24.8 : 29.5;
    this.levelCamY = (N === 1 ? 6.9 : N === 2 ? 8.3 : 9.6) + maxY * 0.42;
    this.levelLookY = (N === 1 ? 0.5 : 0.75) + maxY * 0.36;

    this.resetPrompty(promptyStartX, promptyStartY, 0);
  }

  private resetPrompty(x: number, y: number, z: number): void {
    this.prompty.root.position.set(x, y, z);
    this.prompty.root.rotation.set(0, 0, 0);
    this.prompty.body.position.set(0, 0, 0);
    this.prompty.body.scale.set(1, 1, 1);
    this.prompty.body.rotation.set(0, 0, 0);
    this.prompty.head.rotation.set(0, 0, 0);
    this.prompty.leftArm.rotation.set(0, 0, 0);
    this.prompty.rightArm.rotation.set(0, 0, 0);
    this.prompty.leftLeg.rotation.set(0, 0, 0);
    this.prompty.rightLeg.rotation.set(0, 0, 0);
    this.petWorldPos.set(x - 0.95, y + 2.0, z + 0.78);
    if (this.petGroup) {
      this.petGroup.position.copy(this.petWorldPos);
    }
  }

  private clearBuiltObjects(): void {
    this.clearGroup(this.buildGroup);
    this.builtEntries.clear();
    this.sandboxObj = null;
    this.laserBeam.visible = false;
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      child.traverse((node) => {
        const mesh = node as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else if (mesh.material) {
            mesh.material.dispose();
          }
        }
        const pts = node as THREE.Points;
        if (pts.isPoints) {
          pts.geometry?.dispose();
          if (Array.isArray(pts.material)) {
            pts.material.forEach((m) => m.dispose());
          } else if (pts.material) {
            pts.material.dispose();
          }
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // MULTI-OBJECT PRINT & SEQUENTIAL PARTIAL-SUCCESS SIMULATION
  // ---------------------------------------------------------------------------

  public runSimulation(
    result: EvaluationResult,
    onComplete: (res: EvaluationResult) => void,
  ): void {
    this.loadLevel(result.levelId);

    let firstBeamPos: THREE.Vector3 | null = null;

    for (const sr of result.stepResults) {
      const zone = this.zones[sr.stepIndex];
      if (!zone) continue;

      if (sr.missing) {
        // Highlight missing zone ring in vivid orange so the player sees what was forgotten
        (zone.ringMesh.material as THREE.MeshBasicMaterial).color.setHex(0xf97316);
        zone.ringMesh.visible = true;
        continue;
      }

      const built = buildPromptedObject(
        sr.parsed.object,
        sr.parsed.material,
        sr.parsed.trait,
        this.textures,
      );
      const pos = zone.ringPos.clone();

      // Adjust initial placement for dramatic action
      if (zone.hazard === 'button' && sr.parsed.object === 'weight') {
        pos.y += 1.9;
      } else if (zone.hazard === 'gap' && sr.parsed.object === 'bridge' && sr.outcome === 'fail_too_short') {
        pos.x -= 1.35;
      }

      built.group.position.copy(pos);
      built.group.scale.set(0.01, 0.01, 0.01);
      this.buildGroup.add(built.group);

      this.builtEntries.set(sr.stepIndex, {
        stepIndex: sr.stepIndex,
        group: built.group,
        baseScale: new THREE.Vector3(built.baseScaleX, built.baseScaleY, built.baseScaleZ),
        originPos: pos.clone(),
        material: sr.parsed.material,
      });

      zone.ringMesh.visible = false;
      if (!firstBeamPos) firstBeamPos = pos;
      this.spawnBurst(pos.x, pos.y + 1.0, pos.z, 16, 0x38bdf8, 4.2);
    }

    if (firstBeamPos) {
      this.laserBeam.position.set(firstBeamPos.x, firstBeamPos.y + 3.0, firstBeamPos.z);
      this.laserBeam.visible = true;
    }

    soundEngine.playLaserPrint();

    this.sim = {
      result,
      phase: 'printing',
      timer: 0,
      activeStepIdx: 0,
      stepTimer: 0,
      walkAudioTimer: 0,
      stepSoundPlayed: false,
      resultDelivered: false,
      onComplete,
    };
  }

  private spawnBurst(
    x: number,
    y: number,
    z: number,
    count: number,
    hexColor: number,
    speed = 5,
  ): void {
    for (let i = 0; i < count; i++) {
      const p = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % PARTICLE_COUNT;
      p.active = true;
      p.pos.set(x, y, z);
      const angle = Math.random() * Math.PI * 2;
      const spd = speed * (0.4 + Math.random() * 0.8);
      p.vel.set(Math.cos(angle) * spd, speed * (0.45 + Math.random() * 0.85), Math.sin(angle) * spd);
      p.life = 0;
      p.maxLife = 0.65 + Math.random() * 0.55;
      p.scale = 0.65 + Math.random() * 0.8;
      p.color.setHex(hexColor);
    }
  }

  private updateParticles(dt: number): void {
    let anyChange = false;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      anyChange = true;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        this._dummy.position.set(0, -100, 0);
        this._dummy.scale.setScalar(0.001);
        this._dummy.updateMatrix();
        this.particleMesh.setMatrixAt(i, this._dummy.matrix);
        continue;
      }
      p.vel.y -= 9.8 * dt;
      p.pos.addScaledVector(p.vel, dt);
      const fade = 1 - p.life / p.maxLife;
      this._dummy.position.copy(p.pos);
      this._dummy.rotation.set(p.life * 6, p.life * 4, 0);
      this._dummy.scale.setScalar(Math.max(0.01, p.scale * fade));
      this._dummy.updateMatrix();
      this.particleMesh.setMatrixAt(i, this._dummy.matrix);
      this.particleMesh.setColorAt(i, p.color);
    }
    if (anyChange) {
      this.particleMesh.instanceMatrix.needsUpdate = true;
      if (this.particleMesh.instanceColor) {
        this.particleMesh.instanceColor.needsUpdate = true;
      }
    }
  }

  private updateWalkGait(speedFactor: number, dt: number): void {
    const phase = this.elapsed * 11 * speedFactor;
    this.prompty.leftLeg.rotation.z = Math.sin(phase) * 0.65;
    this.prompty.rightLeg.rotation.z = -Math.sin(phase) * 0.65;
    this.prompty.leftArm.rotation.z = -Math.sin(phase) * 0.55;
    this.prompty.rightArm.rotation.z = Math.sin(phase) * 0.55;
    this.prompty.body.position.y = Math.abs(Math.sin(phase)) * 0.1;
    if (this.sim) {
      this.sim.walkAudioTimer += dt;
      if (this.sim.walkAudioTimer > 0.24) {
        this.sim.walkAudioTimer = 0;
        soundEngine.playStep();
      }
    }
  }

  private updateSimulation(dt: number): void {
    if (!this.sim) return;
    const sim = this.sim;
    const res = sim.result;
    sim.timer += dt;

    if (sim.phase === 'printing') {
      const p = Math.min(1, sim.timer / 0.72);
      const ease = 1 - Math.pow(1 - p, 3);
      for (const entry of this.builtEntries.values()) {
        entry.group.scale.set(
          entry.baseScale.x * ease,
          entry.baseScale.y * ease,
          entry.baseScale.z * ease,
        );
      }
      this.laserBeam.rotation.y += dt * 5;
      this.laserBeam.scale.set(1 - p * 0.35, 1, 1 - p * 0.35);

      if (p >= 1) {
        this.laserBeam.visible = false;
        sim.phase = 'acting';
        sim.activeStepIdx = 0;
        sim.stepTimer = 0;
        sim.stepSoundPlayed = false;
      }
      return;
    }

    if (sim.phase === 'acting') {
      // Jelly wobble on any jelly object currently built
      for (const entry of this.builtEntries.values()) {
        if (entry.material === 'jelly') {
          const wob = Math.sin(sim.timer * 18) * 0.2;
          entry.group.scale.set(
            entry.baseScale.x * (1 + wob),
            entry.baseScale.y * (1 - wob * 0.8),
            entry.baseScale.z * (1 + wob),
          );
        }
      }

      const sr = res.stepResults[sim.activeStepIdx];
      const zone = this.zones[sim.activeStepIdx];
      const entry = this.builtEntries.get(sim.activeStepIdx) ?? null;

      if (!sr || !zone) {
        // Finished all steps -> Victory!
        this.finishSimulationVictory(sim, res);
        return;
      }

      sim.stepTimer += dt;
      const stepDuration = res.stepResults.length === 1 ? 1.85 : 1.35;

      if (sr.passed) {
        this.animateZoneSuccess(zone, entry, sim, sim.stepTimer, stepDuration, dt);
        if (sim.stepTimer >= stepDuration) {
          // Step cleared! Celebrate with a mini burst and move to next zone!
          this.prompty.root.rotation.set(0, 0, 0);
          this.prompty.root.position.copy(zone.exitPos);
          this.spawnBurst(zone.exitPos.x, zone.exitPos.y + 1.4, 0, 14, 0x22c55e, 4.2);

          sim.activeStepIdx += 1;
          sim.stepTimer = 0;
          sim.stepSoundPlayed = false;

          if (sim.activeStepIdx >= res.stepResults.length) {
            this.finishSimulationVictory(sim, res);
          }
        }
      } else {
        this.animateZoneFailure(zone, entry, sr, sim, sim.stepTimer, dt);
        if (sim.stepTimer >= 1.55) {
          sim.phase = 'done';
          if (!sim.resultDelivered) {
            sim.resultDelivered = true;
            sim.onComplete(res);
          }
        }
      }
    } else if (sim.phase === 'done' && res.passed) {
      this.prompty.body.position.y = Math.abs(Math.sin(this.elapsed * 9)) * 0.45;
      this.prompty.leftArm.rotation.z = 2.6 + Math.sin(this.elapsed * 12) * 0.25;
      this.prompty.rightArm.rotation.z = -2.6 - Math.sin(this.elapsed * 12) * 0.25;
    }
  }

  private finishSimulationVictory(sim: ActiveSimulation, res: EvaluationResult): void {
    this.prompty.root.position.set(this.goalPos.x - 0.9, this.goalPos.y, 0);
    this.prompty.root.rotation.set(0, 0, 0);
    sim.phase = 'done';
    if (!sim.resultDelivered) {
      sim.resultDelivered = true;
      soundEngine.playVictory();
      this.spawnBurst(
        this.prompty.root.position.x,
        this.prompty.root.position.y + 1.8,
        0,
        36,
        0xfacc15,
        7.2,
      );
      this.spawnBurst(
        this.prompty.root.position.x,
        this.prompty.root.position.y + 1.6,
        0,
        24,
        0x38bdf8,
        6.4,
      );
      sim.onComplete(res);
    }
  }

  private animateZoneSuccess(
    zone: ZoneDescriptor,
    entry: BuiltObjectEntry | null,
    sim: ActiveSimulation,
    t: number,
    dur: number,
    dt: number,
  ): void {
    const p = Math.min(1, t / dur);
    const sx = zone.entryPos.x;
    const sy = zone.entryPos.y;
    const ex = zone.exitPos.x;
    const ey = zone.exitPos.y;

    if (zone.hazard === 'gap') {
      this.prompty.root.position.set(THREE.MathUtils.lerp(sx, ex, p), sy, 0);
      this.updateWalkGait(1, dt);
    } else if (zone.hazard === 'cliff') {
      if (p < 0.35) {
        const k = p / 0.35;
        this.prompty.root.position.set(THREE.MathUtils.lerp(sx, zone.ringPos.x - 0.3, k), sy, 0);
        this.updateWalkGait(1, dt);
      } else if (p < 0.8) {
        const k = (p - 0.35) / 0.45;
        this.prompty.root.position.set(zone.ringPos.x - 0.25, THREE.MathUtils.lerp(sy, ey, k), 0);
        this.prompty.leftArm.rotation.z = 1.6 + Math.sin(t * 18) * 0.6;
        this.prompty.rightArm.rotation.z = 1.6 - Math.sin(t * 18) * 0.6;
      } else {
        const k = (p - 0.8) / 0.2;
        this.prompty.root.position.set(THREE.MathUtils.lerp(zone.ringPos.x - 0.25, ex, k), ey, 0);
        this.updateWalkGait(1, dt);
      }
    } else if (zone.hazard === 'button') {
      if (p < 0.3) {
        const k = p / 0.3;
        if (entry) {
          entry.group.position.y = THREE.MathUtils.lerp(entry.originPos.y, zone.ringPos.y - 0.2, k * k);
        }
        if (k >= 0.9 && !sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playHeavyThud();
          this.trauma = 0.48;
          this.hitstop = 0.04;
          this.spawnBurst(zone.ringPos.x, zone.ringPos.y, 0, 18, 0xf59e0b, 5.2);
        }
      } else {
        if (zone.pressureButton) {
          zone.pressureButton.position.y = THREE.MathUtils.damp(
            zone.pressureButton.position.y,
            sy + 0.22,
            10,
            dt,
          );
        }
        if (zone.energyGate) {
          zone.energyGate.position.y = THREE.MathUtils.damp(zone.energyGate.position.y, sy + 5.2, 6, dt);
          zone.energyGate.scale.y = THREE.MathUtils.damp(zone.energyGate.scale.y, 0.05, 8, dt);
        }
        const walkK = (p - 0.3) / 0.7;
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(sx, ex, walkK),
          sy,
          Math.sin(walkK * Math.PI) * 1.4,
        );
        this.updateWalkGait(1, dt);
      }
    } else if (zone.hazard === 'boulder') {
      if (zone.boulder && zone.boulderOrigin) {
        if (p < 0.38) {
          const k = p / 0.38;
          zone.boulder.position.x = THREE.MathUtils.lerp(zone.boulderOrigin.x, zone.ringPos.x + 0.8, k);
          zone.boulder.position.y = sy + 1.4 + Math.sin(k * Math.PI) * 0.9;
          zone.boulder.position.z = THREE.MathUtils.lerp(zone.boulderOrigin.z, 0, k);
          zone.boulder.rotation.z += dt * 10;
        } else {
          if (!sim.stepSoundPlayed) {
            sim.stepSoundPlayed = true;
            soundEngine.playHeavyThud();
            this.trauma = 0.45;
            this.hitstop = 0.045;
            this.spawnBurst(zone.ringPos.x + 0.5, sy + 1.5, 0, 20, 0xe2e8f0, 5.8);
          }
          const k2 = (p - 0.38) / 0.62;
          zone.boulder.position.x = zone.ringPos.x + 0.8 + k2 * 3.5;
          zone.boulder.position.y = Math.max(-8, sy + 1.4 + k2 * 1.6 - 10 * k2 * k2);
          zone.boulder.position.z = -k2 * 3.0;
        }
      }
      if (p > 0.32) {
        const walkK = (p - 0.32) / 0.68;
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(sx, ex, walkK),
          sy,
          Math.sin(walkK * Math.PI) * 1.5,
        );
        this.updateWalkGait(1, dt);
      }
    } else if (zone.hazard === 'dark') {
      if (!sim.stepSoundPlayed) {
        sim.stepSoundPlayed = true;
        this.sunLight.intensity = 1.25;
        this.hemiLight.intensity = 0.88;
        this.spawnBurst(zone.ringPos.x, sy + 1.8, 0, 22, 0xfacc15, 4.8);
      }
      if (zone.caveBats) {
        for (const bat of zone.caveBats) {
          bat.position.y += dt * 3.8;
          bat.position.z -= dt * 2.5;
        }
      }
      this.prompty.root.position.set(THREE.MathUtils.lerp(sx, ex, p), sy, 0);
      this.updateWalkGait(1, dt);
    } else if (zone.hazard === 'water') {
      if (p < 0.22) {
        const k = p / 0.22;
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(sx, zone.ringPos.x, k),
          sy + Math.sin(k * Math.PI) * 0.75,
          0,
        );
      } else if (p < 0.84) {
        const k = (p - 0.22) / 0.62;
        const boatX = THREE.MathUtils.lerp(zone.ringPos.x, ex - 0.9, k);
        const bob = Math.sin(t * 7) * 0.12;
        if (entry) {
          entry.group.position.set(boatX, sy + bob, 0);
          entry.group.rotation.z = Math.sin(t * 5) * 0.08;
        }
        this.prompty.root.position.set(boatX - 0.25, sy + 0.5 + bob, 0);
        this.prompty.rightArm.rotation.z = 2.2;
        if (!sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playSplash();
          this.spawnBurst(boatX, sy + 0.2, 0, 14, 0xe0f2fe, 4.0);
        }
      } else {
        const k = (p - 0.84) / 0.16;
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(ex - 0.9, ex, k),
          sy + Math.sin(k * Math.PI) * 0.7,
          0,
        );
      }
    } else if (zone.hazard === 'lava') {
      if (p < 0.22) {
        const k = p / 0.22;
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(sx, zone.ringPos.x, k),
          sy + Math.sin(k * Math.PI) * 0.7,
          0,
        );
      } else {
        const k = (p - 0.22) / 0.78;
        if (!sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playBoing();
          this.trauma = 0.42;
          this.spawnBurst(zone.ringPos.x, sy + 0.9, 0, 20, 0xfacc15, 5.8);
        }
        if (entry) {
          const bounceWave = Math.sin(Math.min(1, k * 4) * Math.PI * 2) * 0.24 * (1 - k);
          entry.group.scale.y = entry.baseScale.y * (1 - bounceWave);
        }
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(zone.ringPos.x, ex, k),
          THREE.MathUtils.lerp(sy + 0.8, ey, k) + Math.sin(k * Math.PI) * 4.8,
          0,
        );
        this.prompty.root.rotation.z = -k * Math.PI * 2;
      }
    } else if (zone.hazard === 'meteors') {
      const wx = THREE.MathUtils.lerp(sx, ex, p);
      this.prompty.root.position.set(wx, sy, 0);
      if (entry) entry.group.position.set(wx + 0.3, sy + 0.2, 0);
      this.updateWalkGait(1, dt);
      if (p > 0.35 && !sim.stepSoundPlayed) {
        sim.stepSoundPlayed = true;
        soundEngine.playHeavyThud();
        this.trauma = 0.32;
        this.spawnBurst(wx + 0.3, sy + 3.4, 0, 20, 0xf97316, 5.8);
      }
    } else if (zone.hazard === 'wind_drop') {
      // Gentle parachute glide down from high ledge!
      const gx = THREE.MathUtils.lerp(sx, ex, p);
      const gy = THREE.MathUtils.lerp(sy, ey, Math.pow(p, 0.85)) + Math.sin(p * Math.PI) * 0.9;
      this.prompty.root.position.set(gx, gy, 0);
      this.prompty.root.rotation.z = Math.sin(t * 4) * 0.14;
      this.prompty.leftArm.rotation.z = 2.6;
      this.prompty.rightArm.rotation.z = -2.6;
      if (entry) {
        entry.group.position.set(gx, gy + 0.55, 0);
        entry.group.rotation.z = Math.sin(t * 4) * 0.14;
      }
      if (!sim.stepSoundPlayed) {
        sim.stepSoundPlayed = true;
        soundEngine.playClick(1.25);
        this.spawnBurst(gx, gy + 1.5, 0, 14, 0xe0f2fe, 3.8);
      }
    } else if (zone.hazard === 'magnet_gate') {
      // Magnet pulls metal drawbridge flat into place, then Prompty walks right across!
      if (p < 0.42) {
        const k = p / 0.42;
        if (zone.magnetGate) {
          zone.magnetGate.position.x = THREE.MathUtils.lerp(
            ex - 0.9,
            (sx + ex) / 2,
            k,
          );
          zone.magnetGate.position.y = THREE.MathUtils.lerp(sy + 2.5, sy - 0.18, k);
          zone.magnetGate.rotation.z = THREE.MathUtils.lerp(1.25, 0, k);
        }
        if (k > 0.7 && !sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playHeavyThud();
          this.trauma = 0.38;
          this.spawnBurst((sx + ex) / 2, sy + 0.5, 0, 20, 0x38bdf8, 5.2);
        }
      } else {
        const walkK = (p - 0.42) / 0.58;
        this.prompty.root.position.set(THREE.MathUtils.lerp(sx, ex, walkK), sy, 0);
        this.updateWalkGait(1, dt);
      }
    } else if (zone.hazard === 'laser') {
      // Prompty walks right through the laser beams wrapped inside the glowing energy shield dome!
      const wx = THREE.MathUtils.lerp(sx, ex, p);
      this.prompty.root.position.set(wx, sy, 0);
      if (entry) entry.group.position.set(wx, sy, 0);
      this.updateWalkGait(1, dt);
      if (p > 0.45 && !sim.stepSoundPlayed) {
        sim.stepSoundPlayed = true;
        soundEngine.playClick(1.5);
        this.spawnBurst(wx + 0.5, sy + 1.5, 0, 22, 0x67e8f9, 5.8);
      }
    } else if (zone.hazard === 'space_launch') {
      // Prompty hops onto the rocket and blasts upward in a dazzling arc to the upper asteroid!
      if (!sim.stepSoundPlayed) {
        sim.stepSoundPlayed = true;
        soundEngine.playBoing();
        this.trauma = 0.48;
      }
      const rx = THREE.MathUtils.lerp(zone.ringPos.x, ex, p);
      const ry = THREE.MathUtils.lerp(sy, ey, Math.pow(p, 0.75)) + Math.sin(p * Math.PI) * 2.2;
      this.prompty.root.position.set(rx, ry + 0.35, 0);
      if (entry) {
        entry.group.position.set(rx, ry, 0);
        entry.group.rotation.z = -0.35 * Math.sin(p * Math.PI);
      }
      if (Math.random() < 0.45) {
        this.spawnBurst(rx, ry - 0.3, 0, 3, 0xf97316, 3.2);
      }
    } else if (zone.hazard === 'wind_storm') {
      // Anchor/tent/shelter holds rock solid against rushing gusts while Prompty walks past!
      const wx = THREE.MathUtils.lerp(sx, ex, p);
      this.prompty.root.position.set(wx, sy, 0);
      this.updateWalkGait(1, dt);
      if (p > 0.35 && !sim.stepSoundPlayed) {
        sim.stepSoundPlayed = true;
        soundEngine.playHeavyThud();
        this.trauma = 0.26;
        this.spawnBurst(zone.ringPos.x, sy + 1.0, 0, 16, 0xbae6fd, 5.4);
      }
    } else if (zone.hazard === 'lava_lift') {
      // Elevator cab glides smoothly above glowing magma to the elevated platform!
      if (p < 0.22) {
        const k = p / 0.22;
        this.prompty.root.position.set(THREE.MathUtils.lerp(sx, zone.ringPos.x, k), sy, 0);
        this.updateWalkGait(1, dt);
      } else if (p < 0.8) {
        const k = (p - 0.22) / 0.58;
        const liftY = THREE.MathUtils.lerp(sy + 0.42, ey + 0.2, k);
        if (entry) {
          const cab = entry.group.getObjectByName('elevatorCab');
          if (cab) {
            cab.position.y = THREE.MathUtils.lerp(0.42, ey - sy + 0.2, k);
          } else {
            entry.group.position.y = THREE.MathUtils.lerp(entry.originPos.y, ey, k);
          }
        }
        this.prompty.root.position.set(zone.ringPos.x, liftY, 0);
        this.prompty.rightArm.rotation.z = 2.0;
        if (!sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playClick(1.2);
          this.spawnBurst(zone.ringPos.x, sy + 0.5, 0, 16, 0x38bdf8, 4.4);
        }
      } else {
        const k = (p - 0.8) / 0.2;
        this.prompty.root.position.set(THREE.MathUtils.lerp(zone.ringPos.x, ex, k), ey, 0);
        this.updateWalkGait(1, dt);
      }
    } else if (zone.hazard === 'river_current') {
      // Sail skiff glides swiftly across surging whitewater foam!
      if (p < 0.2) {
        const k = p / 0.2;
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(sx, zone.ringPos.x, k),
          sy + Math.sin(k * Math.PI) * 0.7,
          0,
        );
      } else if (p < 0.86) {
        const k = (p - 0.2) / 0.66;
        const sxPos = THREE.MathUtils.lerp(zone.ringPos.x, ex - 0.85, k);
        const bob = Math.sin(t * 8.5) * 0.14;
        if (entry) {
          entry.group.position.set(sxPos, sy + bob, 0);
          entry.group.rotation.z = Math.sin(t * 6) * 0.08;
        }
        this.prompty.root.position.set(sxPos - 0.22, sy + 0.48 + bob, 0);
        this.prompty.rightArm.rotation.z = 2.3;
        if (!sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playSplash();
          this.spawnBurst(sxPos, sy + 0.25, 0, 18, 0xbae6fd, 5.0);
        }
      } else {
        const k = (p - 0.86) / 0.14;
        this.prompty.root.position.set(
          THREE.MathUtils.lerp(ex - 0.85, ex, k),
          sy + Math.sin(k * Math.PI) * 0.65,
          0,
        );
      }
    }
  }

  private animateZoneFailure(
    zone: ZoneDescriptor,
    entry: BuiltObjectEntry | null,
    sr: StepEvaluationResult,
    sim: ActiveSimulation,
    t: number,
    dt: number,
  ): void {
    const out = sr.outcome;
    const obj = entry?.group ?? null;

    if (out === 'fail_missing_step' || !obj) {
      // Prompty approaches the empty glowing orange ring and waves confusedly
      this.prompty.root.position.x = THREE.MathUtils.damp(
        this.prompty.root.position.x,
        zone.entryPos.x,
        5,
        dt,
      );
      this.prompty.root.position.y = zone.entryPos.y;
      if (!sim.stepSoundPlayed && t > 0.35) {
        sim.stepSoundPlayed = true;
        soundEngine.playBoing();
        this.spawnBurst(zone.ringPos.x, zone.ringPos.y + 0.6, 0, 16, 0xf97316, 4.4);
      }
      this.prompty.head.rotation.z = Math.sin(t * 10) * 0.35;
      this.prompty.rightArm.rotation.z = 2.2 + Math.sin(t * 12) * 0.3;
      return;
    }

    if (out === 'fail_sink') {
      if (!sim.stepSoundPlayed && t > 0.3) {
        sim.stepSoundPlayed = true;
        soundEngine.playSplash();
        this.spawnBurst(obj.position.x, zone.entryPos.y + 0.2, 0, 20, 0xe0f2fe, 4.8);
      }
      obj.position.y = THREE.MathUtils.damp(obj.position.y, zone.entryPos.y - 2.6, 3.4, dt);
      obj.rotation.z = THREE.MathUtils.damp(obj.rotation.z, 0.55, 3.5, dt);
      this.prompty.head.rotation.y = Math.sin(t * 9) * 0.55;
    } else if (out === 'fail_burn' || out === 'fail_shield_break') {
      if (!sim.stepSoundPlayed && t > 0.3) {
        sim.stepSoundPlayed = true;
        soundEngine.playSizzle();
        this.trauma = 0.4;
        this.spawnBurst(obj.position.x, obj.position.y + 1.8, 0, 22, 0xf97316, 5.5);
      }
      obj.scale.y = THREE.MathUtils.damp(obj.scale.y, 0.25, 3.8, dt);
      obj.rotation.z += dt * 1.6;
      this.prompty.body.scale.y = 0.78;
    } else if (out === 'fail_wind_flip') {
      if (!sim.stepSoundPlayed && t > 0.3) {
        sim.stepSoundPlayed = true;
        soundEngine.playBoing();
        this.spawnBurst(obj.position.x, obj.position.y + 1.8, 0, 16, 0x94a3b8, 6.0);
      }
      obj.rotation.z = THREE.MathUtils.damp(obj.rotation.z, Math.PI, 6.5, dt);
      obj.position.y += dt * 3.8;
      obj.position.x -= dt * 2.4;
      this.prompty.head.rotation.z = Math.sin(t * 8) * 0.35;
    } else if (out === 'fail_heavy_parachute') {
      if (!sim.stepSoundPlayed && t > 0.3) {
        sim.stepSoundPlayed = true;
        soundEngine.playHeavyThud();
        this.trauma = 0.48;
        this.spawnBurst(obj.position.x, zone.exitPos.y + 0.4, 0, 20, 0x94a3b8, 5.2);
      }
      const k = Math.min(1, t / 0.8);
      obj.position.y = THREE.MathUtils.lerp(zone.ringPos.y, zone.exitPos.y - 0.4, k * k);
      obj.rotation.z = k * 0.8;
      this.prompty.body.scale.y = 0.74;
    } else if (out === 'fail_jelly_bounce') {
      if (t < 0.45) {
        this.prompty.root.position.x = THREE.MathUtils.lerp(
          this.prompty.root.position.x,
          obj.position.x - 0.2,
          dt * 5,
        );
        this.updateWalkGait(1, dt);
      } else {
        if (!sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playBoing();
          this.trauma = 0.4;
          this.spawnBurst(obj.position.x, zone.entryPos.y + 0.8, 0, 18, 0xff5fa2, 6);
        }
        const k = t - 0.45;
        this.prompty.root.position.y = zone.entryPos.y + Math.max(0, 8.2 * k - 5.5 * k * k);
        this.prompty.root.rotation.z = k * 7;
      }
    } else if (out === 'fail_paper_collapse') {
      if (!sim.stepSoundPlayed && t > 0.35) {
        sim.stepSoundPlayed = true;
        soundEngine.playCrumble();
        this.spawnBurst(obj.position.x, obj.position.y + 0.8, 0, 20, 0xfbf7ed, 5);
      }
      obj.scale.y = THREE.MathUtils.damp(obj.scale.y, 0.08, 7, dt);
      obj.rotation.z += dt * 1.8;
    } else if (out === 'fail_ice_slip') {
      if (!sim.stepSoundPlayed && t > 0.35) {
        sim.stepSoundPlayed = true;
        soundEngine.playFall();
        this.spawnBurst(obj.position.x, zone.entryPos.y + 0.4, 0, 16, 0x7ce8ff, 4.5);
      }
      this.prompty.root.rotation.y += dt * 12;
      this.prompty.root.position.z = Math.sin(t * 5) * 2.5;
    } else if (out === 'fail_ice_melt') {
      if (!sim.stepSoundPlayed && t > 0.3) {
        sim.stepSoundPlayed = true;
        soundEngine.playSizzle();
        this.spawnBurst(obj.position.x, obj.position.y + 1.0, 0, 20, 0x7ce8ff, 3.8);
      }
      obj.scale.y = THREE.MathUtils.damp(obj.scale.y, 0.05, 3.5, dt);
      obj.scale.x = THREE.MathUtils.damp(obj.scale.x, entry!.baseScale.x * 1.8, 3, dt);
      obj.scale.z = THREE.MathUtils.damp(obj.scale.z, entry!.baseScale.z * 1.8, 3, dt);
    } else if (out === 'fail_shatter' || out === 'fail_weak_wall') {
      if (zone.boulder && zone.boulderOrigin) {
        const k = Math.min(1, t / 0.65);
        zone.boulder.position.x = THREE.MathUtils.lerp(zone.boulderOrigin.x, zone.entryPos.x, k);
        zone.boulder.position.z = THREE.MathUtils.lerp(zone.boulderOrigin.z, 0, k);
        zone.boulder.rotation.z += dt * 12;
      }
      if (t > 0.4) {
        if (!sim.stepSoundPlayed) {
          sim.stepSoundPlayed = true;
          soundEngine.playCrumble();
          this.trauma = 0.55;
          this.spawnBurst(obj.position.x, obj.position.y + 1.2, 0, 24, 0xc27a3c, 7.0);
        }
        obj.rotation.z = THREE.MathUtils.damp(obj.rotation.z, 1.45, 7, dt);
        this.prompty.body.scale.y = 0.74;
      }
    } else if (out === 'fail_too_light' || out === 'fail_no_magnet' || out === 'fail_no_flight') {
      if (!sim.stepSoundPlayed && t > 0.3) {
        sim.stepSoundPlayed = true;
        soundEngine.playBoing();
      }
      obj.position.y = entry!.originPos.y + Math.abs(Math.sin(t * 5)) * 0.45;
      obj.rotation.z = Math.sin(t * 7) * 0.25;
      this.prompty.head.rotation.z = Math.sin(t * 6) * 0.28;
    } else if (out === 'fail_too_short') {
      if (!sim.stepSoundPlayed && t > 0.45) {
        sim.stepSoundPlayed = true;
        soundEngine.playFall();
      }
      this.prompty.root.position.x = THREE.MathUtils.damp(
        this.prompty.root.position.x,
        zone.ringPos.x,
        4,
        dt,
      );
      this.prompty.head.rotation.y = Math.sin(t * 10) * 0.55;
    } else if (out === 'fail_blown_away') {
      if (!sim.stepSoundPlayed && t > 0.25) {
        sim.stepSoundPlayed = true;
        soundEngine.playBoing();
        this.trauma = 0.34;
        this.spawnBurst(obj.position.x, obj.position.y + 1.2, 0, 20, 0xbae6fd, 6.8);
      }
      obj.position.x += dt * 7.2;
      obj.position.y += dt * 2.4;
      obj.rotation.z -= dt * 5.2;
      obj.rotation.x += dt * 2.1;
      this.prompty.head.rotation.y = Math.sin(t * 10) * 0.55;
      this.prompty.rightArm.rotation.z = 2.4;
    } else if (out === 'fail_lava_melt') {
      if (!sim.stepSoundPlayed && t > 0.25) {
        sim.stepSoundPlayed = true;
        soundEngine.playSizzle();
        this.trauma = 0.46;
        this.spawnBurst(obj.position.x, obj.position.y + 0.8, 0, 24, 0xf97316, 5.2);
      }
      obj.scale.y = THREE.MathUtils.damp(obj.scale.y, 0.08, 4.2, dt);
      obj.scale.x = THREE.MathUtils.damp(obj.scale.x, entry!.baseScale.x * 1.45, 3.2, dt);
      obj.position.y = THREE.MathUtils.damp(obj.position.y, zone.entryPos.y - 0.6, 3.2, dt);
      this.prompty.body.scale.y = 0.76;
    } else if (out === 'fail_swept_by_current') {
      if (!sim.stepSoundPlayed && t > 0.25) {
        sim.stepSoundPlayed = true;
        soundEngine.playSplash();
        this.spawnBurst(obj.position.x, zone.entryPos.y + 0.25, 0, 22, 0x7dd3fc, 5.4);
      }
      obj.position.z += dt * 4.8;
      obj.position.y = THREE.MathUtils.damp(obj.position.y, zone.entryPos.y - 1.2, 2.5, dt);
      obj.rotation.y += dt * 4.5;
      obj.rotation.z = Math.sin(t * 9) * 0.35;
      this.prompty.head.rotation.z = Math.sin(t * 8) * 0.32;
    } else {
      if (!sim.stepSoundPlayed && t > 0.35) {
        sim.stepSoundPlayed = true;
        soundEngine.playBoing();
      }
      this.prompty.head.rotation.z = Math.sin(t * 9) * 0.35;
      this.prompty.rightArm.rotation.z = 2.1 + Math.sin(t * 12) * 0.25;
    }
  }

  private updateSandboxAnimation(dt: number): void {
    if (!this.sandboxObj) return;

    if (this.sandboxPrintProgress < 1) {
      this.sandboxPrintProgress = Math.min(1, this.sandboxPrintProgress + dt / 0.65);
      const ease = 1 - Math.pow(1 - this.sandboxPrintProgress, 3);
      this.sandboxObj.scale.set(
        this.sandboxObjBaseScale.x * ease,
        this.sandboxObjBaseScale.y * ease,
        this.sandboxObjBaseScale.z * ease,
      );
      this.laserBeam.rotation.y += dt * 5;
      if (this.sandboxPrintProgress >= 1) {
        this.laserBeam.visible = false;
      }
      return;
    }

    if (this.sandboxMaterial === 'jelly') {
      const wob = Math.sin(this.elapsed * 10) * 0.14;
      this.sandboxObj.scale.set(
        this.sandboxObjBaseScale.x * (1 + wob),
        this.sandboxObjBaseScale.y * (1 - wob * 0.8),
        this.sandboxObjBaseScale.z * (1 + wob),
      );
    }

    if (this.sandboxActionTimer > 0 && this.sandboxActionType) {
      this.sandboxActionTimer = Math.max(0, this.sandboxActionTimer - dt);
      const p = 1 - this.sandboxActionTimer / 1.4;
      if (this.sandboxActionType === 'bounce') {
        this.sandboxObj.position.y = 0.24 + Math.abs(Math.sin(p * Math.PI * 3)) * 2.4 * (1 - p * 0.4);
      } else if (this.sandboxActionType === 'spin') {
        this.sandboxObj.rotation.y += dt * 9;
      } else if (this.sandboxActionType === 'test_water') {
        if (this.sandboxMaterial === 'iron' || this.sandboxMaterial === 'stone' || this.sandboxMaterial === 'titanium') {
          this.sandboxObj.position.y = 0.24 - Math.sin(p * Math.PI) * 0.65;
        } else {
          this.sandboxObj.position.y = 0.24 + Math.sin(p * Math.PI * 4) * 0.35;
          this.sandboxObj.rotation.z = Math.sin(p * Math.PI * 4) * 0.14;
        }
      } else if (this.sandboxActionType === 'test_fire') {
        if (this.sandboxMaterial === 'ice') {
          const shrink = 1 - Math.sin(p * Math.PI) * 0.55;
          this.sandboxObj.scale.y = this.sandboxObjBaseScale.y * shrink;
        } else {
          this.sandboxObj.rotation.z = Math.sin(p * Math.PI * 8) * 0.12;
        }
      }
      if (this.sandboxActionTimer === 0) {
        this.sandboxObj.position.y = 0.24;
        this.sandboxObj.rotation.z = 0;
        this.sandboxObj.scale.copy(this.sandboxObjBaseScale);
      }
    }
  }

  private tick = (): void => {
    if (this.disposed) return;

    const now = performance.now();
    const rawDt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    const maxStep = this.isSoftwareGl ? 0.18 : 0.05;
    const dt = Math.min(Math.max(rawDt, 0.001), maxStep);

    if (this.mode !== 'paused') {
      this.elapsed += dt;

      if (this.starMesh) {
        this.starMesh.rotation.y = this.elapsed * 1.4;
        this.starMesh.position.y = 1.55 + Math.sin(this.elapsed * 2.5) * 0.16;
      }

      if (this.ringedPlanet) {
        this.ringedPlanet.rotation.y = this.elapsed * 0.18;
      }

      if (this.ambientPoints && this.ambientKind !== 'none') {
        const attr = this.ambientPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
        if (this.ambientKind === 'snow') {
          for (let i = 0; i < attr.count; i++) {
            let y = attr.getY(i) - dt * 1.4;
            if (y < -2) y = 13;
            attr.setY(i, y);
          }
          attr.needsUpdate = true;
        } else if (this.ambientKind === 'embers' || this.ambientKind === 'bubbles' || this.ambientKind === 'cyber') {
          const riseSpeed = this.ambientKind === 'bubbles' ? 1.25 : this.ambientKind === 'cyber' ? 2.1 : 1.6;
          for (let i = 0; i < attr.count; i++) {
            let y = attr.getY(i) + dt * riseSpeed;
            if (y > 14) y = -1;
            attr.setY(i, y);
          }
          attr.needsUpdate = true;
        } else if (this.ambientKind === 'leaves') {
          for (let i = 0; i < attr.count; i++) {
            let y = attr.getY(i) - dt * 0.9;
            let x = attr.getX(i) + Math.sin(this.elapsed * 1.6 + i) * dt * 0.55;
            if (y < -1.5) y = 13;
            if (x > 18) x = -18;
            attr.setXY(i, x, y);
          }
          attr.needsUpdate = true;
        } else if (this.ambientKind === 'storm') {
          for (let i = 0; i < attr.count; i++) {
            let x = attr.getX(i) + dt * 9.5;
            let y = attr.getY(i) - dt * 0.6 + Math.sin(this.elapsed * 5 + i) * dt * 0.4;
            if (x > 19) x = -19;
            if (y < -1.5) y = 13.5;
            attr.setXY(i, x, y);
          }
          attr.needsUpdate = true;
        }
      }

      if (this.sandboxRing.visible) {
        this.sandboxRing.rotation.y = this.elapsed * 0.9;
        const pulse = 1 + Math.sin(this.elapsed * 3.2) * 0.06;
        this.sandboxRing.scale.set(pulse, 1, pulse);
      }

      // Per-zone live ambient props (rings, river shimmer, lava pulse, meteors, bats, lasers)
      for (const zone of this.zones) {
        if (zone.ringMesh.visible) {
          zone.ringMesh.rotation.y = this.elapsed * 0.95;
          const pulse = 1 + Math.sin(this.elapsed * 3.2 + zone.stepIndex) * 0.06;
          zone.ringMesh.scale.set(pulse, 1, pulse);
        }
        if (zone.riverMesh) {
          zone.riverMesh.position.y = zone.entryPos.y - 0.34 + Math.sin(this.elapsed * 3.5) * 0.05;
        }
        if (zone.lavaMesh) {
          zone.lavaMesh.position.y = zone.entryPos.y - 0.75 + Math.sin(this.elapsed * 4.2) * 0.06;
        }
        if (zone.meteors) {
          for (let i = 0; i < zone.meteors.length; i++) {
            const m = zone.meteors[i];
            const baseY = (m.userData.baseY as number) ?? 0;
            m.position.y -= dt * (3.5 + (i % 3) * 0.8);
            m.position.x -= dt * 0.9;
            m.rotation.x += dt * 4;
            m.rotation.z += dt * 3;
            if (m.position.y < baseY + 0.5) {
              m.position.y = baseY + 8.5 + (i % 3) * 1.4;
              m.position.x = ((m.userData.baseX as number) ?? 0) + 1.2;
            }
          }
        }
        if (zone.caveBats && (!this.sim || !this.sim.result.passed)) {
          for (let b = 0; b < zone.caveBats.length; b++) {
            zone.caveBats[b].position.y =
              zone.entryPos.y + 3.1 + Math.sin(this.elapsed * 4 + b * 2) * 0.32;
          }
        }
        if (zone.laserBeams) {
          const op = 0.65 + Math.sin(this.elapsed * 12) * 0.25;
          for (const lb of zone.laserBeams) {
            (lb.material as THREE.MeshBasicMaterial).opacity = op;
          }
        }
        if (zone.windRibbons) {
          const span = zone.zoneSpan ?? 6.0;
          for (let w = 0; w < zone.windRibbons.length; w++) {
            const r = zone.windRibbons[w];
            const baseX = (r.userData.baseX as number) ?? zone.entryPos.x;
            r.position.x += dt * (6.8 + (w % 3) * 1.2);
            if (r.position.x > baseX + span + 1.1) {
              r.position.x = baseX - 0.8;
            }
          }
        }
        if (zone.foamBars) {
          for (let f = 0; f < zone.foamBars.length; f++) {
            const fb = zone.foamBars[f];
            fb.position.z += dt * (2.6 + (f % 2) * 0.65);
            if (fb.position.z > 2.8) {
              fb.position.z = -2.8;
            }
          }
        }
        if (zone.lavaEmbers) {
          for (let e = 0; e < zone.lavaEmbers.length; e++) {
            const em = zone.lavaEmbers[e];
            const baseY = (em.userData.baseY as number) ?? zone.entryPos.y;
            em.position.y += dt * (1.8 + (e % 3) * 0.45);
            em.rotation.y += dt * 3;
            if (em.position.y > baseY + 2.8) {
              em.position.y = baseY + 0.1;
            }
          }
        }
      }

      for (let i = 0; i < this.clouds.length; i++) {
        const c = this.clouds[i];
        if (!c.visible) continue;
        c.position.x += dt * (0.28 + (i % 3) * 0.12);
        if (c.position.x > 30) c.position.x = -30;
      }

      if (!this.sim) {
        this.prompty.body.position.y = Math.sin(this.elapsed * 3.2) * 0.04;
        this.prompty.head.rotation.y = Math.sin(this.elapsed * 1.4) * 0.18;
        if (this.mode === 'title' || this.mode === 'shop') {
          this.prompty.rightArm.rotation.z = 2.4 + Math.sin(this.elapsed * 6.5) * 0.38;
        } else {
          this.prompty.rightArm.rotation.z = Math.sin(this.elapsed * 2.4) * 0.12;
        }
        if (this.mode === 'shop') {
          this.prompty.root.rotation.y = -Math.PI / 2 + Math.sin(this.elapsed * 1.2) * 0.45;
        } else if (this.prompty.root.rotation.y !== 0) {
          this.prompty.root.rotation.y = THREE.MathUtils.damp(
            this.prompty.root.rotation.y,
            0,
            6,
            dt,
          );
        }
      }

      if (this.hitstop > 0) {
        this.hitstop = Math.max(0, this.hitstop - dt);
      } else {
        this.updateSimulation(dt);
        if (this.mode === 'sandbox') {
          this.updateSandboxAnimation(dt);
        }
      }

      // Update hovering 3D robotic companion pet (smooth damped follow + bobbing)
      if (this.petGroup) {
        const px = this.prompty.root.position.x;
        const py = this.prompty.root.position.y;
        const pz = this.prompty.root.position.z;
        const inShop = this.mode === 'shop';
        const offsetX = inShop ? -0.95 : -1.05;
        const offsetZ = inShop ? 0.65 : 0.85;
        const bob = Math.sin(this.elapsed * 3.4) * 0.18;
        this._petTargetPos.set(px + offsetX, py + 2.1 + bob, pz + offsetZ);
        this.petWorldPos.x = THREE.MathUtils.damp(this.petWorldPos.x, this._petTargetPos.x, 5.5, dt);
        this.petWorldPos.y = THREE.MathUtils.damp(this.petWorldPos.y, this._petTargetPos.y, 5.5, dt);
        this.petWorldPos.z = THREE.MathUtils.damp(this.petWorldPos.z, this._petTargetPos.z, 5.5, dt);
        this.petGroup.position.copy(this.petWorldPos);
        this.petGroup.rotation.y = inShop
          ? -Math.PI / 2 + Math.sin(this.elapsed * 1.5) * 0.35
          : Math.sin(this.elapsed * 1.6) * 0.25;

        const spinPart = this.petGroup.userData.spinPart as THREE.Object3D | undefined;
        if (spinPart) spinPart.rotation.y += dt * 7.5;
        const wagPart = this.petGroup.userData.wagPart as THREE.Object3D | undefined;
        if (wagPart) wagPart.rotation.y = Math.sin(this.elapsed * 10) * 0.42;
        const wingL = this.petGroup.userData.wingL as THREE.Object3D | undefined;
        const wingR = this.petGroup.userData.wingR as THREE.Object3D | undefined;
        if (wingL && wingR) {
          const flap = Math.sin(this.elapsed * 22) * 0.48;
          wingL.rotation.x = flap;
          wingR.rotation.x = -flap;
        }
      }

      // Emit pooled 3D particle trail behind Prompty (active during simulation, shop showcase, or sandbox)
      if (this.equippedTrail !== 'none') {
        this.trailEmitTimer += dt;
        const interval = this.sim ? 0.045 : this.mode === 'shop' ? 0.09 : 0.14;
        if (this.trailEmitTimer >= interval) {
          this.trailEmitTimer = 0;
          const p = this.particles[this.particleCursor];
          this.particleCursor = (this.particleCursor + 1) % PARTICLE_COUNT;
          const px = this.prompty.root.position.x;
          const py = this.prompty.root.position.y;
          const pz = this.prompty.root.position.z;
          const angle = this.elapsed * 3.2;
          p.active = true;
          if (this.mode === 'shop') {
            p.pos.set(px + Math.cos(angle) * 0.65, py + 0.55 + Math.random() * 0.5, pz + Math.sin(angle) * 0.65);
            p.vel.set((Math.random() - 0.5) * 0.6, 1.3 + Math.random() * 0.9, (Math.random() - 0.5) * 0.6);
          } else {
            p.pos.set(px - 0.35 + (Math.random() - 0.5) * 0.25, py + 0.4 + Math.random() * 0.5, pz + (Math.random() - 0.5) * 0.35);
            p.vel.set(-0.8 - Math.random() * 0.6, 0.9 + Math.random() * 0.8, (Math.random() - 0.5) * 0.7);
          }
          p.life = 0;
          p.maxLife = 0.58 + Math.random() * 0.22;
          p.scale = 0.75 + Math.random() * 0.45;
          if (this.equippedTrail === 'gold_stars') {
            p.color.setHex(Math.random() > 0.35 ? 0xfacc15 : 0xfef08a);
          } else if (this.equippedTrail === 'fire_sparks') {
            p.color.setHex(Math.random() > 0.4 ? 0xf97316 : 0xef4444);
          } else if (this.equippedTrail === 'cyber_cyan') {
            p.color.setHex(Math.random() > 0.45 ? 0x22d3ee : 0xf472b6);
          } else {
            p.color.setHex(RAINBOW_TRAIL_HEX[this.trailColorIndex % RAINBOW_TRAIL_HEX.length]);
            this.trailColorIndex++;
          }
        }
      }

      this.updateParticles(dt);

      // Camera choreography
      if (this.mode === 'shop') {
        const px = this.prompty.root.position.x;
        const py = this.prompty.root.position.y;
        const pz = this.prompty.root.position.z;
        this._camTargetPos.set(px + 1.15, py + 2.15, pz + 5.6);
        this._camLookAt.set(px + 1.05, py + 1.35, pz);
      } else if (this.mode === 'title') {
        const angle = Math.sin(this.elapsed * 0.28) * 0.34;
        const radius = 21.5;
        this._camTargetPos.set(
          Math.sin(angle) * radius,
          7.2 + Math.sin(this.elapsed * 0.4) * 0.5,
          Math.cos(angle) * radius,
        );
        this._camLookAt.set(0, 3.3, 0);
      } else if (this.mode === 'sandbox') {
        const dist = 16.5;
        this._camTargetPos.set(
          Math.sin(this.orbitYaw) * dist,
          6.2 + this.orbitPitch * 8,
          Math.cos(this.orbitYaw) * dist,
        );
        this._camLookAt.set(0, 0.8, 0);
      } else {
        this._camTargetPos.set(
          Math.sin(this.orbitYaw) * this.levelCamDist,
          this.levelCamY + this.orbitPitch * 10,
          Math.cos(this.orbitYaw) * this.levelCamDist,
        );
        this._camLookAt.set(0, this.levelLookY, 0);
      }

      const dampFactor = 1 - Math.exp(-5.8 * dt);
      this.camera.position.lerp(this._camTargetPos, dampFactor);
      this._currentLookAt.lerp(this._camLookAt, dampFactor);

      if (this.trauma > 0.001) {
        this.trauma = Math.max(0, this.trauma - dt * 1.8);
        const shake = this.trauma * this.trauma * 0.45;
        this.camera.position.x += (Math.random() - 0.5) * shake;
        this.camera.position.y += (Math.random() - 0.5) * shake;
      }

      this.camera.lookAt(this._currentLookAt);
    }

    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = window.requestAnimationFrame(this.tick);
    }
  };

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 85);
    }
  }

  public dispose(): void {
    this.disposed = true;
    window.cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    this.resizeObserver.disconnect();
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    dom.removeEventListener('webglcontextlost', this.onContextLost);

    this.clearBuiltObjects();
    this.clearGroup(this.levelRoot);
    this.disposePet();
    this.textures.dispose();
    this.envTex?.dispose();
    this.particleMesh.geometry.dispose();
    (this.particleMesh.material as THREE.Material).dispose();
    this.renderer.dispose();
    if (dom.parentElement) {
      dom.parentElement.removeChild(dom);
    }
  }
}
