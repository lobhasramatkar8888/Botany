import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createMitochondria(interactiveObjects, labelsArray) {
    const group = new THREE.Group();
    const mitoGeo = new THREE.CapsuleGeometry(0.25, 0.6, 8, 16);
    const mitoMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.3 });

    const positions = [
        [-2.2, 0.2, 0.5],
        [1.8, -1.8, -0.5],
        [-0.5, -2.5, 0.8]
    ];

    positions.forEach((pos, index) => {
        const mito = new THREE.Mesh(mitoGeo, mitoMat.clone());
        mito.position.set(...pos);
        mito.rotation.z = Math.PI / 4;
        mito.userData = {
            name: "Mitochondrion",
            tag: "Powerhouse of the Cell",
            desc: "Generates cellular energy in the form of ATP molecules through cellular respiration."
        };

        // Attach label and pointer line to only the primary mitochondrion to avoid visual clutter
        if (index === 0) {
            const labelObj = createTextLabel('Mitochondria');
            labelObj.position.set(0, 0.9, 0);
            mito.add(labelObj);
            labelsArray.push(labelObj.element);

            const pointer = createPointerLine(
                new THREE.Vector3(0, 0.8, 0),
                new THREE.Vector3(0, 0.3, 0)
            );
            mito.add(pointer);
        }

        group.add(mito);
        interactiveObjects.push(mito);
    });

    return group;
}