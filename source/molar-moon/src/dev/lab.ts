/** Model viewer used while sculpting (dev server only: /lab.html). */
import { ACESFilmicToneMapping, AmbientLight, Color, DirectionalLight, PCFSoftShadowMap, PerspectiveCamera, PMREMGenerator, Scene, Vector3, WebGLRenderer } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { rng } from '../core/math';
import { Patient } from '../models/patient';
import { PATIENTS } from '../game/patients';

const r = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight);
r.toneMapping = ACESFilmicToneMapping;
r.shadowMap.enabled = true; r.shadowMap.type = PCFSoftShadowMap;
document.body.append(r.domElement);
const scene = new Scene();
scene.background = new Color('#24343a');
scene.environment = new PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;
const key = new DirectionalLight('#ffe9cf', 2.4);
key.position.set(14, 22, 40); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 100 });
key.shadow.bias = -0.0006; key.shadow.normalBias = 0.05;
scene.add(key, new AmbientLight('#8fb0c0', 0.4));
const cam = new PerspectiveCamera(30, innerWidth / innerHeight, 0.5, 1000);
let current: Patient | null = null;
const api = {
  show(i: number) {
    current?.dispose();
    const t0 = performance.now();
    current = new Patient(PATIENTS[i].look);
    scene.add(current.group);
    const rand = rng(3);
    current.tooth(26).seedCavity('occlusal', 0.3, 0.3, rand);
    current.tooth(36).seedCavity('occlusal', 0.3, 0.3, rand);
    for (const f of [31, 32, 41, 42, 33]) { current.tooth(f).seedTartar(0.8, rand); current.tooth(f).seedPlaque(0.8, rand); }
    for (const f of [11, 12, 13]) current.tooth(f).seedPlaque(0.9, rand);
    current.gums.lower.inflame(33, 1);
    return performance.now() - t0;
  },
  pose(p: { open?: number; cut?: number; mood?: Patient['mood']; pain?: number; xray?: number; fade?: [number, number] }) {
    if (!current) return;
    if (p.open !== undefined) current.openTarget = p.open;
    if (p.cut !== undefined) current.cut = p.cut;
    if (p.mood) current.mood = p.mood;
    if (p.xray !== undefined) current.xray = p.xray;
    if (p.fade) { current.fade.upper = p.fade[0]; current.fade.lower = p.fade[1]; }
    for (let i = 0; i < 60; i++) { if (p.pain) current.pain = p.pain; current.update(0.05, i * 0.05); }
  },
  view(yaw: number, pitch: number, dist: number, target: [number, number, number] = [0, 0, 0]) {
    const t = new Vector3(...target);
    cam.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(dist).add(t);
    cam.lookAt(t);
    r.render(scene, cam);
    return r.info.render.triangles;
  },
  get patient() { return current; },
};
(window as unknown as { lab: typeof api }).lab = api;
api.show(0); api.pose({}); api.view(0.4, 0.1, 60);
