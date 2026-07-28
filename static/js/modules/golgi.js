import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createGolgi(interactiveObjects, labelsArray) {
    const golgiGroup = new THREE.Group();
    const discGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.06, 16);
    const golgiMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.4 });

    for (let i = 0; i < 4; i++) {
        const layer = new THREE.Mesh(discGeo, golgiMat);
        layer.position.y = i * 0.12;
        layer.scale.set(1 - i * 0.1, 1, 1 - i * 0.1);
        golgiGroup.add(layer);
    }
    
    golgiGroup.position.set(1.8, 1.0, 0.5);
    golgiGroup.rotation.z = -Math.PI / 6;

    golgiGroup.traverse((child) => {
        if (child.isMesh) {
            child.userData = {
                name: "Golgi Apparatus",
                tag: "Packaging & Dispatch Station",
                desc: "Consists of membrane-bound vesicles that store, modify, and package proteins and lipids synthesized in the cell."
            };
            interactiveObjects.push(child);
        }
    });

    // Label & Pointer attached to top of Golgi apparatus
    const labelObj = createTextLabel('Golgi Apparatus');
    labelObj.position.set(0, 0.9, 0);
    golgiGroup.add(labelObj);
    labelsArray.push(labelObj.element);

    const pointer = createPointerLine(
        new THREE.Vector3(0, 0.8, 0),
        new THREE.Vector3(0, 0.3, 0)
    );
    golgiGroup.add(pointer);

    return golgiGroup;
}