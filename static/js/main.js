import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. Scene, Camera, & WebGL Renderer Setup
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b0f19, 0.03);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 12);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// 2. Lighting Infrastructure
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
mainLight.position.set(10, 15, 10);
mainLight.castShadow = true;
scene.add(mainLight);

const innerGlowLight = new THREE.PointLight(0x4ade80, 2, 10);
innerGlowLight.position.set(0, 0, 0);
scene.add(innerGlowLight);

// 3. Constructing Cell Structures
const cellGroup = new THREE.Group();

// Outer Cell Wall
const cellWallGeo = new THREE.BoxGeometry(6, 7, 5);
const cellWallMat = new THREE.MeshPhysicalMaterial({
    color: 0x15803d,
    transparent: true,
    opacity: 0.25,
    roughness: 0.1,
    transmission: 0.6,
    thickness: 1.2
});
const cellWall = new THREE.Mesh(cellWallGeo, cellWallMat);
cellGroup.add(cellWall);

// Cell Wall Wireframe Overlay
const wireframeGeo = new THREE.EdgesGeometry(cellWallGeo);
const wireframeMat = new THREE.LineBasicMaterial({ color: 0x22c55e, linewidth: 2 });
const cellFrame = new THREE.LineSegments(wireframeGeo, wireframeMat);
cellGroup.add(cellFrame);

// Central Vacuole
const vacuoleGeo = new THREE.SphereGeometry(1.6, 32, 32);
const vacuoleMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.5,
    roughness: 0.2,
    transmission: 0.8
});
const vacuole = new THREE.Mesh(vacuoleGeo, vacuoleMat);
vacuole.position.set(0.5, -0.2, -0.2);
cellGroup.add(vacuole);

// Nucleus
const nucleusGeo = new THREE.SphereGeometry(0.9, 32, 32);
const nucleusMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    roughness: 0.4,
    metalness: 0.1
});
const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
nucleus.position.set(-1.5, 1.2, 0.5);
cellGroup.add(nucleus);

// Nucleolus
const nucleolusGeo = new THREE.SphereGeometry(0.3, 16, 16);
const nucleolusMat = new THREE.MeshStandardMaterial({ color: 0x581c87 });
const nucleolus = new THREE.Mesh(nucleolusGeo, nucleolusMat);
nucleolus.position.set(-1.3, 1.3, 0.7);
cellGroup.add(nucleolus);

// Chloroplasts
const chloroplasts = [];
const chloroGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
const chloroMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.3 });

const chloroPositions = [
    [-1.8, -1.8, 1.0], [1.8, 1.8, -1.0],
    [1.5, -1.5, 1.0], [-1.5, 1.5, -1.2],
    [2.0, 0.5, 0.8], [-2.0, -0.5, -0.8]
];

chloroPositions.forEach(pos => {
    const chloro = new THREE.Mesh(chloroGeo, chloroMat);
    chloro.position.set(...pos);
    chloro.rotation.x = Math.random() * Math.PI;
    chloro.rotation.z = Math.random() * Math.PI;
    cellGroup.add(chloro);
    chloroplasts.push(chloro);
});

scene.add(cellGroup);

// 4. Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    cellGroup.rotation.y = elapsedTime * 0.15;

    const scale = 1 + Math.sin(elapsedTime * 1.5) * 0.03;
    vacuole.scale.set(scale, scale, scale);

    chloroplasts.forEach((chloro, idx) => {
        chloro.position.y += Math.sin(elapsedTime * 2 + idx) * 0.002;
    });

    controls.update();
    renderer.render(scene, camera);
}

// 5. Window Resize Handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();