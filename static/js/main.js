// import * as THREE from 'three';
// import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

// // Module Imports (NCERT Organelles & Boundaries)
// import { createCellWall } from './modules/cellWall.js';
// import { createPlasmaMembrane } from './modules/plasmaMembrane.js';
// import { createCytoplasm } from './modules/cytoplasm.js';
// import { createNucleus } from './modules/nucleus.js';
// import { createMitochondria } from './modules/mitochondria.js';
// import { createChloroplasts } from './modules/chloroplast.js';
// import { createGolgi } from './modules/golgi.js';
// import { createEndoplasmicReticulum } from './modules/er.js';
// import { createVacuole } from './modules/vacuole.js';
// import { createLysosomesAndRibosomes } from './modules/lysosomesAndRibosomes.js';
// import { createAdditionalStructures } from './modules/additionalStructures.js';

// // State Flags & Tracking Arrays
// let isRotating = true;
// let showLabels = true;

// const labelsArray = [];
// const interactiveObjects = [];

// // 1. Target Canvas Container
// const container = document.getElementById('canvas-container');

// // Fallback dimensions if container layout hasn't settled
// const width = container.clientWidth || (window.innerWidth - 360);
// const height = container.clientHeight || window.innerHeight;

// // 2. WebGL Renderer & Scene Setup
// const scene = new THREE.Scene();
// scene.fog = new THREE.FogExp2(0x0b0f19, 0.025);

// const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
// camera.position.set(0, 6, 14);

// const renderer = new THREE.WebGLRenderer({ antialias: true });
// renderer.setSize(width, height);
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// renderer.shadowMap.enabled = true;
// container.appendChild(renderer.domElement);

// // 3. CSS 2D Renderer Overlay (Unboxed 3D text labels)
// const labelRenderer = new CSS2DRenderer();
// labelRenderer.setSize(width, height);
// labelRenderer.domElement.style.position = 'absolute';
// labelRenderer.domElement.style.top = '0px';
// labelRenderer.domElement.style.left = '0px';
// labelRenderer.domElement.style.pointerEvents = 'none';
// container.appendChild(labelRenderer.domElement);

// // 4. Orbit Controls
// const controls = new OrbitControls(camera, renderer.domElement);
// controls.enableDamping = true;
// controls.dampingFactor = 0.05;
// controls.maxDistance = 25;
// controls.minDistance = 5;

// // 5. Lighting Setup
// const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
// scene.add(ambientLight);

// const mainLight = new THREE.DirectionalLight(0xffffff, 1.4);
// mainLight.position.set(10, 15, 10);
// mainLight.castShadow = true;
// scene.add(mainLight);

// const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.5);
// fillLight.position.set(-10, -10, -10);
// scene.add(fillLight);

// // 6. Safe Assembly Builder (Prevents script crash if a module fails)
// const cellGroup = new THREE.Group();

// const modules = [
//     { name: "CellWall", fn: createCellWall },
//     { name: "PlasmaMembrane", fn: createPlasmaMembrane },
//     { name: "Cytoplasm", fn: createCytoplasm },
//     { name: "Nucleus", fn: createNucleus },
//     { name: "Mitochondria", fn: createMitochondria },
//     { name: "Chloroplasts", fn: createChloroplasts },
//     { name: "Golgi", fn: createGolgi },
//     { name: "ER", fn: createEndoplasmicReticulum },
//     { name: "Vacuole", fn: createVacuole },
//     { name: "LysosomesAndRibosomes", fn: createLysosomesAndRibosomes },
//     { name: "AdditionalStructures", fn: createAdditionalStructures }
// ];

// modules.forEach(mod => {
//     try {
//         if (typeof mod.fn === 'function') {
//             const object3D = mod.fn(interactiveObjects, labelsArray);
//             if (object3D && object3D.isObject3D) {
//                 cellGroup.add(object3D);
//             } else {
//                 console.warn(`[Cell Warning] Module "${mod.name}" did not return a valid THREE.Object3D.`);
//             }
//         }
//     } catch (err) {
//         console.error(`[Cell Error] Failed to load organelle module "${mod.name}":`, err);
//     }
// });

// scene.add(cellGroup);

// // 7. Control Box UI Toggle Handlers
// const btnRotate = document.getElementById('btn-toggle-rotation');
// const txtRotate = document.getElementById('label-rotation');

// const btnLabels = document.getElementById('btn-toggle-labels');
// const txtLabels = document.getElementById('label-visibility');

// if (btnRotate) {
//     btnRotate.addEventListener('click', () => {
//         isRotating = !isRotating;
//         if (txtRotate) txtRotate.innerText = isRotating ? "Pause Rotation" : "Resume Rotation";
//         const icon = btnRotate.querySelector('.icon');
//         if (icon) icon.innerText = isRotating ? "⏸" : "▶";
//     });
// }

// if (btnLabels) {
//     btnLabels.addEventListener('click', () => {
//         showLabels = !showLabels;
//         if (txtLabels) txtLabels.innerText = showLabels ? "Hide Labels" : "Show Labels";

//         labelsArray.forEach(labelEl => {
//             if (showLabels) {
//                 labelEl.classList.remove('hidden');
//             } else {
//                 labelEl.classList.add('hidden');
//             }
//         });

//         cellGroup.traverse((child) => {
//             if (child.userData && child.userData.isPointerLine) {
//                 child.visible = showLabels;
//             }
//         });
//     });
// }

// // 8. Raycasting & Organelle Click Inspector
// const raycaster = new THREE.Raycaster();
// const mouse = new THREE.Vector2();
// let selectedObject = null;

// const card = document.getElementById('organelle-card');
// const title = document.getElementById('organelle-title');
// const tag = document.getElementById('organelle-tag');
// const desc = document.getElementById('organelle-desc');
// const closeBtn = document.getElementById('close-btn');

// renderer.domElement.addEventListener('click', (event) => {
//     const rect = renderer.domElement.getBoundingClientRect();
//     mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
//     mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

//     raycaster.setFromCamera(mouse, camera);
//     // Set recursive flag to true so nested mesh children inside groups are hit
//     const intersects = raycaster.intersectObjects(interactiveObjects, true);

//     if (intersects.length > 0) {
//         // Outer boundary tags to bypass if the click passes through into internal organelles
//         const outerBoundaries = ["Middle Lamella", "Middle lamella", "Cell Wall", "Plasma Membrane"];

//         // Prioritize finding the first intersected object that is NOT an outer boundary
//         const innerHit = intersects.find(hit => {
//             const objName = hit.object.userData?.name;
//             return objName && !outerBoundaries.includes(objName);
//         });

//         // Use the inner organelle if hit, otherwise fallback to the outer wall boundary
//         const target = innerHit ? innerHit.object : intersects[0].object;

//         // Reset highlight on previously selected object
//         if (selectedObject && selectedObject.material && selectedObject.material.emissive) {
//             selectedObject.material.emissive.setHex(0x000000);
//         }

//         selectedObject = target;

//         // Apply emissive highlight to the selected object
//         if (selectedObject.material && selectedObject.material.emissive) {
//             selectedObject.material.emissive.setHex(0x334155);
//         }

//         if (title) title.innerText = target.userData.name || "Cell Part";
//         if (tag) tag.innerText = target.userData.tag || "NCERT Organelle";
//         if (desc) desc.innerText = target.userData.desc || "Click to inspect functionality.";
//         if (card) card.classList.remove('hidden');
//     } else if (selectedObject) {
//         resetSelection();
//     }
// });

// function resetSelection() {
//     if (selectedObject && selectedObject.material && selectedObject.material.emissive) {
//         selectedObject.material.emissive.setHex(0x000000);
//     }
//     selectedObject = null;
//     if (card) card.classList.add('hidden');
// }

// if (closeBtn) closeBtn.addEventListener('click', resetSelection);

// // 9. Main Animation Loop
// const clock = new THREE.Clock();

// function animate() {
//     requestAnimationFrame(animate);

//     const elapsedTime = clock.getElapsedTime();

//     if (isRotating && !selectedObject) {
//         cellGroup.rotation.y = elapsedTime * 0.12;
//     }

//     controls.update();
//     renderer.render(scene, camera);
//     labelRenderer.render(scene, camera);
// }

// // 10. Window Resizing Handler
// function handleResize() {
//     const w = container.clientWidth || (window.innerWidth - 360);
//     const h = container.clientHeight || window.innerHeight;

//     camera.aspect = w / h;
//     camera.updateProjectionMatrix();

//     renderer.setSize(w, h);
//     labelRenderer.setSize(w, h);
// }

// window.addEventListener('resize', handleResize);

// // Force initial resize trigger once DOM layout completes
// setTimeout(handleResize, 50);

// animate();

// import * as THREE from 'three';
// import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

// // Module Imports (NCERT Organelles & Boundaries)
// import { createCellWall } from './modules/cellWall.js';
// import { createPlasmaMembrane } from './modules/plasmaMembrane.js';
// import { createCytoplasm } from './modules/cytoplasm.js';
// import { createNucleus } from './modules/nucleus.js';
// import { createMitochondria } from './modules/mitochondria.js';
// import { createChloroplasts } from './modules/chloroplast.js';
// import { createGolgi } from './modules/golgi.js';
// import { createEndoplasmicReticulum } from './modules/er.js';
// import { createVacuole } from './modules/vacuole.js';
// import { createLysosomesAndRibosomes } from './modules/lysosomesAndRibosomes.js';
// import { createAdditionalStructures } from './modules/additionalStructures.js';

// // State Flags & Tracking Arrays
// let isRotating = true;
// let showLabels = true;

// const labelsArray = [];
// const interactiveObjects = [];

// // 1. Target Canvas Container
// const container = document.getElementById('canvas-container');

// // Fallback dimensions if container layout hasn't settled
// const width = container.clientWidth || (window.innerWidth - 360);
// const height = container.clientHeight || window.innerHeight;

// // 2. WebGL Renderer & Scene Setup
// const scene = new THREE.Scene();
// scene.fog = new THREE.FogExp2(0x0b0f19, 0.025);

// const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
// camera.position.set(0, 6, 14);

// const renderer = new THREE.WebGLRenderer({ antialias: true });
// renderer.setSize(width, height);
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// renderer.shadowMap.enabled = true;
// container.appendChild(renderer.domElement);

// // 3. CSS 2D Renderer Overlay (Unboxed 3D text labels)
// const labelRenderer = new CSS2DRenderer();
// labelRenderer.setSize(width, height);
// labelRenderer.domElement.style.position = 'absolute';
// labelRenderer.domElement.style.top = '0px';
// labelRenderer.domElement.style.left = '0px';
// labelRenderer.domElement.style.pointerEvents = 'none';
// container.appendChild(labelRenderer.domElement);

// // 4. Orbit Controls
// const controls = new OrbitControls(camera, renderer.domElement);
// controls.enableDamping = true;
// controls.dampingFactor = 0.05;
// controls.maxDistance = 25;
// controls.minDistance = 5;

// // 5. Lighting Setup
// const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
// scene.add(ambientLight);

// const mainLight = new THREE.DirectionalLight(0xffffff, 1.4);
// mainLight.position.set(10, 15, 10);
// mainLight.castShadow = true;
// scene.add(mainLight);

// const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.5);
// fillLight.position.set(-10, -10, -10);
// scene.add(fillLight);

// // 6. Safe Assembly Builder (Prevents script crash if a module fails)
// const cellGroup = new THREE.Group();

// const modules = [
//     { name: "CellWall", fn: createCellWall },
//     { name: "PlasmaMembrane", fn: createPlasmaMembrane },
//     { name: "Cytoplasm", fn: createCytoplasm },
//     { name: "Nucleus", fn: createNucleus },
//     { name: "Mitochondria", fn: createMitochondria },
//     { name: "Chloroplasts", fn: createChloroplasts },
//     { name: "Golgi", fn: createGolgi },
//     { name: "ER", fn: createEndoplasmicReticulum },
//     { name: "Vacuole", fn: createVacuole },
//     { name: "LysosomesAndRibosomes", fn: createLysosomesAndRibosomes },
//     { name: "AdditionalStructures", fn: createAdditionalStructures }
// ];

// modules.forEach(mod => {
//     try {
//         if (typeof mod.fn === 'function') {
//             const object3D = mod.fn(interactiveObjects, labelsArray);
//             if (object3D && object3D.isObject3D) {
//                 cellGroup.add(object3D);
//             } else {
//                 console.warn(`[Cell Warning] Module "${mod.name}" did not return a valid THREE.Object3D.`);
//             }
//         }
//     } catch (err) {
//         console.error(`[Cell Error] Failed to load organelle module "${mod.name}":`, err);
//     }
// });

// scene.add(cellGroup);

// // 7. Control Box UI Toggle Handlers
// const btnRotate = document.getElementById('btn-toggle-rotation');
// const txtRotate = document.getElementById('label-rotation');

// const btnLabels = document.getElementById('btn-toggle-labels');
// const txtLabels = document.getElementById('label-visibility');

// if (btnRotate) {
//     btnRotate.addEventListener('click', () => {
//         isRotating = !isRotating;
//         if (txtRotate) txtRotate.innerText = isRotating ? "Pause Rotation" : "Resume Rotation";
//         const icon = btnRotate.querySelector('.icon');
//         if (icon) icon.innerText = isRotating ? "⏸" : "▶";
//     });
// }

// if (btnLabels) {
//     btnLabels.addEventListener('click', () => {
//         showLabels = !showLabels;
//         if (txtLabels) txtLabels.innerText = showLabels ? "Hide Labels" : "Show Labels";

//         labelsArray.forEach(labelEl => {
//             if (showLabels) {
//                 labelEl.classList.remove('hidden');
//             } else {
//                 labelEl.classList.add('hidden');
//             }
//         });

//         cellGroup.traverse((child) => {
//             if (child.userData && child.userData.isPointerLine) {
//                 child.visible = showLabels;
//             }
//         });
//     });
// }

// // 8. Raycasting & Organelle Click Inspector
// const raycaster = new THREE.Raycaster();
// const mouse = new THREE.Vector2();
// let selectedObject = null;

// const card = document.getElementById('organelle-card');
// const title = document.getElementById('organelle-title');
// const tag = document.getElementById('organelle-tag');
// const desc = document.getElementById('organelle-desc');
// const closeBtn = document.getElementById('close-btn');

// renderer.domElement.addEventListener('click', (event) => {
//     const rect = renderer.domElement.getBoundingClientRect();
//     mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
//     mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

//     raycaster.setFromCamera(mouse, camera);
//     // Recursive flag set to true to hit inner organelle child meshes
//     const intersects = raycaster.intersectObjects(interactiveObjects, true);

//     if (intersects.length > 0) {
//         // Outer boundaries & volume fillers to bypass when clicking specific organelles
//         const outerBoundaries = [
//             "Middle Lamella", 
//             "Middle lamella", 
//             "Cell Wall", 
//             "Plasma Membrane", 
//             "Cytoplasm"
//         ];

//         // Prioritize finding the first intersected object that is NOT a background/volume container
//         const innerHit = intersects.find(hit => {
//             const objName = hit.object.userData?.name;
//             return objName && !outerBoundaries.includes(objName);
//         });

//         // Target the inner organelle if hit; fallback to direct click target (e.g. Cytoplasm in empty space)
//         const target = innerHit ? innerHit.object : intersects[0].object;

//         // Reset highlight on previously selected object
//         if (selectedObject && selectedObject.material && selectedObject.material.emissive) {
//             selectedObject.material.emissive.setHex(0x000000);
//         }

//         selectedObject = target;

//         // Apply emissive highlight to selected object
//         if (selectedObject.material && selectedObject.material.emissive) {
//             selectedObject.material.emissive.setHex(0x334155);
//         }

//         if (title) title.innerText = target.userData.name || "Cell Part";
//         if (tag) tag.innerText = target.userData.tag || "NCERT Organelle";
//         if (desc) desc.innerText = target.userData.desc || "Click to inspect functionality.";
//         if (card) card.classList.remove('hidden');
//     } else if (selectedObject) {
//         resetSelection();
//     }
// });

// function resetSelection() {
//     if (selectedObject && selectedObject.material && selectedObject.material.emissive) {
//         selectedObject.material.emissive.setHex(0x000000);
//     }
//     selectedObject = null;
//     if (card) card.classList.add('hidden');
// }

// if (closeBtn) closeBtn.addEventListener('click', resetSelection);

// // 9. Main Animation Loop
// const clock = new THREE.Clock();

// function animate() {
//     requestAnimationFrame(animate);

//     const elapsedTime = clock.getElapsedTime();

//     if (isRotating && !selectedObject) {
//         cellGroup.rotation.y = elapsedTime * 0.12;
//     }

//     controls.update();
//     renderer.render(scene, camera);
//     labelRenderer.render(scene, camera);
// }

// // 10. Window Resizing Handler
// function handleResize() {
//     const w = container.clientWidth || (window.innerWidth - 360);
//     const h = container.clientHeight || window.innerHeight;

//     camera.aspect = w / h;
//     camera.updateProjectionMatrix();

//     renderer.setSize(w, h);
//     labelRenderer.setSize(w, h);
// }

// window.addEventListener('resize', handleResize);

// // Force initial resize trigger once DOM layout completes
// setTimeout(handleResize, 50);

// animate();

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';

// Module Imports (NCERT Organelles & Boundaries)
import { createCellWall } from './modules/cellWall.js';
import { createPlasmaMembrane } from './modules/plasmaMembrane.js';
import { createCytoplasm } from './modules/cytoplasm.js';
import { createNucleus } from './modules/nucleus.js';
import { createMitochondria } from './modules/mitochondria.js';
import { createChloroplasts } from './modules/chloroplast.js';
import { createGolgi } from './modules/golgi.js';
import { createEndoplasmicReticulum } from './modules/er.js';
import { createVacuole } from './modules/vacuole.js';
import { createLysosomesAndRibosomes } from './modules/lysosomesAndRibosomes.js';
import { createAdditionalStructures } from './modules/additionalStructures.js';

// State Flags & Tracking Arrays
let isRotating = true;
let showLabels = true;

const labelsArray = [];
const interactiveObjects = [];

// 1. Target Canvas Container
const container = document.getElementById('canvas-container');

// Fallback dimensions if container layout hasn't settled
const width = container.clientWidth || (window.innerWidth - 360);
const height = container.clientHeight || window.innerHeight;

// 2. WebGL Renderer & Scene Setup
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b0f19, 0.025);

const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
camera.position.set(0, 6, 14);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

// 3. CSS 2D Renderer Overlay (Unboxed 3D text labels)
const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(width, height);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.top = '0px';
labelRenderer.domElement.style.left = '0px';
labelRenderer.domElement.style.pointerEvents = 'none';
container.appendChild(labelRenderer.domElement);

// 4. Orbit Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxDistance = 25;
controls.minDistance = 5;

// 5. Lighting Setup
const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 1.4);
mainLight.position.set(10, 15, 10);
mainLight.castShadow = true;
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.5);
fillLight.position.set(-10, -10, -10);
scene.add(fillLight);

// 6. Safe Assembly Builder (Prevents script crash if a module fails)
const cellGroup = new THREE.Group();

const modules = [
    { name: "CellWall", fn: createCellWall },
    { name: "PlasmaMembrane", fn: createPlasmaMembrane },
    { name: "Cytoplasm", fn: createCytoplasm },
    { name: "Nucleus", fn: createNucleus },
    { name: "Mitochondria", fn: createMitochondria },
    { name: "Chloroplasts", fn: createChloroplasts },
    { name: "Golgi", fn: createGolgi },
    { name: "ER", fn: createEndoplasmicReticulum },
    { name: "Vacuole", fn: createVacuole },
    { name: "LysosomesAndRibosomes", fn: createLysosomesAndRibosomes },
    { name: "AdditionalStructures", fn: createAdditionalStructures }
];

modules.forEach(mod => {
    try {
        if (typeof mod.fn === 'function') {
            const object3D = mod.fn(interactiveObjects, labelsArray);
            if (object3D && object3D.isObject3D) {
                cellGroup.add(object3D);
            } else {
                console.warn(`[Cell Warning] Module "${mod.name}" did not return a valid THREE.Object3D.`);
            }
        }
    } catch (err) {
        console.error(`[Cell Error] Failed to load organelle module "${mod.name}":`, err);
    }
});

scene.add(cellGroup);

// 7. Control Box UI Toggle Handlers
const btnRotate = document.getElementById('btn-toggle-rotation');
const txtRotate = document.getElementById('label-rotation');

const btnLabels = document.getElementById('btn-toggle-labels');
const txtLabels = document.getElementById('label-visibility');

if (btnRotate) {
    btnRotate.addEventListener('click', () => {
        isRotating = !isRotating;
        if (txtRotate) txtRotate.innerText = isRotating ? "Pause Rotation" : "Resume Rotation";
        const icon = btnRotate.querySelector('.icon');
        if (icon) icon.innerText = isRotating ? "⏸" : "▶";
    });
}

if (btnLabels) {
    btnLabels.addEventListener('click', () => {
        showLabels = !showLabels;
        if (txtLabels) txtLabels.innerText = showLabels ? "Hide Labels" : "Show Labels";

        labelsArray.forEach(labelEl => {
            if (showLabels) {
                labelEl.classList.remove('hidden');
            } else {
                labelEl.classList.add('hidden');
            }
        });

        cellGroup.traverse((child) => {
            if (child.userData && child.userData.isPointerLine) {
                child.visible = showLabels;
            }
        });
    });
}

// 8. Raycasting & Organelle Click Inspector
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let selectedObject = null;

const card = document.getElementById('organelle-card');
const title = document.getElementById('organelle-title');
const tag = document.getElementById('organelle-tag');
const desc = document.getElementById('organelle-desc');
const closeBtn = document.getElementById('close-btn');

renderer.domElement.addEventListener('click', (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    // Recursive flag set to true to hit inner organelle child meshes
    const intersects = raycaster.intersectObjects(interactiveObjects, true);

    if (intersects.length > 0) {
        // Outer boundaries, volume fillers, & shell layers to bypass when clicking internal components
        const outerBoundaries = [
            "Middle Lamella", 
            "Middle lamella", 
            "Cell Wall", 
            "Plasma Membrane", 
            "Cytoplasm",
            "Nuclear Envelope",
            "Nucleus Envelope",
            "Nuclear Membrane"
        ];

        // Prioritize finding the first intersected object that is NOT an outer shell or background volume
        const innerHit = intersects.find(hit => {
            const objName = hit.object.userData?.name;
            return objName && !outerBoundaries.includes(objName);
        });

        // Target the inner organelle/structure if hit; fallback to direct click target (e.g. envelope when clicking its outer edge)
        const target = innerHit ? innerHit.object : intersects[0].object;

        // Reset highlight on previously selected object
        if (selectedObject && selectedObject.material && selectedObject.material.emissive) {
            selectedObject.material.emissive.setHex(0x000000);
        }

        selectedObject = target;

        // Apply emissive highlight to selected object
        if (selectedObject.material && selectedObject.material.emissive) {
            selectedObject.material.emissive.setHex(0x334155);
        }

        if (title) title.innerText = target.userData.name || "Cell Part";
        if (tag) tag.innerText = target.userData.tag || "NCERT Organelle";
        if (desc) desc.innerText = target.userData.desc || "Click to inspect functionality.";
        if (card) card.classList.remove('hidden');
    } else if (selectedObject) {
        resetSelection();
    }
});

function resetSelection() {
    if (selectedObject && selectedObject.material && selectedObject.material.emissive) {
        selectedObject.material.emissive.setHex(0x000000);
    }
    selectedObject = null;
    if (card) card.classList.add('hidden');
}

if (closeBtn) closeBtn.addEventListener('click', resetSelection);

// 9. Main Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    if (isRotating && !selectedObject) {
        cellGroup.rotation.y = elapsedTime * 0.12;
    }

    controls.update();
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
}

// 10. Window Resizing Handler
function handleResize() {
    const w = container.clientWidth || (window.innerWidth - 360);
    const h = container.clientHeight || window.innerHeight;

    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    renderer.setSize(w, h);
    labelRenderer.setSize(w, h);
}

window.addEventListener('resize', handleResize);

// Force initial resize trigger once DOM layout completes
setTimeout(handleResize, 50);

animate();