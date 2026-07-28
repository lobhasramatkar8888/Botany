import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Module Imports
import { createCellWall } from './modules/cellWall.js';
import { createNucleus } from './modules/nucleus.js';
import { createMitochondria } from './modules/mitochondria.js';
import { createChloroplasts } from './modules/chloroplast.js';
import { createGolgi } from './modules/golgi.js';
import { createEndoplasmicReticulum } from './modules/er.js';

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
scene.add(mainLight);

// 3. Assemble the Cell Assembly from Modules
const cellGroup = new THREE.Group();
const interactiveObjects = [];

cellGroup.add(createCellWall());
cellGroup.add(createNucleus(interactiveObjects));
cellGroup.add(createMitochondria(interactiveObjects));
cellGroup.add(createChloroplasts(interactiveObjects));
cellGroup.add(createGolgi(interactiveObjects));
cellGroup.add(createEndoplasmicReticulum(interactiveObjects));

scene.add(cellGroup);

// 4. Raycasting & UI Interactions
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let selectedObject = null;

const card = document.getElementById('organelle-card');
const title = document.getElementById('organelle-title');
const tag = document.getElementById('organelle-tag');
const desc = document.getElementById('organelle-desc');
const closeBtn = document.getElementById('close-btn');

window.addEventListener('click', (event) => {
    if (event.target.closest('#organelle-card') || event.target.closest('#info-overlay')) return;

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(interactiveObjects, false);

    if (intersects.length > 0) {
        const target = intersects[0].object;

        if (selectedObject && selectedObject.material.emissive) {
            selectedObject.material.emissive.setHex(0x000000);
        }

        selectedObject = target;

        if (selectedObject.material.emissive) {
            selectedObject.material.emissive.setHex(0x334155);
        }

        title.innerText = target.userData.name;
        tag.innerText = target.userData.tag;
        desc.innerText = target.userData.desc;
        card.classList.remove('hidden');
    } else if (selectedObject) {
        resetSelection();
    }
});

function resetSelection() {
    if (selectedObject && selectedObject.material.emissive) {
        selectedObject.material.emissive.setHex(0x000000);
    }
    selectedObject = null;
    card.classList.add('hidden');
}

closeBtn.addEventListener('click', resetSelection);

// 5. Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    if (!selectedObject) {
        cellGroup.rotation.y = elapsedTime * 0.15;
    }

    controls.update();
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();  