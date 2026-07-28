import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createLysosomesAndRibosomes(interactiveObjects, labelsArray) {
    const group = new THREE.Group();

    // 1. Lysosome (Suicide Bag)
    const lysoGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const lysoMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.3 });
    const lysosome = new THREE.Mesh(lysoGeo, lysoMat);
    lysosome.position.set(-1.0, 2.2, 0.8);
    lysosome.userData = {
        name: "Lysosome",
        tag: "Waste Disposal / 'Suicide Bags'",
        desc: "Contains powerful digestive enzymes that break down foreign material, worn-out cell organelles, or destroy damaged cells."
    };

    group.add(lysosome);
    interactiveObjects.push(lysosome);

    const lysoLabel = createTextLabel('Lysosome', labelsArray);
    lysoLabel.position.set(0, 0.7, 0);
    lysosome.add(lysoLabel);

    const lysoPointer = createPointerLine(
        new THREE.Vector3(0, 0.6, 0),
        new THREE.Vector3(0, 0.2, 0)
    );
    lysosome.add(lysoPointer);

    // 2. Ribosomes (Protein Factories)
    const riboGroup = new THREE.Group();
    riboGroup.position.set(1.2, -0.2, 1.2); // Positioned in clear cytosol space

    const riboGeo = new THREE.SphereGeometry(0.08, 12, 12);
    // Bright coral/pink color so they stand out against the dark cytoplasm
    const riboMat = new THREE.MeshStandardMaterial({ 
        color: 0xf43f5e, 
        roughness: 0.2,
        emissive: 0x881337,
        emissiveIntensity: 0.3
    });

    // Create a dense cluster of ribosomes for clear visibility
    for (let i = 0; i < 35; i++) {
        const ribo = new THREE.Mesh(riboGeo, riboMat);
        ribo.position.set(
            (Math.random() - 0.5) * 1.2,
            (Math.random() - 0.5) * 1.2,
            (Math.random() - 0.5) * 0.8
        );
        ribo.userData = {
            name: "Ribosomes",
            tag: "Protein Factories",
            desc: "Tiny granular structures where cellular proteins are synthesized according to genetic instructions from RNA."
        };
        riboGroup.add(ribo);
        interactiveObjects.push(ribo);
    }

    group.add(riboGroup);

    // Ribosomes Label & Pointer Line
    const riboLabel = createTextLabel('Ribosomes', labelsArray);
    riboLabel.position.set(0, 0.9, 0);
    riboGroup.add(riboLabel);

    const riboPointer = createPointerLine(
        new THREE.Vector3(0, 0.8, 0),
        new THREE.Vector3(0, 0.3, 0)
    );
    riboGroup.add(riboPointer);

    return group;
}