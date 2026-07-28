import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createPlasmaMembrane(interactiveObjects, labelsArray) {
    const group = new THREE.Group();

    // Semi-transparent inner membrane shell
    const memGeo = new THREE.BoxGeometry(6.2, 7.2, 5.2);
    const memMat = new THREE.MeshStandardMaterial({
        color: 0x86efac,
        transparent: true,
        opacity: 0.3,
        roughness: 0.3
    });

    const membrane = new THREE.Mesh(memGeo, memMat);
    membrane.userData = {
        name: "Plasma Membrane",
        tag: "Selectively Permeable Barrier",
        desc: "A flexible outer boundary composed of lipids and proteins. Controls the movement of substances in and out of the cell."
    };

    group.add(membrane);
    interactiveObjects.push(membrane);

    // Label positioned outside the middle-left boundary
    const memLabel = createTextLabel('Plasma Membrane');
    memLabel.position.set(-3.6, 1.2, 0);
    membrane.add(memLabel);
    labelsArray.push(memLabel.element);

    // Pointer line extending inward toward the membrane surface
    const memPointer = createPointerLine(
        new THREE.Vector3(-3.5, 1.1, 0),
        new THREE.Vector3(-3.1, 1.0, 0)
    );
    membrane.add(memPointer);

    return group;
}