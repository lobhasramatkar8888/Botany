import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createCytoplasm(interactiveObjects, labelsArray) {
    const group = new THREE.Group();

    // Subtle fluid volume mesh
    const cytoGeo = new THREE.BoxGeometry(6.0, 7.0, 5.0);
    const cytoMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.05,
        depthWrite: false
    });

    const cytoplasm = new THREE.Mesh(cytoGeo, cytoMat);
    cytoplasm.userData = {
        name: "Cytoplasm",
        tag: "Cellular Fluid Medium",
        desc: "The jelly-like fluid content inside the plasma membrane containing water, salts, enzymes, and suspended cell organelles."
    };

    group.add(cytoplasm);
    interactiveObjects.push(cytoplasm);

    // Label positioned outside lower-left cytosol region
    const cytoLabel = createTextLabel('Cytoplasm');
    cytoLabel.position.set(-3.2, -2.0, 0);
    cytoplasm.add(cytoLabel);
    labelsArray.push(cytoLabel.element);

    // Pointer extending into open cytosol space
    const cytoPointer = createPointerLine(
        new THREE.Vector3(-3.1, -1.9, 0),
        new THREE.Vector3(-2.2, -1.5, 0)
    );
    cytoplasm.add(cytoPointer);

    return group;
}