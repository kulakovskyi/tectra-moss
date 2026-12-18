import {
  ACESFilmicToneMapping,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Material,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TX_MASCOT_SPRITE } from '@tectra-ng/blocks/mascot';
import {
  MASCOT_SCENE_BLINK_EVERY_S,
  MASCOT_SCENE_BLINK_S,
  MASCOT_SCENE_CELEBRATE_S,
  MASCOT_SCENE_ISLAND_RADIUS,
  MASCOT_SCENE_MAX_PIXEL_RATIO,
  MASCOT_SCENE_PLANTS,
  MASCOT_SCENE_WAVE_EVERY_S,
  MASCOT_SCENE_WAVE_S,
} from '../data/mascot-scene.data';
import {
  MascotPixel,
  MascotScene,
  MascotSceneColors,
  MascotSceneOptions,
  MascotVoxel as Voxel,
} from '../types/mascot-scene.interface';

function spritePixels(chars: string): MascotPixel[] {
  const centerX = (TX_MASCOT_SPRITE[0].length - 1) / 2;
  return TX_MASCOT_SPRITE.flatMap((row, y) =>
    [...row].flatMap((char, x) =>
      chars.includes(char) ? [{ x: x - centerX, y: TX_MASCOT_SPRITE.length - 1 - y }] : [],
    ),
  );
}

function bodyDepth(x: number): number {
  const edge = Math.abs(x) / (TX_MASCOT_SPRITE[0].length / 2);
  return Math.max(1, Math.round(2 * Math.sqrt(Math.max(0, 1 - edge * edge))));
}

function instanced(
  voxels: readonly Voxel[],
  geometry: RoundedBoxGeometry,
  material: Material,
): InstancedMesh {
  const mesh = new InstancedMesh(geometry, material, voxels.length);
  const dummy = new Object3D();
  voxels.forEach(([x, y, z], index) => {
    dummy.position.set(x, y, z);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function seeded(seed: number): () => number {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function createMascotScene({
  canvas,
  colors,
  reducedMotion,
}: MascotSceneOptions): MascotScene {
  const view = canvas.ownerDocument.defaultView;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(view?.devicePixelRatio ?? 1, MASCOT_SCENE_MAX_PIXEL_RATIO));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 1, 200);
  camera.position.set(0, 14, 52);
  camera.lookAt(0, 3.5, 0);

  const hemisphere = new HemisphereLight(0xffffff, 0xffffff, 1.4);
  const key = new DirectionalLight(0xffffff, 2.4);
  key.position.set(9, 20, 14);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -14;
  key.shadow.camera.right = 14;
  key.shadow.camera.top = 18;
  key.shadow.camera.bottom = -6;
  key.shadow.bias = -0.0015;
  key.shadow.radius = 6;
  const rim = new DirectionalLight(0xffffff, 1.6);
  rim.position.set(-12, 8, -12);
  scene.add(hemisphere, key, rim);

  const cube = new RoundedBoxGeometry(1, 1, 1, 2, 0.14);
  const materials = {
    body: new MeshStandardMaterial({ roughness: 0.45, metalness: 0.05 }),
    bodyShade: new MeshStandardMaterial({ roughness: 0.6 }),
    eye: new MeshStandardMaterial({ roughness: 0.3 }),
    pupil: new MeshStandardMaterial({ roughness: 0.2 }),
    glow: new MeshStandardMaterial({ roughness: 0.3, emissiveIntensity: 0.9 }),
    mossTop: new MeshStandardMaterial({ roughness: 0.85 }),
    mossMid: new MeshStandardMaterial({ roughness: 0.85 }),
    mossSide: new MeshStandardMaterial({ roughness: 0.9 }),
  };

  const stage = new Group();
  scene.add(stage);

  const island = new Group();
  const random = seeded(7);
  const topVoxels: Voxel[] = [];
  const midVoxels: Voxel[] = [];
  const sideVoxels: Voxel[] = [];
  for (let x = -MASCOT_SCENE_ISLAND_RADIUS; x <= MASCOT_SCENE_ISLAND_RADIUS; x++) {
    for (let z = -MASCOT_SCENE_ISLAND_RADIUS; z <= MASCOT_SCENE_ISLAND_RADIUS; z++) {
      const distance = Math.hypot(x, z * 1.15);
      if (distance > MASCOT_SCENE_ISLAND_RADIUS) {
        continue;
      }
      const depth = Math.max(1, Math.round((MASCOT_SCENE_ISLAND_RADIUS - distance) * 0.55));
      (random() > 0.72 ? midVoxels : topVoxels).push([x, 0, z]);
      for (let y = 1; y <= depth; y++) {
        sideVoxels.push([x, -y, z]);
      }
    }
  }
  const plantVoxels: Voxel[] = MASCOT_SCENE_PLANTS.flatMap(([x, z, height]) =>
    Array.from({ length: height }, (_, index): Voxel => [x, index + 1, z]),
  );
  island.add(
    instanced(topVoxels, cube, materials.mossTop),
    instanced([...midVoxels, ...plantVoxels], cube, materials.mossMid),
    instanced(sideVoxels, cube, materials.mossSide),
  );
  island.position.y = -0.5;
  stage.add(island);

  const mascot = new Group();
  const body = new Group();
  const bodyVoxels: Voxel[] = [];
  const shadeVoxels: Voxel[] = [];
  const frontVoxels = new Map<string, number>();
  for (const { x, y } of spritePixels('#EM')) {
    const depth = bodyDepth(x);
    for (let z = -depth; z <= depth; z++) {
      (z === -depth ? shadeVoxels : bodyVoxels).push([x, y, z]);
    }
    frontVoxels.set(`${x}:${y}`, depth);
  }
  const eyeVoxels: Voxel[] = spritePixels('E').map(({ x, y }) => [
    x,
    y,
    (frontVoxels.get(`${x}:${y}`) ?? 0) + 0.2,
  ]);
  const mouthVoxels: Voxel[] = spritePixels('M').map(({ x, y }) => [
    x,
    y,
    (frontVoxels.get(`${x}:${y}`) ?? 0) + 0.12,
  ]);
  const eyes = new Group();
  eyes.add(instanced(eyeVoxels, cube, materials.eye));
  const pupils = [-1, 1].map((side) => {
    const pupil = new Mesh(new RoundedBoxGeometry(0.9, 0.9, 0.5, 2, 0.12), materials.pupil);
    const eyeDepth = frontVoxels.get(`${side * 2}:6`) ?? 2;
    pupil.position.set(side * 2.5, 5.5, eyeDepth + 0.75);
    eyes.add(pupil);
    return pupil;
  });
  body.add(
    instanced(bodyVoxels, cube, materials.body),
    instanced(shadeVoxels, cube, materials.bodyShade),
    instanced(mouthVoxels, cube, materials.pupil),
    eyes,
  );
  mascot.add(body);

  const limb = (chars: string, pivotX: number, pivotY: number): Group => {
    const pivot = new Group();
    pivot.position.set(pivotX, pivotY, 0);
    const voxels = spritePixels(chars).map(({ x, y }): Voxel => [x - pivotX, y - pivotY, 0]);
    pivot.add(instanced(voxels, cube, materials.body));
    mascot.add(pivot);
    return pivot;
  };
  const leftArm = limb('h', -5.5, 5);
  const rightArm = limb('H', 5.5, 5);
  const leftLeg = limb('l', -3, 2);
  const rightLeg = limb('L', 3, 2);

  const antenna = new Group();
  antenna.position.set(0, 9.5, 0);
  const stem = instanced([[0, 0.5, 0]], cube, materials.bodyShade);
  const ball = new Mesh(new SphereGeometry(0.62, 24, 16), materials.glow);
  ball.position.y = 1.7;
  ball.castShadow = true;
  antenna.add(stem, ball);
  mascot.add(antenna);

  mascot.position.y = 0.5;
  stage.add(mascot);

  const applyColors = (next: MascotSceneColors) => {
    materials.body.color.set(next.body);
    materials.bodyShade.color.set(next.bodyShade);
    materials.eye.color.set(next.eye);
    materials.pupil.color.set(next.pupil);
    materials.glow.color.set(next.glow);
    materials.glow.emissive.set(next.glow);
    materials.mossTop.color.set(next.mossTop);
    materials.mossMid.color.set(next.mossMid);
    materials.mossSide.color.set(next.mossSide);
    hemisphere.groundColor = new Color(next.mossSide);
    rim.color.set(next.glow);
  };
  applyColors(colors);

  const pointer = { x: 0, y: 0 };
  let celebrateAt = -Infinity;
  let frame = 0;
  let active = false;
  let startedAt = performance.now();
  let elapsed = 0;

  const pose = (time: number) => {
    const motion = reducedMotion ? 0 : 1;
    const sinceCelebrate = time - celebrateAt;
    const celebrating = sinceCelebrate < MASCOT_SCENE_CELEBRATE_S;
    const celebrateProgress = celebrating ? sinceCelebrate / MASCOT_SCENE_CELEBRATE_S : 1;

    stage.rotation.y = MathUtils.lerp(stage.rotation.y, pointer.x * 0.22, 0.05);
    stage.rotation.x = MathUtils.lerp(stage.rotation.x, pointer.y * 0.06, 0.06);
    mascot.rotation.y = MathUtils.lerp(mascot.rotation.y, pointer.x * 0.3, 0.07);
    body.rotation.x = MathUtils.lerp(body.rotation.x, -pointer.y * 0.12, 0.08);

    const hop = celebrating && motion ? Math.sin(celebrateProgress * Math.PI) * 3.2 : 0;
    mascot.position.y = 0.5 + Math.sin(time * 1.7) * 0.22 * motion + hop;
    mascot.rotation.z =
      celebrating && motion ? Math.sin(celebrateProgress * Math.PI * 2) * 0.12 : 0;

    const step = Math.sin(time * 3.4) * 0.12 * motion;
    leftLeg.rotation.x = step;
    rightLeg.rotation.x = -step;
    antenna.rotation.z = Math.sin(time * 2.3) * 0.14 * motion;

    const waveTime = time % MASCOT_SCENE_WAVE_EVERY_S;
    const waving = motion && waveTime < MASCOT_SCENE_WAVE_S;
    const wave = waving ? Math.sin((waveTime / MASCOT_SCENE_WAVE_S) * Math.PI) : 0;
    const cheer = celebrating ? Math.sin(celebrateProgress * Math.PI) : 0;
    rightArm.rotation.z = Math.max(wave * (1.1 + Math.sin(time * 14) * 0.25), cheer * 1.4);
    leftArm.rotation.z = -cheer * 1.4 - Math.sin(time * 1.7) * 0.06 * motion;

    const blinkTime = time % MASCOT_SCENE_BLINK_EVERY_S;
    const blink = motion && blinkTime < MASCOT_SCENE_BLINK_S ? 0.15 : 1;
    eyes.scale.y = MathUtils.lerp(eyes.scale.y, blink, 0.6);
    eyes.position.y = (1 - eyes.scale.y) * 5.5;
    for (const pupil of pupils) {
      pupil.position.x = MathUtils.lerp(
        pupil.position.x,
        Math.sign(pupil.position.x) * 2.5 + pointer.x * 0.3,
        0.1,
      );
    }

    renderer.render(scene, camera);
  };

  const loop = () => {
    elapsed = (performance.now() - startedAt) / 1000;
    pose(elapsed);
    frame = active && view ? view.requestAnimationFrame(loop) : 0;
  };

  return {
    resize(width, height) {
      if (!width || !height) {
        return;
      }
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = camera.aspect < 0.9 ? 64 : 52;
      camera.updateProjectionMatrix();
      pose(elapsed);
    },
    setPointer(x, y) {
      pointer.x = MathUtils.clamp(x, -1, 1);
      pointer.y = MathUtils.clamp(y, -1, 1);
      if (!active) {
        pose(elapsed);
      }
    },
    setActive(next) {
      if (next === active) {
        return;
      }
      active = next;
      if (active) {
        startedAt = performance.now() - elapsed * 1000;
        frame = view?.requestAnimationFrame(loop) ?? 0;
      } else if (frame) {
        view?.cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    setColors(next) {
      applyColors(next);
      pose(elapsed);
    },
    celebrate() {
      celebrateAt = elapsed;
    },
    dispose() {
      active = false;
      if (frame) {
        view?.cancelAnimationFrame(frame);
      }
      scene.traverse((object) => {
        if (object instanceof Mesh || object instanceof InstancedMesh) {
          object.geometry.dispose();
        }
      });
      Object.values(materials).forEach((material) => material.dispose());
      renderer.dispose();
    },
  };
}
