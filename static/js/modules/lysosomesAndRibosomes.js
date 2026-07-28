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

    const lysoLabel = createTextLabel('Lysosome');
    lysoLabel.position.set(0, 0.7, 0);
    lysosome.add(lysoLabel);
    labelsArray.push(lysoLabel.element);

    const lysoPointer = createPointerLine(
        new THREE.Vector3(0, 0.6, 0),
        new THREE.Vector3(0, 0.2, 0)
    );
    lysosome.add(lysoPointer);

    // 2. Ribosomes (Tiny scattered granules)
    const riboGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const riboMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });

    for (let i = 0; i < 30; i++) {
        const ribo = new THREE.Mesh(riboGeo, riboMat);
        ribo.position.set(
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 3
        );
        group.add(ribo);
    }

    return group;
}