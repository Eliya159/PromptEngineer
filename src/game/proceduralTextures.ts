import * as THREE from 'three';

export interface ProceduralTextureSet {
  woodBump: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  metalBump: THREE.CanvasTexture;
  paperBump: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Wood grain bump texture (linear data map)
  const [woodCanvas, wCtx] = makeCanvas(256);
  wCtx.fillStyle = '#808080';
  wCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    const shade = 110 + Math.floor(Math.sin(y * 0.25) * 28 + Math.sin(y * 0.07) * 18);
    wCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    wCtx.fillRect(0, y, 256, 2);
  }
  // Plank seams
  wCtx.fillStyle = '#383838';
  wCtx.fillRect(0, 64, 256, 3);
  wCtx.fillRect(0, 128, 256, 3);
  wCtx.fillRect(0, 192, 256, 3);
  const woodBump = new THREE.CanvasTexture(woodCanvas);
  woodBump.wrapS = woodBump.wrapT = THREE.RepeatWrapping;
  woodBump.anisotropy = maxAnisotropy;

  // 2. Chiseled stone block bump texture
  const [stoneCanvas, sCtx] = makeCanvas(256);
  sCtx.fillStyle = '#888888';
  sCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    const v = 90 + ((i * 31) % 85);
    sCtx.fillStyle = `rgb(${v},${v},${v})`;
    sCtx.fillRect(x, y, 4, 4);
  }
  sCtx.strokeStyle = '#353535';
  sCtx.lineWidth = 4;
  for (let row = 0; row < 4; row++) {
    const y = row * 64;
    sCtx.beginPath();
    sCtx.moveTo(0, y);
    sCtx.lineTo(256, y);
    sCtx.stroke();
    const offset = (row % 2) * 64;
    for (let col = 0; col < 2; col++) {
      const x = (col * 128 + offset) % 256;
      sCtx.beginPath();
      sCtx.moveTo(x, y);
      sCtx.lineTo(x, y + 64);
      sCtx.stroke();
    }
  }
  const stoneBump = new THREE.CanvasTexture(stoneCanvas);
  stoneBump.wrapS = stoneBump.wrapT = THREE.RepeatWrapping;
  stoneBump.anisotropy = maxAnisotropy;

  // 3. Riveted steel plate bump texture
  const [metalCanvas, mCtx] = makeCanvas(256);
  mCtx.fillStyle = '#808080';
  mCtx.fillRect(0, 0, 256, 256);
  // Subtle brushed lines
  for (let y = 0; y < 256; y += 2) {
    const v = 122 + (y % 4 === 0 ? 10 : -8);
    mCtx.fillStyle = `rgb(${v},${v},${v})`;
    mCtx.fillRect(0, y, 256, 1);
  }
  // Plate border & corner rivets
  mCtx.strokeStyle = '#484848';
  mCtx.lineWidth = 4;
  mCtx.strokeRect(4, 4, 248, 248);
  const rivetPositions = [
    [22, 22],
    [234, 22],
    [22, 234],
    [234, 234],
    [128, 22],
    [128, 234],
  ];
  for (const [rx, ry] of rivetPositions) {
    mCtx.fillStyle = '#e0e0e0';
    mCtx.beginPath();
    mCtx.arc(rx, ry, 7, 0, Math.PI * 2);
    mCtx.fill();
  }
  const metalBump = new THREE.CanvasTexture(metalCanvas);
  metalBump.wrapS = metalBump.wrapT = THREE.RepeatWrapping;
  metalBump.anisotropy = maxAnisotropy;

  // 4. Folded origami paper crease bump
  const [paperCanvas, pCtx] = makeCanvas(256);
  pCtx.fillStyle = '#909090';
  pCtx.fillRect(0, 0, 256, 256);
  pCtx.strokeStyle = '#c8c8c8';
  pCtx.lineWidth = 3;
  pCtx.beginPath();
  pCtx.moveTo(0, 0);
  pCtx.lineTo(256, 256);
  pCtx.moveTo(256, 0);
  pCtx.lineTo(0, 256);
  pCtx.moveTo(128, 0);
  pCtx.lineTo(128, 256);
  pCtx.stroke();
  const paperBump = new THREE.CanvasTexture(paperCanvas);
  paperBump.wrapS = paperBump.wrapT = THREE.RepeatWrapping;
  paperBump.anisotropy = maxAnisotropy;

  // 5. Soft radial contact shadow disc
  const [shadowCanvas, shCtx] = makeCanvas(128);
  const grad = shCtx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.65)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.25)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  shCtx.fillStyle = grad;
  shCtx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  return {
    woodBump,
    stoneBump,
    metalBump,
    paperBump,
    contactShadow,
    dispose: () => {
      woodBump.dispose();
      stoneBump.dispose();
      metalBump.dispose();
      paperBump.dispose();
      contactShadow.dispose();
    },
  };
}
