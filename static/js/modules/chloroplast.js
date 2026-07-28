import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createChloroplasts(interactiveObjects, labelsArray) {
    const group = new THREE.Group();
    const chloroGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
    const chloroMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.3 });

    const positions = [
        [-1.8, -1.8, 1.0], 
        [1.8, 1.8, -1.0],
        [1.5, -1.5, 1.0]
    ];

    positions.forEach((pos, index) => {
        const chloro = new THREE.Mesh(chloroGeo, chloroMat.clone());
        chloro.position.set(...pos);
        chloro.userData = {
            name: "Chloroplast",
            tag: "Photosynthesis Engine",
            desc: "Contains green chlorophyll pigments that capture light energy to synthesize glucose."
        };

        if (index === 0) {
            const labelObj = createTextLabel('Chloroplast');
            labelObj.position.set(0, 0.8, 0);
            chloro.add(labelObj);
            labelsArray.push(labelObj.element);

            const pointer = createPointerLine(
                new THREE.Vector3(0, 0.7, 0),
                new THREE.Vector3(0, 0.2, 0)
            );
            chloro.add(pointer);
        }

        group.add(chloro);
        interactiveObjects.push(chloro);
    });

    return group;
}