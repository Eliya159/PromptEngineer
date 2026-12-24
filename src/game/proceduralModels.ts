import * as THREE from 'three';
import { PROMPTY_COLOR_THEMES } from './shopAndStickers';
import type {
  PromptMaterial,
  PromptObject,
  PromptTrait,
  PromptyColorId,
  PromptyHatId,
  PromptyPetId,
} from './types';
import type { ProceduralTextureSet } from './proceduralTextures';

export interface PromptyRig {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  hatMount: THREE.Group;
  backMount: THREE.Group;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  antennaOrb: THREE.Mesh;
  leftEye: THREE.Mesh;
  rightEye: THREE.Mesh;
  shadowDisc: THREE.Mesh;
  bodyPaintMat: THREE.MeshStandardMaterial;
  warmAccentMat: THREE.MeshStandardMaterial;
  whiteShellMat: THREE.MeshStandardMaterial;
}

export interface BuiltObjectResult {
  group: THREE.Group;
  pointLight?: THREE.PointLight;
  baseScaleY: number;
  baseScaleX: number;
  baseScaleZ: number;
}

export function createMaterialForPrompt(
  matType: PromptMaterial,
  trait: PromptTrait,
  textures: ProceduralTextureSet,
): THREE.MeshStandardMaterial {
  const isGlowing = trait === 'glowing';
  const isFireproof = trait === 'fireproof';
  switch (matType) {
    case 'jelly':
      return new THREE.MeshStandardMaterial({
        color: 0xff5fa2,
        roughness: 0.14,
        metalness: 0.05,
        transparent: true,
        opacity: 0.84,
        emissive: isGlowing ? new THREE.Color(0xff4da6) : new THREE.Color(0x550828),
        emissiveIntensity: isGlowing ? 0.85 : 0.12,
      });
    case 'paper':
      return new THREE.MeshStandardMaterial({
        color: 0xfbf7ed,
        roughness: 0.92,
        metalness: 0.0,
        bumpMap: textures.paperBump,
        bumpScale: 0.06,
        emissive: isGlowing ? new THREE.Color(0xffe082) : new THREE.Color(0x000000),
        emissiveIntensity: isGlowing ? 0.5 : 0,
      });
    case 'wood':
      return new THREE.MeshStandardMaterial({
        color: 0xc27a3c,
        roughness: 0.78,
        metalness: 0.04,
        bumpMap: textures.woodBump,
        bumpScale: 0.09,
        emissive: isGlowing ? new THREE.Color(0xffb74d) : new THREE.Color(0x000000),
        emissiveIntensity: isGlowing ? 0.45 : 0,
      });
    case 'stone':
      return new THREE.MeshStandardMaterial({
        color: isFireproof ? 0x64748b : 0x8b95a5,
        roughness: 0.86,
        metalness: isFireproof ? 0.22 : 0.08,
        bumpMap: textures.stoneBump,
        bumpScale: 0.12,
        emissive: isGlowing
          ? new THREE.Color(0xffd54f)
          : isFireproof
            ? new THREE.Color(0x3b1708)
            : new THREE.Color(0x000000),
        emissiveIntensity: isGlowing ? 0.45 : isFireproof ? 0.18 : 0,
      });
    case 'iron':
      return new THREE.MeshStandardMaterial({
        color: isFireproof ? 0x334155 : 0x4b5c72,
        roughness: 0.26,
        metalness: 0.88,
        bumpMap: textures.metalBump,
        bumpScale: 0.08,
        emissive: isGlowing
          ? new THREE.Color(0xffca28)
          : isFireproof
            ? new THREE.Color(0x7c2d12)
            : new THREE.Color(0x000000),
        emissiveIntensity: isGlowing ? 0.45 : isFireproof ? 0.16 : 0,
      });
    case 'ice':
      return new THREE.MeshStandardMaterial({
        color: 0x7ce8ff,
        roughness: 0.09,
        metalness: 0.12,
        transparent: true,
        opacity: 0.82,
        emissive: isGlowing ? new THREE.Color(0x80f2ff) : new THREE.Color(0x0d3b4c),
        emissiveIntensity: isGlowing ? 0.75 : 0.14,
      });
    case 'fabric':
      return new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.9,
        metalness: 0.0,
        bumpMap: textures.paperBump,
        bumpScale: 0.05,
        side: THREE.DoubleSide,
        emissive: isGlowing ? new THREE.Color(0x7dd3fc) : new THREE.Color(0x000000),
        emissiveIntensity: isGlowing ? 0.45 : 0,
      });
    case 'crystal':
      return new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        roughness: 0.12,
        metalness: 0.35,
        transparent: true,
        opacity: 0.88,
        emissive: isGlowing
          ? new THREE.Color(0xc084fc)
          : new THREE.Color(0x581c87),
        emissiveIntensity: isGlowing ? 0.95 : 0.32,
      });
    case 'titanium':
      return new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        roughness: 0.2,
        metalness: 0.94,
        bumpMap: textures.metalBump,
        bumpScale: 0.06,
        emissive: isGlowing
          ? new THREE.Color(0x38bdf8)
          : isFireproof || trait === 'insulated'
            ? new THREE.Color(0x1e3a5f)
            : new THREE.Color(0x000000),
        emissiveIntensity: isGlowing ? 0.5 : isFireproof || trait === 'insulated' ? 0.24 : 0,
      });
    case 'rubber':
      return new THREE.MeshStandardMaterial({
        color: trait === 'insulated' ? 0x334155 : 0xe11d48,
        roughness: 0.86,
        metalness: 0.02,
        bumpMap: textures.stoneBump,
        bumpScale: 0.03,
        emissive: isGlowing ? new THREE.Color(0xfb7185) : new THREE.Color(0x000000),
        emissiveIntensity: isGlowing ? 0.45 : 0,
      });
    case 'tempered_glass':
      return new THREE.MeshStandardMaterial({
        color: 0xbae6fd,
        roughness: 0.08,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        side: THREE.DoubleSide,
        emissive: isGlowing ? new THREE.Color(0x7dd3fc) : new THREE.Color(0x0c4a6e),
        emissiveIntensity: isGlowing ? 0.75 : 0.16,
      });
  }
}

/**
 * Composite 11-part articulated cute 3D Robot "Prompty" with customizable paint & 3D hat mount.
 */
export function createPromptyRobot(textures: ProceduralTextureSet): PromptyRig {
  const root = new THREE.Group();

  const bodyPaintMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.35,
    metalness: 0.25,
  });
  const whiteShellMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.28,
    metalness: 0.12,
  });
  const warmAccentMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.4,
    metalness: 0.35,
  });
  const darkJoint = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.65,
    metalness: 0.4,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.1,
    metalness: 0.6,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x38f2ff,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });

  // Soft grounded contact shadow disc
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.75, 24),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    }),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.02;
  root.add(shadowDisc);

  const body = new THREE.Group();
  root.add(body);

  const makeLeg = (zOffset: number) => {
    const hip = new THREE.Group();
    hip.position.set(0, 0.56, zOffset);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.42, 10), darkJoint);
    shin.position.y = -0.22;
    shin.castShadow = true;
    hip.add(shin);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.24), whiteShellMat);
    boot.position.set(0.06, -0.47, 0);
    boot.castShadow = true;
    hip.add(boot);
    return hip;
  };
  const leftLeg = makeLeg(-0.22);
  const rightLeg = makeLeg(0.22);
  body.add(leftLeg, rightLeg);

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.72, 0.78), bodyPaintMat);
  torso.position.y = 0.94;
  torso.castShadow = true;
  torso.receiveShadow = true;
  body.add(torso);

  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.46, 0.52), warmAccentMat);
  backpack.position.set(-0.42, 0.96, 0);
  backpack.castShadow = true;
  body.add(backpack);

  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.46), whiteShellMat);
  chestPlate.position.set(0.34, 0.96, 0);
  body.add(chestPlate);

  const chestCore = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 14), eyeMat);
  chestCore.rotation.z = Math.PI / 2;
  chestCore.position.set(0.38, 0.96, 0);
  body.add(chestCore);

  const makeArm = (zOffset: number) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(0, 1.18, zOffset);
    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), warmAccentMat);
    shoulder.add(joint);
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.44, 10), whiteShellMat);
    forearm.position.y = -0.24;
    forearm.castShadow = true;
    shoulder.add(forearm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), darkJoint);
    hand.position.y = -0.48;
    shoulder.add(hand);
    return shoulder;
  };
  const leftArm = makeArm(-0.5);
  const rightArm = makeArm(0.5);
  body.add(leftArm, rightArm);

  const head = new THREE.Group();
  head.position.set(0, 1.38, 0);
  body.add(head);

  const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.62, 0.86), whiteShellMat);
  helmet.position.y = 0.34;
  helmet.castShadow = true;
  head.add(helmet);

  const earGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.12, 12);
  const leftEar = new THREE.Mesh(earGeo, warmAccentMat);
  leftEar.rotation.x = Math.PI / 2;
  leftEar.position.set(0, 0.34, -0.46);
  const rightEar = leftEar.clone();
  rightEar.position.z = 0.46;
  head.add(leftEar, rightEar);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.68), visorMat);
  visor.position.set(0.34, 0.34, 0);
  head.add(visor);

  const eyeGeo = new THREE.SphereGeometry(0.085, 10, 10);
  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  leftEye.position.set(0.41, 0.36, -0.17);
  leftEye.scale.set(0.6, 1.15, 1);
  const rightEye = leftEye.clone();
  rightEye.position.z = 0.17;
  head.add(leftEye, rightEye);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.32, 8), darkJoint);
  stem.position.set(0, 0.78, 0);
  head.add(stem);

  const antennaOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 12, 12),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    }),
  );
  antennaOrb.position.set(0, 0.98, 0);
  head.add(antennaOrb);

  // Dedicated 3D Hat & Accessory Mount on Prompty's head
  const hatMount = new THREE.Group();
  hatMount.position.set(0, 0.65, 0);
  head.add(hatMount);

  // Dedicated 3D Back Mount on Prompty's torso (for jetpack, etc.)
  const backMount = new THREE.Group();
  backMount.position.set(-0.44, 0.96, 0);
  body.add(backMount);

  return {
    root,
    body,
    head,
    hatMount,
    backMount,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    antennaOrb,
    leftEye,
    rightEye,
    shadowDisc,
    bodyPaintMat,
    warmAccentMat,
    whiteShellMat,
  };
}

function disposeMountChildren(mount: THREE.Group): void {
  while (mount.children.length > 0) {
    const child = mount.children[0];
    mount.remove(child);
    child.traverse((n) => {
      if ((n as THREE.Mesh).isMesh) {
        const m = n as THREE.Mesh;
        m.geometry?.dispose();
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material?.dispose();
      }
    });
  }
}

/**
 * Updates Prompty's 3D paint theme and mounts any of the 12 bespoke procedural 3D hats/accessories!
 */
export function applyPromptyCosmetics(
  rig: PromptyRig,
  hatId: PromptyHatId,
  colorId: PromptyColorId,
): void {
  const theme = PROMPTY_COLOR_THEMES[colorId] ?? PROMPTY_COLOR_THEMES.classic;
  rig.bodyPaintMat.color.setHex(theme.bodyHex);
  rig.warmAccentMat.color.setHex(theme.accentHex);
  rig.whiteShellMat.color.setHex(theme.shellHex);

  // Clear previous hat & back geometry/materials cleanly
  disposeMountChildren(rig.hatMount);
  disposeMountChildren(rig.backMount);

  if (hatId === 'none') return;

  if (hatId === 'crown') {
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.2,
      metalness: 0.85,
      emissive: 0xca8a04,
      emissiveIntensity: 0.2,
    });
    const gemRed = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0x991b1b,
      emissiveIntensity: 0.35,
      roughness: 0.1,
    });
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.34, 0.18, 12), goldMat);
    ring.position.y = 0.09;
    rig.hatMount.add(ring);
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 4), goldMat);
      spike.position.set(Math.cos(a) * 0.32, 0.28, Math.sin(a) * 0.32);
      rig.hatMount.add(spike);
    }
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), gemRed);
    gem.position.set(0.36, 0.1, 0);
    rig.hatMount.add(gem);
  } else if (hatId === 'chef') {
    const clothMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.32, 0.24, 14), clothMat);
    band.position.y = 0.12;
    rig.hatMount.add(band);
    const puffs: [number, number, number, number][] = [
      [0, 0.36, 0, 0.28],
      [0.2, 0.32, 0.16, 0.2],
      [-0.2, 0.32, 0.16, 0.2],
      [0.16, 0.32, -0.18, 0.2],
      [-0.16, 0.32, -0.18, 0.2],
    ];
    for (const [px, py, pz, r] of puffs) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), clothMat);
      p.position.set(px, py, pz);
      rig.hatMount.add(p);
    }
  } else if (hatId === 'astronaut') {
    const domeMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      roughness: 0.08,
      metalness: 0.2,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.3,
      metalness: 0.75,
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 16), domeMat);
    dome.position.set(0, -0.26, 0);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.08, 8, 18), collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, -0.62, 0);
    rig.hatMount.add(dome, collar);
  } else if (hatId === 'sunglasses') {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.65 });
    const rimGold = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.85 });
    const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 0.3), frameMat);
    lensL.position.set(0.44, -0.29, -0.2);
    const lensR = lensL.clone();
    lensR.position.z = 0.2;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.14), rimGold);
    bridge.position.set(0.45, -0.24, 0);
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.74), rimGold);
    topBar.position.set(0.45, -0.17, 0);
    rig.hatMount.add(lensL, lensR, bridge, topBar);
  } else if (hatId === 'bunny') {
    const furMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });
    const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.65 });
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(0, 0.02, side * 0.22);
      ear.rotation.x = side * 0.18;
      const outer = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.48, 6, 10), furMat);
      outer.position.y = 0.3;
      const inner = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.1), pinkMat);
      inner.position.set(0.08, 0.3, 0);
      ear.add(outer, inner);
      rig.hatMount.add(ear);
    }
  } else if (hatId === 'wizard') {
    const clothMat = new THREE.MeshStandardMaterial({ color: 0x4338ca, roughness: 0.65 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.75,
    });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.08, 16), clothMat);
    brim.position.y = 0.04;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.39, 0.14, 14), goldMat);
    band.position.y = 0.14;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.82, 12), clothMat);
    cone.position.set(-0.06, 0.56, 0);
    cone.rotation.z = 0.16;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), goldMat);
    star.position.set(0.34, 0.24, 0);
    rig.hatMount.add(brim, band, cone, star);
  } else if (hatId === 'snorkel') {
    const maskFrame = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.35, metalness: 0.25 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      roughness: 0.08,
      metalness: 0.2,
      transparent: true,
      opacity: 0.6,
    });
    const tubeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
    const maskOuter = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.74), maskFrame);
    maskOuter.position.set(0.42, -0.28, 0);
    const maskGlass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.62), glassMat);
    maskGlass.position.set(0.43, -0.28, 0);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.1, 0.9), maskFrame);
    strap.position.set(0, -0.28, 0);
    const tubeVert = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.88, 10), tubeMat);
    tubeVert.position.set(0.12, 0.06, 0.54);
    const tubeTip = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.14, 10), new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.35 }));
    tubeTip.position.set(0.12, 0.52, 0.54);
    const tubeBend = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.1), tubeMat);
    tubeBend.position.set(0.28, -0.36, 0.44);
    rig.hatMount.add(maskOuter, maskGlass, strap, tubeVert, tubeTip, tubeBend);
  } else if (hatId === 'leaf_crown') {
    const vineMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.6, flatShading: true });
    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.28, roughness: 0.35 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 18), vineMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.06;
    rig.hatMount.add(band);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 4), leafMat);
      leaf.position.set(Math.cos(a) * 0.44, 0.14, Math.sin(a) * 0.44);
      leaf.rotation.z = -Math.cos(a) * 0.45;
      leaf.rotation.x = Math.sin(a) * 0.45;
      rig.hatMount.add(leaf);
      if (i % 2 === 0) {
        const flower = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), flowerMat);
        flower.position.set(Math.cos(a + 0.38) * 0.45, 0.1, Math.sin(a + 0.38) * 0.45);
        rig.hatMount.add(flower);
      }
    }
  } else if (hatId === 'pirate') {
    const hatMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const goldTrim = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.8 });
    const redBand = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.28, 12), hatMat);
    dome.position.y = 0.14;
    const frontCrest = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.44, 1.05), hatMat);
    frontCrest.position.set(0.24, 0.24, 0);
    frontCrest.rotation.z = -0.18;
    const goldEdge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 1.08), goldTrim);
    goldEdge.position.set(0.27, 0.46, 0);
    goldEdge.rotation.z = -0.18;
    const bandana = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.42, 0.08, 14), redBand);
    bandana.position.y = 0.02;
    const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), goldTrim);
    emblem.position.set(0.35, 0.25, 0);
    rig.hatMount.add(dome, frontCrest, goldEdge, bandana, emblem);
  } else if (hatId === 'headphones') {
    const bandMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.6 });
    const neonMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.055, 8, 18, Math.PI), bandMat);
    arch.rotation.y = Math.PI / 2;
    arch.position.set(0, -0.22, 0);
    rig.hatMount.add(arch);
    for (const side of [-1, 1]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 14), bandMat);
      cup.rotation.x = Math.PI / 2;
      cup.position.set(0, -0.3, side * 0.52);
      const glow = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 16), neonMat);
      glow.position.set(0, -0.3, side * 0.6);
      rig.hatMount.add(cup, glow);
    }
  } else if (hatId === 'cyber_visor') {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.85 });
    const neonPink = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xec4899,
      emissiveIntensity: 1.0,
      roughness: 0.1,
      transparent: true,
      opacity: 0.84,
    });
    const neonCyan = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.1,
      roughness: 0.1,
    });
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.28, 0.86), neonPink);
    shield.position.set(0.44, -0.28, 0);
    const topRim = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.9), frameMat);
    topRim.position.set(0.42, -0.14, 0);
    const scanLine = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.78), neonCyan);
    scanLine.position.set(0.46, -0.28, 0);
    const finL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.06), neonCyan);
    finL.position.set(0.18, -0.22, -0.46);
    const finR = finL.clone();
    finR.position.z = 0.46;
    rig.hatMount.add(shield, topRim, scanLine, finL, finR);
  } else if (hatId === 'jetpack') {
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.85 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 });
    const flameMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.4,
      roughness: 0.15,
    });
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.48), goldMat);
    rig.backMount.add(spine);
    for (const side of [-1, 1]) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.66, 12), metalMat);
      tank.position.set(-0.1, 0.04, side * 0.22);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), goldMat);
      cap.position.set(-0.1, 0.37, side * 0.22);
      const nozzle = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.2, 10), metalMat);
      nozzle.position.set(-0.1, -0.34, side * 0.22);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.34, 8), flameMat);
      flame.rotation.x = Math.PI;
      flame.position.set(-0.1, -0.52, side * 0.22);
      rig.backMount.add(tank, cap, nozzle, flame);
    }
  }
}

/**
 * Creates a composite 3D hovering robotic companion pet that follows Prompty!
 */
export function createPromptyPet(petId: PromptyPetId): THREE.Group | null {
  if (petId === 'none') return null;
  const group = new THREE.Group();

  if (petId === 'mini_drone') {
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28, metalness: 0.45 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.1,
    });
    const hull = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), bodyMat);
    hull.scale.set(1.15, 0.78, 1.0);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.12, 12), darkMat);
    lens.rotation.z = Math.PI / 2;
    lens.position.set(0.28, 0, 0);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), eyeMat);
    eye.position.set(0.34, 0, 0);
    const rotorHub = new THREE.Group();
    rotorHub.position.set(0, 0.3, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.14, 8), darkMat);
    stem.position.y = -0.06;
    const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.025, 0.09), darkMat);
    const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.68), darkMat);
    rotorHub.add(stem, blade1, blade2);
    group.add(hull, lens, eye, rotorHub);
    group.userData.spinPart = rotorHub;
  } else if (petId === 'robo_fish') {
    const scaleMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25, metalness: 0.45 });
    const finMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.35,
      roughness: 0.35,
    });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
    });
    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), scaleMat);
    torso.scale.set(1.35, 0.86, 0.68);
    const tail = new THREE.Group();
    tail.position.set(-0.36, 0, 0);
    const tailFin = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.34, 4), finMat);
    tailFin.rotation.z = -Math.PI / 2;
    tailFin.scale.set(1, 1, 0.35);
    tailFin.position.x = -0.1;
    tail.add(tailFin);
    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 4), finMat);
    dorsal.position.set(0, 0.28, 0);
    dorsal.rotation.z = 0.25;
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), eyeMat);
    eyeL.position.set(0.22, 0.05, 0.14);
    const eyeR = eyeL.clone();
    eyeR.position.z = -0.14;
    group.add(torso, tail, dorsal, eyeL, eyeR);
    group.userData.wagPart = tail;
  } else if (petId === 'firefly_bot') {
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45, metalness: 0.25 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xfacc15,
      emissiveIntensity: 1.5,
      roughness: 0.15,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0xbbf7d0,
      transparent: true,
      opacity: 0.72,
      roughness: 0.2,
      side: THREE.DoubleSide,
    });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), bodyMat);
    head.position.set(0.18, 0.04, 0);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), glowMat);
    lantern.position.set(-0.14, -0.02, 0);
    lantern.scale.set(1.2, 0.9, 0.9);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.46), wingMat);
    wingL.position.set(0.02, 0.16, -0.26);
    const wingR = wingL.clone();
    wingR.position.z = 0.26;
    group.add(head, lantern, wingL, wingR);
    group.userData.wingL = wingL;
    group.userData.wingR = wingR;
  } else if (petId === 'cyber_cat') {
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.25, metalness: 0.65 });
    const neonPink = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xec4899,
      emissiveIntensity: 1.1,
    });
    const neonCyan = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.2,
    });
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.46), shellMat);
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 4), neonPink);
      ear.position.set(0, 0.28, side * 0.16);
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.1), neonCyan);
      eye.position.set(0.21, 0.02, side * 0.12);
      group.add(ear, eye);
    }
    const hoverRing = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.035, 8, 18), neonCyan);
    hoverRing.rotation.x = Math.PI / 2;
    hoverRing.position.y = -0.28;
    group.add(head, hoverRing);
    group.userData.spinPart = hoverRing;
  } else if (petId === 'cosmic_star') {
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      roughness: 0.18,
      metalness: 0.8,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x9333ea,
      emissiveIntensity: 1.1,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 22), ringMat);
    orbitRing.rotation.x = Math.PI / 3;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), ringMat);
    gem.position.set(0.42, 0, 0);
    const orbitGroup = new THREE.Group();
    orbitGroup.add(orbitRing, gem);
    group.add(core, orbitGroup);
    group.userData.spinPart = orbitGroup;
  }

  return group;
}

export function createFloatingIsland(
  width: number,
  depth: number,
  topY: number,
  grassColor = 0x34c759,
  rockColor = 0xb5744a,
): THREE.Group {
  const group = new THREE.Group();

  const grassMat = new THREE.MeshStandardMaterial({
    color: grassColor,
    roughness: 0.85,
    metalness: 0.02,
    flatShading: true,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(grassColor).multiplyScalar(0.84),
    roughness: 0.88,
    metalness: 0.02,
    flatShading: true,
  });
  const rockMat = new THREE.MeshStandardMaterial({
    color: rockColor,
    roughness: 0.92,
    metalness: 0.04,
    flatShading: true,
  });
  const deepRockMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(rockColor).multiplyScalar(0.72),
    roughness: 0.95,
    metalness: 0.04,
    flatShading: true,
  });

  const grassThick = 0.52;
  const topSlab = new THREE.Mesh(new THREE.BoxGeometry(width, grassThick, depth), grassMat);
  topSlab.position.y = topY - grassThick / 2;
  topSlab.receiveShadow = true;
  topSlab.castShadow = true;
  group.add(topSlab);

  const lip = new THREE.Mesh(new THREE.BoxGeometry(width + 0.18, 0.24, depth + 0.18), rimMat);
  lip.position.y = topY - 0.16;
  lip.receiveShadow = true;
  group.add(lip);

  const rockHeight = 1.65;
  const rockUpper = new THREE.Mesh(
    new THREE.CylinderGeometry(
      Math.max(width, depth) * 0.56,
      Math.max(width, depth) * 0.42,
      rockHeight,
      7,
    ),
    rockMat,
  );
  rockUpper.scale.set(width / Math.max(width, depth), 1, depth / Math.max(width, depth));
  rockUpper.position.y = topY - grassThick - rockHeight * 0.46;
  rockUpper.castShadow = true;
  rockUpper.receiveShadow = true;
  group.add(rockUpper);

  const spireHeight = 2.4;
  const spire = new THREE.Mesh(
    new THREE.ConeGeometry(Math.max(width, depth) * 0.42, spireHeight, 6),
    deepRockMat,
  );
  spire.rotation.x = Math.PI;
  spire.scale.set(width / Math.max(width, depth), 1, depth / Math.max(width, depth));
  spire.position.y = topY - grassThick - rockHeight - spireHeight * 0.42;
  group.add(spire);

  return group;
}

export function createStylizedTree(scale = 1, tint = 0x16a34a): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x7c4a26,
    roughness: 0.9,
    flatShading: true,
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: tint,
    roughness: 0.72,
    flatShading: true,
  });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.1, 6), trunkMat);
  trunk.position.y = 0.55;
  trunk.castShadow = true;
  tree.add(trunk);

  const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.3, 6), leafMat);
  c1.position.y = 1.5;
  c1.castShadow = true;
  tree.add(c1);

  const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.72, 1.15, 6), leafMat);
  c2.position.y = 2.25;
  c2.castShadow = true;
  tree.add(c2);

  const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 6), leafMat);
  c3.position.y = 2.9;
  c3.castShadow = true;
  tree.add(c3);

  tree.scale.setScalar(scale);
  return tree;
}

export function createStarGoalLandmark(): { group: THREE.Group; starMesh: THREE.Group } {
  const group = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.7,
    metalness: 0.08,
    flatShading: true,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.8,
  });
  const poleMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    roughness: 0.35,
    metalness: 0.2,
  });

  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.32, 8), stoneMat);
  base1.position.y = 0.16;
  base1.receiveShadow = true;
  group.add(base1);

  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.8, 0.28, 8), stoneMat);
  base2.position.y = 0.46;
  group.add(base2);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.6, 8), stoneMat);
  pole.position.set(0.65, 1.8, -0.55);
  pole.castShadow = true;
  group.add(pole);

  const flagShape = new THREE.Shape();
  flagShape.moveTo(0, 0);
  flagShape.lineTo(1.25, 0.35);
  flagShape.lineTo(0, 0.75);
  flagShape.closePath();
  const flag = new THREE.Mesh(
    new THREE.ExtrudeGeometry(flagShape, { depth: 0.06, bevelEnabled: false }),
    poleMat,
  );
  flag.position.set(0.68, 2.75, -0.58);
  group.add(flag);

  const starGroup = new THREE.Group();
  starGroup.position.set(0, 1.55, 0);

  const starShape = new THREE.Shape();
  const points = 5;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? 0.65 : 0.28;
    const angle = (i * Math.PI) / points + Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
  }
  starShape.closePath();

  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  starGeo.center();
  const star = new THREE.Mesh(starGeo, goldMat);
  star.castShadow = true;
  starGroup.add(star);
  group.add(starGroup);

  return { group, starMesh: starGroup };
}

export function createCloud(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0.0,
    flatShading: true,
  });
  const puffs: [number, number, number, number][] = [
    [0, 0, 0, 1.15],
    [1.1, -0.15, 0.1, 0.88],
    [-1.05, -0.2, -0.1, 0.84],
    [0.45, 0.45, -0.15, 0.78],
  ];
  for (const [x, y, z, r] of puffs) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat);
    m.position.set(x, y, z);
    g.add(m);
  }
  g.scale.setScalar(scale);
  return g;
}

/**
 * Dynamically builds all 8 procedural composite 3D objects (5–12 parts each),
 * styled by Material + Trait!
 */
export function buildPromptedObject(
  objType: PromptObject,
  matType: PromptMaterial,
  trait: PromptTrait,
  textures: ProceduralTextureSet,
): BuiltObjectResult {
  const group = new THREE.Group();
  const mainMat = createMaterialForPrompt(matType, trait, textures);
  const trimMat = new THREE.MeshStandardMaterial({
    color:
      matType === 'iron'
        ? 0x94a3b8
        : matType === 'wood'
          ? 0x78350f
          : matType === 'stone'
            ? 0x475569
            : matType === 'jelly'
              ? 0xf472b6
              : matType === 'ice'
                ? 0xe0f2fe
                : 0xe2e8f0,
    roughness: Math.max(0.15, mainMat.roughness - 0.25),
    metalness: matType === 'iron' ? 0.9 : 0.12,
  });

  let pointLight: THREE.PointLight | undefined;

  if (objType === 'bridge') {
    const isLong = trait === 'long' || trait === 'strong';
    const isShort = trait === 'short' || trait === 'light';
    const length = isLong ? 7.2 : isShort ? 2.5 : 3.2;
    const width = trait === 'heavy' || trait === 'strong' ? 2.8 : 2.3;
    const deckY = 0.0;

    const plankCount = isLong ? 9 : 4;
    const plankLen = length / plankCount;
    for (let i = 0; i < plankCount; i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(plankLen - 0.08, 0.28, width), mainMat);
      plank.position.set(-length / 2 + plankLen * (i + 0.5), deckY - 0.14, 0);
      plank.castShadow = true;
      plank.receiveShadow = true;
      group.add(plank);
    }

    const beamGeo = new THREE.BoxGeometry(length + 0.15, 0.24, 0.22);
    const b1 = new THREE.Mesh(beamGeo, trimMat);
    b1.position.set(0, deckY - 0.26, -width / 2 + 0.12);
    const b2 = b1.clone();
    b2.position.z = width / 2 - 0.12;
    group.add(b1, b2);

    const postCount = isLong ? 4 : 2;
    for (let i = 0; i < postCount; i++) {
      const px = -length / 2 + 0.4 + (i * (length - 0.8)) / Math.max(1, postCount - 1);
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.16), trimMat);
        post.position.set(px, deckY + 0.42, side * (width / 2 - 0.12));
        post.castShadow = true;
        group.add(post);
      }
    }
    const railGeo = new THREE.BoxGeometry(length, 0.12, 0.14);
    const r1 = new THREE.Mesh(railGeo, trimMat);
    r1.position.set(0, deckY + 0.82, -width / 2 + 0.12);
    const r2 = r1.clone();
    r2.position.z = width / 2 - 0.12;
    group.add(r1, r2);

    if (trait === 'strong' || trait === 'heavy') {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(length * 0.44, 0.14, 8, 18, Math.PI),
        trimMat,
      );
      arch.position.set(0, deckY, -width / 2 + 0.12);
      const arch2 = arch.clone();
      arch2.position.z = width / 2 - 0.12;
      group.add(arch, arch2);
    }
  } else if (objType === 'ladder') {
    const isTall = trait === 'tall' || trait === 'long';
    const height = isTall ? 5.2 : trait === 'short' ? 2.1 : 2.8;
    const width = 1.45;
    const railGeo = new THREE.BoxGeometry(0.18, height, 0.18);

    const railL = new THREE.Mesh(railGeo, mainMat);
    railL.position.set(0, height / 2, -width / 2);
    railL.castShadow = true;
    const railR = railL.clone();
    railR.position.z = width / 2;
    group.add(railL, railR);

    const padGeo = new THREE.BoxGeometry(0.32, 0.14, 0.32);
    const padL = new THREE.Mesh(padGeo, trimMat);
    padL.position.set(0, 0.07, -width / 2);
    const padR = padL.clone();
    padR.position.z = width / 2;
    group.add(padL, padR);

    const rungCount = isTall ? 9 : 4;
    const rungGeo = new THREE.CylinderGeometry(0.08, 0.08, width, 10);
    rungGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < rungCount; i++) {
      const rung = new THREE.Mesh(rungGeo, trimMat);
      rung.position.set(0, 0.42 + (i * (height - 0.72)) / Math.max(1, rungCount - 1), 0);
      rung.castShadow = true;
      group.add(rung);
    }
  } else if (objType === 'weight') {
    const isHeavy = trait === 'heavy' || trait === 'strong';
    const scale = isHeavy ? 1.35 : trait === 'light' || trait === 'short' ? 0.55 : 0.8;

    const baseBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75 * scale, 1.05 * scale, 1.25 * scale, 6),
      mainMat,
    );
    baseBody.position.y = 0.625 * scale;
    baseBody.castShadow = true;
    baseBody.receiveShadow = true;
    group.add(baseBody);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55 * scale, 0.72 * scale, 0.22 * scale, 10),
      trimMat,
    );
    collar.position.y = 1.32 * scale;
    group.add(collar);

    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.45 * scale, 0.12 * scale, 8, 16, Math.PI),
      trimMat,
    );
    handle.position.y = 1.42 * scale;
    handle.castShadow = true;
    group.add(handle);

    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.18 * scale, 0.55 * scale, 0.85 * scale),
      trimMat,
    );
    plate.position.set(0.85 * scale, 0.6 * scale, 0);
    const plate2 = plate.clone();
    plate2.position.x = -0.85 * scale;
    group.add(plate, plate2);
  } else if (objType === 'wall') {
    const isStrongOrTall = trait === 'strong' || trait === 'tall' || trait === 'heavy';
    const height = isStrongOrTall ? 3.5 : 1.1;
    const widthZ = isStrongOrTall ? 4.4 : 2.6;
    const thickX = isStrongOrTall ? 1.05 : 0.45;

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(thickX + 0.35, 0.4, widthZ + 0.3),
      trimMat,
    );
    plinth.position.y = 0.2;
    plinth.receiveShadow = true;
    group.add(plinth);

    const wallBody = new THREE.Mesh(new THREE.BoxGeometry(thickX, height, widthZ), mainMat);
    wallBody.position.y = 0.2 + height / 2;
    wallBody.castShadow = true;
    wallBody.receiveShadow = true;
    group.add(wallBody);

    const merlonCount = 4;
    for (let i = 0; i < merlonCount; i++) {
      const mz = -widthZ / 2 + 0.45 + (i * (widthZ - 0.9)) / (merlonCount - 1);
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(thickX + 0.12, 0.48, 0.62), trimMat);
      merlon.position.set(0, 0.2 + height + 0.24, mz);
      merlon.castShadow = true;
      group.add(merlon);
    }

    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(thickX + 0.4, height + 0.2, 0.55),
        trimMat,
      );
      pillar.position.set(0, 0.2 + height / 2, side * (widthZ / 2 + 0.15));
      pillar.castShadow = true;
      group.add(pillar);
    }

    const emblem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.16, 6),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 }),
    );
    emblem.rotation.z = Math.PI / 2;
    emblem.position.set(thickX / 2 + 0.06, 0.2 + height * 0.55, 0);
    group.add(emblem);
  } else if (objType === 'lantern') {
    const isLit = trait === 'glowing';
    const scale = trait === 'tall' ? 1.25 : 1.05;

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.32, 6), mainMat);
    base.position.y = 0.16;
    base.castShadow = true;
    group.add(base);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 1.3, 8), trimMat);
    post.position.y = 0.95;
    post.castShadow = true;
    group.add(post);

    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.52, 0.22, 6), mainMat);
    tray.position.y = 1.65;
    group.add(tray);

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.15, 6), trimMat);
      strut.position.set(Math.cos(a) * 0.48, 2.28, Math.sin(a) * 0.48);
      group.add(strut);
    }

    const bulbMat = isLit
      ? new THREE.MeshStandardMaterial({
          color: 0xfff3b0,
          emissive: 0xffc300,
          emissiveIntensity: 2.2,
          roughness: 0.1,
        })
      : new THREE.MeshStandardMaterial({
          color: 0x475569,
          roughness: 0.75,
          metalness: 0.1,
        });
    const bulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 1), bulbMat);
    bulb.position.y = 2.28;
    group.add(bulb);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.84, 0.58, 6), mainMat);
    roof.position.y = 3.12;
    roof.castShadow = true;
    group.add(roof);

    const finial = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 6, 12), trimMat);
    finial.position.y = 3.5;
    group.add(finial);

    if (isLit) {
      pointLight = new THREE.PointLight(0xffd166, 18, 26, 1.4);
      pointLight.position.set(0, 2.4, 0);
      group.add(pointLight);
    }
    group.scale.setScalar(scale);
  } else if (objType === 'boat') {
    // 8-part composite low-poly Sailboat / River Craft
    const scale = trait === 'short' ? 0.65 : trait === 'long' || trait === 'floating' || trait === 'strong' ? 1.15 : 0.95;

    // Hull bottom deck
    const hullBottom = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.42, 1.65), mainMat);
    hullBottom.position.y = 0.25;
    hullBottom.castShadow = true;
    hullBottom.receiveShadow = true;
    group.add(hullBottom);

    // Pointed bow prow (+X)
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.1, 4), mainMat);
    bow.rotation.z = -Math.PI / 2;
    bow.rotation.x = Math.PI / 4;
    bow.scale.set(0.55, 1, 1.05);
    bow.position.set(1.9, 0.36, 0);
    bow.castShadow = true;
    group.add(bow);

    // Side gunwales & stern wall
    const wallL = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.45, 0.16), trimMat);
    wallL.position.set(0, 0.64, -0.78);
    const wallR = wallL.clone();
    wallR.position.z = 0.78;
    const stern = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 1.72), trimMat);
    stern.position.set(-1.38, 0.64, 0);
    group.add(wallL, wallR, stern);

    // Inner bench seat
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 1.5), trimMat);
    bench.position.set(-0.4, 0.56, 0);
    group.add(bench);

    // Mast & crisp triangular billowing sail
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.75, 8), trimMat);
    mast.position.set(0.45, 1.65, 0);
    mast.castShadow = true;
    group.add(mast);

    const sailShape = new THREE.Shape();
    sailShape.moveTo(0, 0);
    sailShape.lineTo(1.35, 0.2);
    sailShape.lineTo(0, 1.85);
    sailShape.closePath();
    const sailMat = new THREE.MeshStandardMaterial({
      color: trait === 'floating' ? 0xfef08a : 0xffffff,
      roughness: 0.75,
      side: THREE.DoubleSide,
    });
    const sail = new THREE.Mesh(
      new THREE.ExtrudeGeometry(sailShape, { depth: 0.05, bevelEnabled: false }),
      sailMat,
    );
    sail.position.set(0.5, 1.0, -0.025);
    group.add(sail);

    // Lifebuoy accent if floating trait
    if (trait === 'floating') {
      const buoy = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.09, 8, 14),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 }),
      );
      buoy.position.set(-0.2, 0.68, 0.88);
      group.add(buoy);
    }

    group.scale.setScalar(scale);
  } else if (objType === 'trampoline') {
    // 10-part composite Spring Trampoline
    const isBouncy = trait === 'bouncy' || trait === 'strong' || trait === 'fireproof';
    const radius = isBouncy ? 1.55 : 1.0;

    // Outer metallic/material rim ring
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.16, 10, 22), mainMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.78;
    rim.castShadow = true;
    group.add(rim);

    // 6 Support legs
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.78, 8), trimMat);
      leg.position.set(Math.cos(a) * (radius - 0.1), 0.39, Math.sin(a) * (radius - 0.1));
      leg.castShadow = true;
      group.add(leg);
    }

    // Central jumping mat disc + target bullseye
    const matColor =
      matType === 'stone'
        ? 0x64748b
        : trait === 'bouncy'
          ? 0xec4899
          : trait === 'fireproof'
            ? 0xf97316
            : 0x2563eb;
    const bounceMat = new THREE.Mesh(
      new THREE.CylinderGeometry(radius - 0.24, radius - 0.24, 0.12, 20),
      new THREE.MeshStandardMaterial({
        color: matColor,
        roughness: 0.45,
        emissive: isBouncy ? new THREE.Color(matColor) : new THREE.Color(0x000000),
        emissiveIntensity: isBouncy ? 0.25 : 0,
      }),
    );
    bounceMat.position.y = 0.78;
    bounceMat.receiveShadow = true;
    group.add(bounceMat);

    // Inner bright target ring
    const targetRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.46, 0.06, 6, 18),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 }),
    );
    targetRing.rotation.x = Math.PI / 2;
    targetRing.position.y = 0.85;
    group.add(targetRing);

    // Extra coiled base spring under center when bouncy
    if (isBouncy) {
      const coil = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.52, 0.65, 10, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8, roughness: 0.25, side: THREE.DoubleSide }),
      );
      coil.position.y = 0.36;
      group.add(coil);
    }
  } else if (objType === 'umbrella') {
    // 8-part composite Giant Protective Umbrella
    const isWideStrong = trait === 'fireproof' || trait === 'strong' || trait === 'heavy' || trait === 'long';
    const canopyR = isWideStrong ? 2.25 : 1.15;
    const poleH = 3.1;

    // Handle shaft
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, poleH, 10), trimMat);
    shaft.position.y = poleH / 2 + 0.25;
    shaft.castShadow = true;
    group.add(shaft);

    // Curved J-hook handle at bottom
    const hook = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.08, 8, 14, Math.PI),
      trimMat,
    );
    hook.rotation.z = Math.PI;
    hook.position.set(0.24, 0.28, 0);
    group.add(hook);

    // Sculpted 8-panel umbrella canopy
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(canopyR, 0.95, 8),
      mainMat,
    );
    canopy.position.y = poleH + 0.1;
    canopy.castShadow = true;
    canopy.receiveShadow = true;
    group.add(canopy);

    // Protective rim ring
    const canopyRim = new THREE.Mesh(
      new THREE.TorusGeometry(canopyR - 0.05, 0.09, 8, 16),
      trimMat,
    );
    canopyRim.rotation.x = Math.PI / 2;
    canopyRim.position.y = poleH - 0.36;
    group.add(canopyRim);

    // Top finial spike
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 8), trimMat);
    finial.position.y = poleH + 0.72;
    group.add(finial);

    // Glowing heat-shield emblem ring when fireproof
    if (trait === 'fireproof') {
      const shieldRing = new THREE.Mesh(
        new THREE.TorusGeometry(canopyR * 0.56, 0.07, 6, 16),
        new THREE.MeshStandardMaterial({
          color: 0xf97316,
          emissive: 0xea580c,
          emissiveIntensity: 0.7,
          roughness: 0.2,
        }),
      );
      shieldRing.rotation.x = Math.PI / 2;
      shieldRing.position.y = poleH + 0.14;
      group.add(shieldRing);
    }
  } else if (objType === 'parachute') {
    // 9-part composite Canopy Parachute
    const isWide = trait === 'wide' || trait === 'light' || trait === 'floating';
    const canopyR = isWide ? 1.85 : 1.05;
    const canopyY = 2.6;

    const canopy = new THREE.Mesh(
      new THREE.SphereGeometry(canopyR, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      mainMat,
    );
    canopy.position.y = canopyY;
    canopy.castShadow = true;
    group.add(canopy);

    // Contrasting canopy stripe ring
    const stripe = new THREE.Mesh(
      new THREE.TorusGeometry(canopyR * 0.99, 0.07, 6, 18),
      trimMat,
    );
    stripe.rotation.x = Math.PI / 2;
    stripe.position.y = canopyY + 0.04;
    group.add(stripe);

    // 6 suspension ropes converging to harness bar
    const cordMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 });
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const topX = Math.cos(a) * (canopyR * 0.88);
      const topZ = Math.sin(a) * (canopyR * 0.88);
      const len = Math.hypot(topX, canopyY - 0.55, topZ);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, len, 6), cordMat);
      cord.position.set(topX * 0.5, (canopyY + 0.55) * 0.5, topZ * 0.5);
      cord.lookAt(topX, canopyY, topZ);
      cord.rotateX(Math.PI / 2);
      group.add(cord);
    }

    // Harness ring & backpack buckle
    const harness = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.07, 8, 14), trimMat);
    harness.rotation.x = Math.PI / 2;
    harness.position.y = 0.55;
    group.add(harness);
  } else if (objType === 'magnet') {
    // 7-part iconic Giant U-Shaped Horseshoe Magnet
    const isStrong = trait === 'magnetic' || trait === 'strong' || trait === 'wide';
    const scale = isStrong ? 1.15 : 0.72;
    const redMat =
      matType === 'iron' || matType === 'crystal'
        ? new THREE.MeshStandardMaterial({
            color: matType === 'crystal' ? 0xa855f7 : 0xdc2626,
            roughness: 0.25,
            metalness: 0.75,
            emissive: isStrong ? new THREE.Color(0x991b1b) : new THREE.Color(0x000000),
            emissiveIntensity: isStrong ? 0.3 : 0,
          })
        : mainMat;
    const tipMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.18,
    });

    // Base pedestal
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.34, 10), trimMat);
    base.position.y = 0.17;
    group.add(base);

    // Horseshoe curved back arch facing +X
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.28, 10, 18, Math.PI), redMat);
    arch.rotation.z = Math.PI / 2;
    arch.position.set(-0.2, 1.55, 0);
    arch.castShadow = true;
    group.add(arch);

    // Top & bottom pole arms pointing +X
    const armGeo = new THREE.BoxGeometry(1.15, 0.52, 0.52);
    const topArm = new THREE.Mesh(armGeo, redMat);
    topArm.position.set(0.36, 2.5, 0);
    const botArm = new THREE.Mesh(armGeo, redMat);
    botArm.position.set(0.36, 0.6, 0);
    group.add(topArm, botArm);

    // Silver pole tips
    const tipGeo = new THREE.BoxGeometry(0.45, 0.54, 0.54);
    const topTip = new THREE.Mesh(tipGeo, tipMat);
    topTip.position.set(1.08, 2.5, 0);
    const botTip = new THREE.Mesh(tipGeo, tipMat);
    botTip.position.set(1.08, 0.6, 0);
    group.add(topTip, botTip);

    // Magnetic field glow ring when magnetic
    if (isStrong) {
      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.06, 6, 18),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0ea5e9,
          emissiveIntensity: 1.1,
          transparent: true,
          opacity: 0.85,
        }),
      );
      wave.rotation.y = Math.PI / 2;
      wave.position.set(1.55, 1.55, 0);
      group.add(wave);
    }
    group.scale.setScalar(scale);
  } else if (objType === 'shield') {
    // 6-part Energy Dome Shield Projector
    const isCharged =
      trait === 'glowing' ||
      trait === 'strong' ||
      trait === 'fireproof' ||
      trait === 'wide' ||
      trait === 'magnetic';
    const radius = isCharged ? 2.15 : 1.2;

    // Octagonal emitter base
    const emitter = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.15, 0.42, 8), trimMat);
    emitter.position.y = 0.21;
    emitter.castShadow = true;
    group.add(emitter);

    // Central crystal core
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: isCharged ? 1.5 : 0.35,
        roughness: 0.15,
      }),
    );
    core.position.y = 0.78;
    group.add(core);

    // Translucent energy dome
    const domeMat = new THREE.MeshStandardMaterial({
      color: matType === 'crystal' ? 0xa855f7 : matType === 'iron' ? 0x38bdf8 : mainMat.color,
      emissive: isCharged
        ? new THREE.Color(matType === 'crystal' ? 0x7c3aed : 0x0284c7)
        : new THREE.Color(0x000000),
      emissiveIntensity: isCharged ? 0.55 : 0.08,
      transparent: true,
      opacity: isCharged ? 0.42 : 0.25,
      roughness: 0.12,
      metalness: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
      domeMat,
    );
    dome.position.y = 0.18;
    group.add(dome);

    // Equatorial energy ring
    const eqRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.96, 0.08, 8, 22),
      new THREE.MeshStandardMaterial({
        color: 0x67e8f9,
        emissive: 0x22d3ee,
        emissiveIntensity: isCharged ? 1.1 : 0.2,
      }),
    );
    eqRing.rotation.x = Math.PI / 2;
    eqRing.position.y = 0.45;
    group.add(eqRing);

    if (isCharged) {
      pointLight = new THREE.PointLight(0x38bdf8, 10, 16, 1.5);
      pointLight.position.set(0, 1.3, 0);
      group.add(pointLight);
    }
  } else if (objType === 'rocket') {
    // 10-part Pixar-style Chunky Space Rocket
    const isPowerful =
      trait === 'strong' || trait === 'fireproof' || trait === 'tall' || trait === 'glowing';
    const scale = isPowerful ? 1.15 : 0.72;

    // Fuselage body
    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, 2.5, 14), mainMat);
    fuselage.position.y = 1.9;
    fuselage.castShadow = true;
    group.add(fuselage);

    // Nose cone
    const nose = new THREE.Mesh(
      new THREE.ConeGeometry(0.68, 1.15, 14),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3, metalness: 0.35 }),
    );
    nose.position.y = 3.72;
    nose.castShadow = true;
    group.add(nose);

    // Circular glowing porthole window
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 16), trimMat);
    frame.position.set(0, 2.35, 0.73);
    group.add(frame);

    const glass = new THREE.Mesh(
      new THREE.CircleGeometry(0.24, 14),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.8,
        roughness: 0.1,
      }),
    );
    glass.position.set(0, 2.35, 0.75);
    group.add(glass);

    // 3 Swept tail fins
    const finMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.4 });
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.65), finMat);
      fin.position.set(Math.sin(a) * 0.82, 0.95, Math.cos(a) * 0.82);
      fin.rotation.y = a;
      fin.castShadow = true;
      group.add(fin);
    }

    // Engine nozzle
    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.56, 0.45, 12),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.25 }),
    );
    nozzle.position.y = 0.46;
    group.add(nozzle);

    // Flame plume when powerful
    if (isPowerful) {
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.42, 0.95, 10),
        new THREE.MeshStandardMaterial({
          color: 0xfacc15,
          emissive: 0xf97316,
          emissiveIntensity: 1.5,
          roughness: 0.2,
        }),
      );
      flame.rotation.x = Math.PI;
      flame.position.y = -0.15;
      group.add(flame);
    }

    group.scale.setScalar(scale);
  } else if (objType === 'anchor') {
    // 8-part chunky low-poly storm anchor
    const isHeavy = trait === 'heavy' || trait === 'strong' || trait === 'windproof';
    const scale = isHeavy ? 1.18 : 0.88;

    // Base plinth ring so anchor sits proudly on ground
    const baseFoot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.08, 0.24, 12),
      trimMat,
    );
    baseFoot.position.y = 0.12;
    baseFoot.receiveShadow = true;
    group.add(baseFoot);

    // Central vertical shank
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 2.3, 10), mainMat);
    shank.position.y = 1.35;
    shank.castShadow = true;
    group.add(shank);

    // Horizontal upper crossbar stock
    const stock = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.26, 0.32), trimMat);
    stock.position.y = 2.08;
    stock.castShadow = true;
    group.add(stock);

    // End caps on crossbar
    for (const side of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), mainMat);
      cap.position.set(side * 0.92, 2.08, 0);
      group.add(cap);
    }

    // Top mounting shackle ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 8, 16), trimMat);
    ring.position.y = 2.74;
    ring.castShadow = true;
    group.add(ring);

    // Curved lower fluke arc
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.2, 8, 16, Math.PI), mainMat);
    crown.rotation.z = Math.PI;
    crown.position.y = 1.12;
    crown.castShadow = true;
    group.add(crown);

    // Pointed fluke blades at tips
    for (const side of [-1, 1]) {
      const fluke = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.56, 4), trimMat);
      fluke.position.set(side * 0.94, 1.32, 0);
      fluke.rotation.z = side * -0.45;
      fluke.castShadow = true;
      group.add(fluke);
    }

    group.scale.setScalar(scale);
  } else if (objType === 'sail') {
    // 8-part billowing wind-sail skiff
    const scale = trait === 'windproof' || trait === 'tall' || trait === 'flexible' ? 1.14 : 0.94;

    // Skiff hull / base raft
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.34, 1.9), trimMat);
    hull.position.y = 0.22;
    hull.castShadow = true;
    hull.receiveShadow = true;
    group.add(hull);

    // Raised prow & stern trims
    const prow = new THREE.Mesh(new THREE.ConeGeometry(1.0, 0.85, 4), trimMat);
    prow.rotation.z = -Math.PI / 2;
    prow.rotation.y = Math.PI / 4;
    prow.position.set(1.55, 0.34, 0);
    group.add(prow);

    // Tall mast pole
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.13, 3.0, 8),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }),
    );
    mast.position.set(-0.2, 1.72, 0);
    mast.castShadow = true;
    group.add(mast);

    // Horizontal boom bar
    const boom = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 1.85, 8),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }),
    );
    boom.rotation.z = Math.PI / 2;
    boom.position.set(0.55, 0.98, 0);
    group.add(boom);

    // Billowing sail canopy (curved cylinder segment)
    const sailGeo = new THREE.CylinderGeometry(1.25, 1.25, 2.0, 12, 1, true, -0.75, 1.5);
    const sailMat = mainMat.clone();
    sailMat.side = THREE.DoubleSide;
    const sailSheet = new THREE.Mesh(sailGeo, sailMat);
    sailSheet.rotation.y = -Math.PI / 2;
    sailSheet.position.set(-0.85, 1.92, 0);
    sailSheet.castShadow = true;
    group.add(sailSheet);

    // Wind pennant at mast top
    const pennant = new THREE.Mesh(
      new THREE.ConeGeometry(0.2, 0.65, 3),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 }),
    );
    pennant.rotation.z = -Math.PI / 2;
    pennant.position.set(0.18, 3.12, 0);
    group.add(pennant);

    group.scale.setScalar(scale);
  } else if (objType === 'tent') {
    // 9-part geodesic storm shelter tent
    const scale = trait === 'windproof' || trait === 'strong' || trait === 'insulated' ? 1.15 : 0.95;

    // Ground floor mat
    const floor = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 2.8), trimMat);
    floor.position.y = 0.08;
    floor.receiveShadow = true;
    group.add(floor);

    // A-frame pitched tent canopy
    const canopyGeo = new THREE.CylinderGeometry(1.55, 1.55, 2.55, 3);
    const canopy = new THREE.Mesh(canopyGeo, mainMat);
    canopy.rotation.z = Math.PI / 2;
    canopy.rotation.x = Math.PI / 6;
    canopy.position.set(0, 0.92, 0);
    canopy.castShadow = true;
    canopy.receiveShadow = true;
    group.add(canopy);

    // Glowing cozy interior doorway arch
    const door = new THREE.Mesh(
      new THREE.ConeGeometry(0.62, 1.25, 3),
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xf59e0b,
        emissiveIntensity: trait === 'glowing' ? 1.1 : 0.32,
        roughness: 0.4,
      }),
    );
    door.position.set(0, 0.72, 1.3);
    group.add(door);

    // Ridge pole & 4 corner storm anchor stakes
    const ridge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 2.75, 8),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.25 }),
    );
    ridge.rotation.z = Math.PI / 2;
    ridge.position.y = 1.72;
    group.add(ridge);

    const stakeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.6, roughness: 0.35 });
    for (const sx of [-1.45, 1.45]) {
      for (const sz of [-1.45, 1.45]) {
        const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.48, 6), stakeMat);
        stake.position.set(sx, 0.2, sz);
        stake.rotation.z = sx > 0 ? -0.35 : 0.35;
        group.add(stake);
      }
    }

    group.scale.setScalar(scale);
  } else if (objType === 'elevator') {
    // 10-part industrial lift tower & cab
    const height = trait === 'tall' || trait === 'strong' || trait === 'insulated' ? 3.55 : 2.25;

    // Base anchor slab
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.26, 2.5), trimMat);
    slab.position.y = 0.13;
    slab.receiveShadow = true;
    group.add(slab);

    // Two vertical guide rail pillars
    const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.25 });
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.24, height, 0.24), railMat);
      rail.position.set(0, 0.26 + height / 2, side * 1.08);
      rail.castShadow = true;
      group.add(rail);
    }

    // Top gantry crossbeam & pulley wheel
    const gantry = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, 2.55), railMat);
    gantry.position.set(0, 0.26 + height + 0.12, 0);
    gantry.castShadow = true;
    group.add(gantry);

    const pulley = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.06, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.75, roughness: 0.3 }),
    );
    pulley.position.set(0, 0.26 + height + 0.34, 0);
    group.add(pulley);

    // Passenger cab floor + safety waist rails
    const cab = new THREE.Group();
    cab.name = 'elevatorCab';
    const cabFloor = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 1.9), mainMat);
    cabFloor.castShadow = true;
    cabFloor.receiveShadow = true;
    cab.add(cabFloor);

    const railBack = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.78, 1.85), trimMat);
    railBack.position.set(-0.9, 0.48, 0);
    const railSideL = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 0.12), trimMat);
    railSideL.position.set(0, 0.78, -0.9);
    const railSideR = railSideL.clone();
    railSideR.position.z = 0.9;
    cab.add(railBack, railSideL, railSideR);

    // Illuminated signal beacon on cab
    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 8, 8),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.1,
      }),
    );
    beacon.position.set(-0.85, 0.98, 0.85);
    cab.add(beacon);

    cab.position.y = 0.42;
    group.add(cab);

    // Suspension cables
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.3 });
    for (const side of [-0.55, 0.55]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, height, 6), cableMat);
      cable.position.set(0, 0.26 + height / 2, side);
      group.add(cable);
    }
  }

  return {
    group,
    pointLight,
    baseScaleX: group.scale.x,
    baseScaleY: group.scale.y,
    baseScaleZ: group.scale.z,
  };
}

/**
 * Biome Scenery Helpers for Worlds 2 (Ice), 3 (Lava), and 4 (Space)
 */
export function createIceCrystalSpire(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0x67e8f9,
    emissive: 0x0e7490,
    emissiveIntensity: 0.32,
    roughness: 0.12,
    metalness: 0.2,
    transparent: true,
    opacity: 0.86,
  });
  const main = new THREE.Mesh(new THREE.ConeGeometry(0.48, 2.2, 6), mat);
  main.position.y = 1.1;
  main.castShadow = true;
  g.add(main);

  const side1 = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.3, 5), mat);
  side1.position.set(0.38, 0.62, 0.15);
  side1.rotation.z = -0.28;
  g.add(side1);

  const side2 = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.05, 5), mat);
  side2.position.set(-0.32, 0.5, -0.18);
  side2.rotation.z = 0.32;
  g.add(side2);

  g.scale.setScalar(scale);
  return g;
}

export function createVolcanoSpire(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.92 });
  const magmaMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 1.2,
    roughness: 0.3,
  });
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.9, 6), rockMat);
  cone.position.y = 0.95;
  cone.castShadow = true;
  g.add(cone);

  const glowTip = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.25, 6), magmaMat);
  glowTip.position.y = 1.85;
  g.add(glowTip);

  g.scale.setScalar(scale);
  return g;
}

export function createSpaceBeacon(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.18, 2.1, 8),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 }),
  );
  pole.position.y = 1.05;
  g.add(pole);

  const orb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32, 0),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.4,
      roughness: 0.15,
    }),
  );
  orb.position.y = 2.35;
  g.add(orb);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.04, 6, 16),
    new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x9333ea, emissiveIntensity: 0.9 }),
  );
  ring.position.y = 2.35;
  ring.rotation.x = Math.PI / 3;
  g.add(ring);

  g.scale.setScalar(scale);
  return g;
}

export function createRingedPlanet(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 20, 16),
    new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x312e81,
      emissiveIntensity: 0.4,
      roughness: 0.6,
    }),
  );
  g.add(sphere);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(4.2, 0.32, 6, 36),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.45,
      roughness: 0.4,
    }),
  );
  ring.rotation.x = Math.PI / 2.3;
  ring.rotation.y = 0.3;
  g.add(ring);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Biome Scenery Helpers for Worlds 5 (Ocean), 6 (Jungle), and 7 (Cyber City)
 */
export function createCoralReefProp(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const coralPink = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    roughness: 0.55,
    flatShading: true,
  });
  const coralOrange = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    roughness: 0.55,
    flatShading: true,
  });
  const pearlMat = new THREE.MeshStandardMaterial({
    color: 0xa5f3fc,
    emissive: 0x22d3ee,
    emissiveIntensity: 0.75,
    roughness: 0.15,
  });

  const mainStem = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 1.45, 7), coralPink);
  mainStem.position.y = 0.72;
  mainStem.castShadow = true;
  g.add(mainStem);

  const branchL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 1.0, 6), coralPink);
  branchL.position.set(-0.34, 0.96, 0.12);
  branchL.rotation.z = 0.45;
  g.add(branchL);

  const branchR = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.15, 6), coralOrange);
  branchR.position.set(0.34, 0.88, -0.1);
  branchR.rotation.z = -0.38;
  g.add(branchR);

  const bulb1 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), coralOrange);
  bulb1.position.set(0, 1.5, 0);
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), pearlMat);
  pearl.position.set(0.18, 0.22, 0.34);
  g.add(bulb1, pearl);

  g.scale.setScalar(scale);
  return g;
}

export function createJunglePalmTree(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.88, flatShading: true });
  const frondMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.68, flatShading: true });
  const cocoMat = new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.8 });

  const segs: [number, number, number, number][] = [
    [0, 0.45, 0.24, 0.08],
    [0.12, 1.25, 0.2, 0.14],
    [0.32, 2.0, 0.16, 0.2],
  ];
  for (const [sx, sy, r, tilt] of segs) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.86, r, 0.88, 7), trunkMat);
    seg.position.set(sx, sy, 0);
    seg.rotation.z = -tilt;
    seg.castShadow = true;
    g.add(seg);
  }

  const crownPos = new THREE.Vector3(0.46, 2.42, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.45, 4), frondMat);
    frond.position.set(
      crownPos.x + Math.cos(a) * 0.62,
      crownPos.y + 0.08,
      crownPos.z + Math.sin(a) * 0.62,
    );
    frond.rotation.z = -Math.cos(a) * 1.18;
    frond.rotation.x = Math.sin(a) * 1.18;
    frond.castShadow = true;
    g.add(frond);
  }

  for (let c = 0; c < 3; c++) {
    const a = (c * Math.PI * 2) / 3;
    const coco = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), cocoMat);
    coco.position.set(crownPos.x + Math.cos(a) * 0.2, crownPos.y - 0.14, Math.sin(a) * 0.2);
    g.add(coco);
  }

  g.scale.setScalar(scale);
  return g;
}

export function createCyberTowerProp(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.25,
    metalness: 0.78,
  });
  const cyanNeon = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.3,
    roughness: 0.15,
  });
  const pinkNeon = new THREE.MeshStandardMaterial({
    color: 0xf472b6,
    emissive: 0xec4899,
    emissiveIntensity: 1.2,
    roughness: 0.15,
  });

  const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.4, 0.95), hullMat);
  base.position.y = 1.2;
  base.castShadow = true;
  g.add(base);

  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.9, 0.62), hullMat);
  upper.position.y = 2.8;
  g.add(upper);

  for (let row = 0; row < 3; row++) {
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.12, 1.0),
      row % 2 === 0 ? cyanNeon : pinkNeon,
    );
    band.position.y = 0.65 + row * 0.68;
    g.add(band);
  }

  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.85, 8), cyanNeon);
  spire.position.y = 3.65;
  g.add(spire);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Biome Scenery Helper for World 8 (Storm & Nature Kingdom)
 */
export function createStormVaneProp(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9, flatShading: true });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, metalness: 0.72, roughness: 0.3 });
  const flagMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.45,
    side: THREE.DoubleSide,
  });

  const monolith = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), stoneMat);
  monolith.scale.set(1.0, 1.45, 0.85);
  monolith.position.y = 0.85;
  monolith.castShadow = true;
  g.add(monolith);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 2.35, 8), copperMat);
  mast.position.set(0.15, 2.2, 0);
  g.add(mast);

  const arrow = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.1, 0.08), copperMat);
  arrow.position.set(0.15, 3.15, 0);
  g.add(arrow);

  const flag = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.95, 3), flagMat);
  flag.rotation.z = -Math.PI / 2;
  flag.position.set(0.68, 2.8, 0);
  g.add(flag);

  const moss = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 7, 6),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.8, flatShading: true }),
  );
  moss.scale.set(1.3, 0.45, 1.1);
  moss.position.set(-0.28, 0.25, 0.52);
  g.add(moss);

  g.scale.setScalar(scale);
  return g;
}
