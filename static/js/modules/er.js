import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createEndoplasmicReticulum(interactiveObjects, labelsArray) {
    const group = new THREE.Group();

    // 1. Rough ER (Ribbon with ribosomes)
    const erGeo = new THREE.TorusGeometry(1.3, 0.08, 8, 32, Math.PI * 1.2);
    const roughMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 });

    const roughER = new THREE.Mesh(erGeo, roughMat);
    roughER.position.set(-1.5, 1.2, 0.5);
    roughER.rotation.x = Math.PI / 3;
    roughER.userData = {
        name: "Rough Endoplasmic Reticulum",
        tag: "Protein Synthesis & Transport",
        desc: "Studded with ribosomes on its outer surface. Serves as the primary site for manufacturing and folding proteins."
    };

    group.add(roughER);
    interactiveObjects.push(roughER);

    // Rough ER Label & Pointer (Shifted higher & slightly right)
    const rerLabel = createTextLabel('Rough ER');
    rerLabel.position.set(0.2, 1.2, 0);
    roughER.add(rerLabel);
    labelsArray.push(rerLabel.element);

    const rerPointer = createPointerLine(
        new THREE.Vector3(0.2, 1.1, 0),
        new THREE.Vector3(0.0, 0.2, 0)
    );
    roughER.add(rerPointer);

    // 2. Smooth ER (Ribbon extension without ribosomes)
    const smoothMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
    const smoothER = new THREE.Mesh(erGeo, smoothMat);
    smoothER.position.set(-2.2, 1.5, -0.2);
    smoothER.rotation.x = Math.PI / 2.5;
    smoothER.userData = {
        name: "Smooth Endoplasmic Reticulum",
        tag: "Lipid & Fat Synthesis",
        desc: "Lacks ribosomes. Helps in the manufacture of fat molecules, lipids, and detoxification of drugs in liver cells."
    };

    group.add(smoothER);
    interactiveObjects.push(smoothER);

    // Smooth ER Label & Pointer (Shifted further left and higher to prevent overlap)
    const serLabel = createTextLabel('Smooth ER');
    serLabel.position.set(-0.8, 1.4, 0);
    smoothER.add(serLabel);
    labelsArray.push(serLabel.element);

    const serPointer = createPointerLine(
        new THREE.Vector3(-0.8, 1.3, 0),
        new THREE.Vector3(0.0, 0.2, 0)
    );
    smoothER.add(serPointer);

    return group;
}