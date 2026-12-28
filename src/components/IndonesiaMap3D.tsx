import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import pandoImg from '../assets/pando.png';

export interface Island3DData {
  id: string;
  name: string;
  badgeBg: string;
  direction: string;
  culture: string;
  funFact: string;
}

interface IndonesiaMap3DProps {
  islands: Island3DData[];
  selectedIsland: Island3DData | null;
  onSelectIsland: (island: Island3DData) => void;
}

type Pt = [number, number];

function createSmoothShape(points: Pt[]): THREE.Shape {
  const shape = new THREE.Shape();
  if (points.length < 3) return shape;
  const n = points.length;
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

  const start = mid(points[n - 1], points[0]);
  shape.moveTo(start[0], start[1]);
  for (let i = 0; i < n; i++) {
    const curr = points[i];
    const next = points[(i + 1) % n];
    const m = mid(curr, next);
    shape.quadraticCurveTo(curr[0], curr[1], m[0], m[1]);
  }
  shape.closePath();
  return shape;
}

function createIsometricIsland(
  points: Pt[],
  topColor: number,
  sideColor: number,
  depth = 0.28
): THREE.Mesh {
  const shape = createSmoothShape(points);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geom.rotateX(-Math.PI / 2);

  const topMat = new THREE.MeshStandardMaterial({
    color: topColor,
    roughness: 0.65,
    metalness: 0.02,
  });
  const sideMat = new THREE.MeshStandardMaterial({
    color: sideColor,
    roughness: 0.78,
    metalness: 0.02,
  });

  // ExtrudeGeometry assigns material index 0 to front/back caps and 1 to extruded sides
  const mesh = new THREE.Mesh(geom, [topMat, sideMat]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function addCuteTree(
  group: THREE.Group,
  x: number,
  y: number,
  z: number,
  canopyColor = 0x57b847
) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.035, 0.14, 8),
    new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.85 })
  );
  trunk.position.set(x, y + 0.07, z);
  trunk.castShadow = true;

  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(0.095, 10, 10),
    new THREE.MeshStandardMaterial({ color: canopyColor, roughness: 0.7 })
  );
  crown.position.set(x, y + 0.18, z);
  crown.castShadow = true;

  group.add(trunk, crown);
}

export function IndonesiaMap3D({
  islands,
  selectedIsland,
  onSelectIsland,
}: IndonesiaMap3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef<string | null>(selectedIsland?.id ?? null);
  const onSelectRef = useRef(onSelectIsland);
  const [pandoPos, setPandoPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    selectedIdRef.current = selectedIsland?.id ?? null;
  }, [selectedIsland]);

  useEffect(() => {
    onSelectRef.current = onSelectIsland;
  }, [onSelectIsland]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F8FCFF');

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0.2, 8.6, 9.8);
    camera.lookAt(0, 0.1, 0.15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    // Bright clean studio lighting
    const ambient = new THREE.HemisphereLight('#FFFFFF', '#D9ECFA', 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFBF2', 1.55);
    keyLight.position.set(5, 12, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 26;
    const d = 9.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0008;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#E8F5FF', 0.55);
    fillLight.position.set(-7, 6, -4);
    scene.add(fillLight);

    const diorama = new THREE.Group();
    scene.add(diorama);

    // Clean shadow-catching base plane (matches bright white-blue background)
    const floorGeom = new THREE.PlaneGeometry(24, 16);
    floorGeom.rotateX(-Math.PI / 2);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    diorama.add(floor);

    interface IslandRig {
      id: string;
      group: THREE.Group;
      anchor: THREE.Vector3;
      currentY: number;
    }

    const islandRigs: IslandRig[] = [];
    const pickableMeshes: THREE.Object3D[] = [];

    const registerIsland = (
      id: string,
      group: THREE.Group,
      anchor: THREE.Vector3
    ) => {
      group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          obj.userData.islandId = id;
          pickableMeshes.push(obj);
        }
      });
      diorama.add(group);
      islandRigs.push({ id, group, anchor, currentY: 0 });
    };

    // 1. SUMATERA (Teal / Turquoise)
    const sumatraGroup = new THREE.Group();
    sumatraGroup.add(
      createIsometricIsland(
        [
          [-6.35, 1.85],
          [-6.0, 1.95],
          [-5.6, 1.65],
          [-5.15, 1.25],
          [-4.7, 0.78],
          [-4.35, 0.45],
          [-4.1, 0.05],
          [-3.7, -0.32],
          [-3.52, -0.78],
          [-3.75, -1.05],
          [-4.08, -0.95],
          [-4.4, -0.55],
          [-4.85, -0.05],
          [-5.25, 0.48],
          [-5.75, 1.05],
          [-6.25, 1.55],
        ],
        0x0f93aa,
        0x086778,
        0.28
      ),
      createIsometricIsland(
        [
          [-3.68, -0.05],
          [-3.4, -0.08],
          [-3.36, -0.32],
          [-3.65, -0.3],
        ],
        0xd6ae2d,
        0xa18016,
        0.22
      )
    );
    addCuteTree(sumatraGroup, -5.55, 0.3, -1.25, 0x73c95b);
    addCuteTree(sumatraGroup, -4.75, 0.3, -0.2, 0x5ab847);
    addCuteTree(sumatraGroup, -4.05, 0.3, 0.55, 0x73c95b);
    registerIsland('sumatra', sumatraGroup, new THREE.Vector3(-4.85, 0.75, -0.3));

    // 2. JAWA (Fresh Leaf Green)
    const jawaGroup = new THREE.Group();
    jawaGroup.add(
      createIsometricIsland(
        [
          [-3.58, -1.18],
          [-3.18, -1.1],
          [-2.78, -1.16],
          [-2.25, -1.18],
          [-1.85, -1.12],
          [-1.35, -1.24],
          [-0.85, -1.32],
          [-0.78, -1.52],
          [-1.35, -1.5],
          [-2.1, -1.46],
          [-2.95, -1.44],
          [-3.52, -1.38],
        ],
        0x7ac142,
        0x528b25,
        0.26
      ),
      createIsometricIsland(
        [
          [-1.32, -1.1],
          [-0.86, -1.12],
          [-0.86, -1.24],
          [-1.32, -1.22],
        ],
        0x7ac142,
        0x528b25,
        0.22
      )
    );
    addCuteTree(jawaGroup, -2.8, 0.28, 1.28, 0x4ca338);
    addCuteTree(jawaGroup, -1.65, 0.28, 1.34, 0x5fb848);
    registerIsland('jawa', jawaGroup, new THREE.Vector3(-2.15, 0.7, 1.32));

    // 3. KALIMANTAN (Bright Lime-Yellow)
    const kalimantanGroup = new THREE.Group();
    kalimantanGroup.add(
      createIsometricIsland(
        [
          [-2.42, 0.42],
          [-2.25, 0.85],
          [-1.95, 1.02],
          [-1.52, 1.35],
          [-0.92, 1.65],
          [-0.42, 1.62],
          [-0.22, 1.22],
          [-0.45, 0.88],
          [-0.18, 0.58],
          [-0.45, 0.22],
          [-0.58, -0.22],
          [-0.9, -0.58],
          [-1.55, -0.62],
          [-2.15, -0.45],
          [-2.38, -0.05],
        ],
        0xd5dc35,
        0x9fa61c,
        0.28
      )
    );
    addCuteTree(kalimantanGroup, -1.55, 0.3, -0.45, 0x5ab847);
    addCuteTree(kalimantanGroup, -0.88, 0.3, -0.95, 0x73c95b);
    addCuteTree(kalimantanGroup, -1.25, 0.3, 0.2, 0x5ab847);
    registerIsland(
      'kalimantan',
      kalimantanGroup,
      new THREE.Vector3(-1.25, 0.75, -0.35)
    );

    // 4. SULAWESI (Warm Terracotta Orange)
    const sulawesiGroup = new THREE.Group();
    sulawesiGroup.add(
      createIsometricIsland(
        [
          [0.42, 0.55],
          [0.62, 0.92],
          [1.18, 1.02],
          [1.68, 1.15],
          [1.76, 0.95],
          [1.22, 0.78],
          [0.78, 0.68],
          [0.78, 0.35],
          [1.25, 0.38],
          [1.48, 0.22],
          [1.12, 0.08],
          [0.82, 0.05],
          [1.15, -0.32],
          [1.32, -0.62],
          [1.08, -0.72],
          [0.82, -0.35],
          [0.68, -0.68],
          [0.42, -0.72],
          [0.36, -0.25],
          [0.34, 0.18],
        ],
        0xe36f2a,
        0xa94b13,
        0.28
      )
    );
    addCuteTree(sulawesiGroup, 0.58, 0.3, -0.1, 0x5ab847);
    addCuteTree(sulawesiGroup, 1.18, 0.3, -0.88, 0x73c95b);
    registerIsland('sulawesi', sulawesiGroup, new THREE.Vector3(0.92, 0.72, -0.18));

    // 5. BALI & NUSA TENGGARA (Mustard Gold, Ocean Blue, Green)
    const balinusraGroup = new THREE.Group();
    balinusraGroup.add(
      createIsometricIsland(
        [
          [-0.72, -1.32],
          [-0.38, -1.3],
          [-0.38, -1.52],
          [-0.72, -1.5],
        ],
        0xdcb42c,
        0xa38114,
        0.24
      ),
      createIsometricIsland(
        [
          [-0.25, -1.34],
          [0.05, -1.34],
          [0.05, -1.55],
          [-0.25, -1.55],
        ],
        0x1c8ca8,
        0x116278,
        0.24
      ),
      createIsometricIsland(
        [
          [0.18, -1.36],
          [0.75, -1.34],
          [0.72, -1.56],
          [0.18, -1.56],
        ],
        0x1c8ca8,
        0x116278,
        0.24
      ),
      createIsometricIsland(
        [
          [0.92, -1.35],
          [1.72, -1.32],
          [1.7, -1.54],
          [0.92, -1.54],
        ],
        0x4c96c2,
        0x316b8f,
        0.24
      ),
      createIsometricIsland(
        [
          [0.75, -1.72],
          [1.22, -1.72],
          [1.18, -1.94],
          [0.75, -1.92],
        ],
        0x6cb33e,
        0x488024,
        0.22
      ),
      createIsometricIsland(
        [
          [1.62, -1.88],
          [2.32, -1.62],
          [2.42, -1.78],
          [1.72, -2.04],
        ],
        0x4c96c2,
        0x316b8f,
        0.24
      )
    );
    addCuteTree(balinusraGroup, -0.55, 0.26, 1.4, 0x5ab847);
    addCuteTree(balinusraGroup, 1.32, 0.26, 1.44, 0x73c95b);
    registerIsland(
      'balinusra',
      balinusraGroup,
      new THREE.Vector3(0.85, 0.65, 1.52)
    );

    // 6. KEPULAUAN MALUKU (Sky Teal)
    const malukuGroup = new THREE.Group();
    malukuGroup.add(
      createIsometricIsland(
        [
          [2.22, 0.88],
          [2.46, 0.98],
          [2.56, 0.72],
          [2.78, 0.78],
          [2.58, 0.52],
          [2.74, 0.34],
          [2.52, 0.28],
          [2.38, 0.48],
          [2.36, 0.16],
          [2.16, 0.18],
          [2.18, 0.56],
        ],
        0x4ba6b8,
        0x2e7989,
        0.25
      ),
      createIsometricIsland(
        [
          [1.92, -0.35],
          [2.24, -0.35],
          [2.22, -0.58],
          [1.92, -0.58],
        ],
        0xd94e7a,
        0xa32c52,
        0.22
      ),
      createIsometricIsland(
        [
          [2.38, -0.34],
          [3.08, -0.38],
          [3.08, -0.62],
          [2.38, -0.56],
        ],
        0xd5dc35,
        0x9fa61c,
        0.24
      )
    );
    addCuteTree(malukuGroup, 2.38, 0.27, -0.55, 0x5ab847);
    registerIsland('maluku', malukuGroup, new THREE.Vector3(2.48, 0.7, -0.15));

    // 7. PAPUA (Warm Ochre Gold)
    const papuaGroup = new THREE.Group();
    papuaGroup.add(
      createIsometricIsland(
        [
          [3.12, 0.32],
          [3.52, 0.58],
          [3.92, 0.46],
          [3.88, 0.15],
          [4.28, -0.02],
          [4.68, 0.18],
          [5.35, 0.05],
          [5.95, -0.25],
          [6.35, -0.62],
          [6.55, -1.05],
          [6.02, -1.12],
          [5.35, -1.25],
          [4.65, -1.18],
          [4.12, -0.78],
          [3.68, -0.55],
          [3.32, -0.18],
          [3.15, 0.08],
        ],
        0xd7ad25,
        0x9f7c11,
        0.29
      )
    );
    addCuteTree(papuaGroup, 3.65, 0.31, -0.28, 0x5ab847);
    addCuteTree(papuaGroup, 4.95, 0.31, 0.45, 0x73c95b);
    addCuteTree(papuaGroup, 5.75, 0.31, 0.75, 0x5ab847);
    registerIsland('papua', papuaGroup, new THREE.Vector3(4.55, 0.78, 0.25));

    // Raycaster & Drag Tilt State
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let hoveredId: string | null = null;
    let isDragging = false;
    let dragMoved = false;
    let startX = 0;
    let startY = 0;
    let targetRotY = 0;
    let targetRotX = 0.04;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      startX = e.clientX;
      startY = e.clientY;
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
        targetRotY = THREE.MathUtils.clamp(
          targetRotY + dx * 0.0035,
          -0.28,
          0.28
        );
        targetRotX = THREE.MathUtils.clamp(
          targetRotX + dy * 0.0025,
          -0.12,
          0.26
        );
        startX = e.clientX;
        startY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragMoved) {
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(pickableMeshes, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.islandId as string;
          const found = islands.find((isl) => isl.id === hitId);
          if (found) onSelectRef.current(found);
        }
      }
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      diorama.rotation.y += (targetRotY - diorama.rotation.y) * 0.1;
      diorama.rotation.x += (targetRotX - diorama.rotation.x) * 0.1;

      if (!isDragging) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(pickableMeshes, false);
        hoveredId =
          hits.length > 0 ? (hits[0].object.userData.islandId as string) : null;
        domEl.style.cursor = hoveredId ? 'pointer' : 'grab';
      } else {
        domEl.style.cursor = 'grabbing';
      }

      let activeRig: IslandRig | undefined;
      for (const rig of islandRigs) {
        const isSel = rig.id === selectedIdRef.current;
        const isHov = rig.id === hoveredId;
        const targetY = isSel ? 0.48 : isHov ? 0.24 : 0;
        rig.currentY += (targetY - rig.currentY) * 0.16;
        rig.group.position.y = rig.currentY;
        const targetScale = isSel ? 1.04 : isHov ? 1.02 : 1;
        rig.group.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.16
        );
        if (isSel) activeRig = rig;
      }

      renderer.render(scene, camera);

      if (activeRig) {
        tempVec.copy(activeRig.anchor);
        tempVec.y += activeRig.currentY;
        diorama.localToWorld(tempVec);
        tempVec.project(camera);
        const px = ((tempVec.x + 1) / 2) * 100;
        const py = ((-tempVec.y + 1) / 2) * 100;
        setPandoPos({
          x: Math.max(12, Math.min(88, px)),
          y: Math.max(24, Math.min(82, py)),
        });
      } else {
        setPandoPos(null);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, [islands]);

  return (
    <div className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-[26px] border-4 border-[#E5EEF5] bg-[#F8FCFF] shadow-inner select-none">
      <div ref={containerRef} className="h-full w-full" />

      <AnimatePresence>
        {selectedIsland && pandoPos && (
          <motion.div
            key={`pando-${selectedIsland.id}`}
            initial={{ opacity: 0, y: 26, scale: 0.45, rotate: -8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 14, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            style={{
              left: `${pandoPos.x}%`,
              top: `${pandoPos.y}%`,
            }}
            className="pointer-events-none absolute z-30 flex -translate-x-1/2 -translate-y-full flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.06, type: 'spring', stiffness: 380, damping: 20 }}
              className="relative mb-1 whitespace-nowrap rounded-2xl border-2 border-[#FFD53D] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#24201C] shadow-[0_8px_18px_rgba(0,0,0,0.2)] sm:px-4 sm:py-2 sm:text-sm"
            >
              <span>Ini </span>
              <span className="text-[#FF6B2C]">{selectedIsland.name}!</span>
              <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#FFD53D] bg-white" />
            </motion.div>

            <motion.img
              src={pandoImg}
              alt={`Pando menunjuk ${selectedIsland.name}`}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-16 w-16 object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.25)] sm:h-22 sm:w-22"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
