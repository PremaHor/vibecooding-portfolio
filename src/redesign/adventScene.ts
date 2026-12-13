import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/** Pavilon B, Výstaviště Flora Olomouc: adventní setkání seniorů (75 stolů, 300 míst). Rozměry v metrech. */
const TABLES: [number, number][] = [[2.73, 2.13], [5.5, 2.13], [4.12, 3.52], [5.5, 4.9], [4.12, 6.28], [9.83, 5.5], [2.73, 7.66], [5.5, 7.66], [9.83, 8.26], [1.35, 9.05], [4.12, 9.05], [5.5, 10.43], [11.22, 9.65], [14.38, 9.83], [17.15, 9.83], [9.83, 11.03], [13.0, 11.22], [15.77, 11.22], [18.53, 11.22], [21.3, 11.22], [24.06, 11.22], [26.83, 11.22], [29.59, 11.22], [32.36, 11.22], [35.13, 11.22], [37.89, 11.22], [40.66, 11.22], [1.35, 11.81], [4.12, 11.81], [11.22, 12.41], [5.5, 13.2], [14.38, 12.6], [17.15, 12.6], [19.91, 12.6], [22.68, 12.6], [25.45, 12.6], [28.21, 12.6], [30.98, 12.6], [33.74, 12.6], [36.51, 12.6], [39.27, 12.6], [9.83, 13.8], [13.0, 13.98], [15.77, 13.98], [18.53, 13.98], [21.3, 13.98], [24.06, 13.98], [26.83, 13.98], [29.59, 13.98], [32.36, 13.98], [35.13, 13.98], [37.89, 13.98], [11.22, 15.18], [14.38, 15.36], [17.15, 15.36], [19.91, 15.36], [22.68, 15.36], [25.45, 15.36], [28.21, 15.36], [30.98, 15.36], [33.74, 15.36], [36.51, 15.36], [39.27, 15.36], [5.5, 15.96], [9.83, 16.56], [13.0, 16.75], [15.77, 16.75], [18.53, 16.75], [21.3, 16.75], [24.06, 16.75], [26.83, 16.75], [29.59, 16.75], [32.36, 16.75], [35.13, 16.75], [37.89, 16.75]];
const COLUMNS: [number, number][] = [[3.3, 4.25], [9.6, 4.25], [3.3, 10.85], [11.7, 10.85], [20.0, 10.85], [28.4, 10.85], [36.75, 10.85], [44.95, 10.85], [3.3, 17.5], [11.7, 17.5], [20.0, 17.5], [28.4, 17.5], [36.75, 17.5], [44.95, 17.5]];
const OUTLINE: [number, number][] = [[0, 0], [11.5, 0], [11.5, 8.3], [44.95, 8.3], [44.95, 20.1], [0, 20.1]];

export type SceneHandle = { dispose: () => void; reset: () => void };

export function mountAdventScene(host: HTMLElement, opts: { reduceMotion: boolean }): SceneHandle {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe9e4da);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 1.4), new THREE.HemisphereLight(0xffffff, 0xb8a88a, 1.2));
  const sun = new THREE.DirectionalLight(0xfff2dd, 2.2);
  sun.position.set(15, 30, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -35, right: 35, top: 30, bottom: -30, near: 1, far: 80 });
  sun.target.position.set(22, 0, 10);
  scene.add(sun, sun.target);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra });
    materials.push(m);
    return m;
  };
  const geo = <G extends THREE.BufferGeometry>(g: G) => {
    geometries.push(g);
    return g;
  };
  const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = scene) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  };

  // Podlaha a stěny
  const shape = new THREE.Shape(OUTLINE.map(([x, z]) => new THREE.Vector2(x, z)));
  const floor = new THREE.Mesh(geo(new THREE.ShapeGeometry(shape)), mat(0xd2c8b6, { side: THREE.DoubleSide }));
  floor.rotation.x = Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const wallMat = mat(0xeee9df);
  OUTLINE.forEach((a, i) => {
    const b = OUTLINE[(i + 1) % OUTLINE.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const w = add(geo(new THREE.BoxGeometry(len, 4, 0.3)), wallMat, (a[0] + b[0]) / 2, 2, (a[1] + b[1]) / 2);
    w.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  });

  const colGeo = geo(new THREE.CylinderGeometry(0.25, 0.25, 4, 16));
  const colMat = mat(0x888888);
  COLUMNS.forEach(([x, z]) => add(colGeo, colMat, x, 2, z));

  // Koberce, pódium, stromky
  const carpet = mat(0x8c2f2f);
  [[0, 18.5, 44.95, 20.1], [6.6, 0, 8.2, 18.5]].forEach((r) => {
    const m = add(geo(new THREE.BoxGeometry(r[2] - r[0], 0.02, r[3] - r[1])), carpet, (r[0] + r[2]) / 2, 0.011, (r[1] + r[3]) / 2);
    m.castShadow = false;
  });
  add(geo(new THREE.BoxGeometry(1, 0.4, 2)), mat(0x6e1c1c), 1.9, 0.2, 15.15);
  const trunk = geo(new THREE.CylinderGeometry(0.08, 0.1, 0.5, 8));
  const crown = geo(new THREE.ConeGeometry(0.55, 1.6, 12));
  const trunkMat = mat(0x5a3a1a);
  const green = mat(0x1f6b34);
  [[0.7, 14.3], [0.7, 16]].forEach(([x, z]) => {
    add(trunk, trunkMat, x, 0.25, z);
    add(crown, green, x, 1.3, z);
  });

  // Stoly se židlemi a adventní výzdobou
  const white = mat(0xffffff, { roughness: 0.95 });
  const chair = mat(0xe6d3a3);
  const red = mat(0xc0202a);
  const flame = mat(0xffd24a, { emissive: 0xffb000 });
  const gCloth = geo(new THREE.CylinderGeometry(0.58, 0.78, 0.58, 4));
  const gTop = geo(new THREE.BoxGeometry(0.84, 0.03, 0.84));
  const gWreath = geo(new THREE.TorusGeometry(0.15, 0.04, 8, 20));
  const gCandle = geo(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 8));
  const gFlame = geo(new THREE.SphereGeometry(0.03, 8, 8));
  const gSeat = geo(new THREE.BoxGeometry(0.42, 0.04, 0.42));
  const gBack = geo(new THREE.BoxGeometry(0.42, 0.45, 0.04));
  const gLeg = geo(new THREE.BoxGeometry(0.05, 0.44, 0.05));
  TABLES.forEach(([x, z]) => {
    add(gCloth, white, x, 0.46, z);
    add(gTop, white, x, 0.76, z).rotation.y = Math.PI / 4;
    add(gWreath, green, x, 0.8, z).rotation.x = Math.PI / 2;
    add(gCandle, red, x, 0.86, z);
    add(gFlame, flame, x, 0.96, z);
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([dx, dz]) => {
      const g = new THREE.Group();
      g.position.set(x + dx * 0.62, 0, z + dz * 0.62);
      g.rotation.y = Math.atan2(dx, dz);
      add(gSeat, chair, 0, 0.46, 0, g);
      add(gBack, chair, 0, 0.7, 0.2, g);
      add(gLeg, chair, 0, 0.22, 0, g);
      scene.add(g);
    });
  });

  // Ovládání: otáčení, posun, zoom
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 4;
  controls.maxDistance = 70;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.autoRotate = !opts.reduceMotion;
  controls.autoRotateSpeed = 0.6;
  const stopAuto = () => (controls.autoRotate = false);
  controls.addEventListener('start', stopAuto);

  const START_POS = new THREE.Vector3(8, 22, 38);
  const START_TARGET = new THREE.Vector3(22.5, 0, 10);
  const reset = () => {
    camera.position.copy(START_POS);
    controls.target.copy(START_TARGET);
    controls.update();
  };
  reset();

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // Kreslit jen když je scéna vidět
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(host);
  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    controls.update();
    renderer.render(scene, camera);
  };
  loop();

  return {
    reset,
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.removeEventListener('start', stopAuto);
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
