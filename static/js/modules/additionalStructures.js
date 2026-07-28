import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createAdditionalStructures(interactiveObjects, labelsArray) {
    const group = new THREE.Group();

    // 1. Plasmodesmata (Microscopic channels cutting through the cell wall)
    const plasmoGroup = new THREE.Group();
    const tubeGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.8, 8);
    const plasmoMat = new THREE.MeshStandardMaterial({ color: 0xef4444 });

    // Place a couple of channel tubes along the wall boundary
    const positions = [
        [-3.1, 2.0, 0],
        [-3.1, -1.0, 0]
    ];

    positions.forEach((pos, idx) => {
        const tube = new THREE.Mesh(tubeGeo, plasmoMat);
        tube.position.set(...pos);
        tube.rotation.z = Math.PI / 2;
        tube.userData = {
            name: "Plasmodesmata",
            tag: "Intercellular Bridges",
            desc: "Microscopic channels traversing the cell wall, enabling transport and communication between individual plant cells."
        };
        plasmoGroup.add(tube);
        interactiveObjects.push(tube);

        if (idx === 0) {
            const plasmoLabel = createTextLabel('Plasmodesmata', labelsArray);
            plasmoLabel.position.set(-0.8, 0.6, 0);
            tube.add(plasmoLabel);

            const plasmoPointer = createPointerLine(
                new THREE.Vector3(-0.8, 0.5, 0),
                new THREE.Vector3(0, 0.1, 0)
            );
            tube.add(plasmoPointer);
        }
    });
    group.add(plasmoGroup);

    // 2. Peroxisome (Small metabolic spheres)
    const peroxGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const peroxMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.2 });
    const peroxisome = new THREE.Mesh(peroxGeo, peroxMat);
    peroxisome.position.set(-1.8, -2.2, 0.5);
    peroxisome.userData = {
        name: "Peroxisome",
        tag: "Metabolic Oxidative Vesicle",
        desc: "Membrane-bound organelle containing enzymes involved in metabolic processes, including fatty acid breakdown and detoxification."
    };
    group.add(peroxisome);
    interactiveObjects.push(peroxisome);

    const peroxLabel = createTextLabel('Peroxisome', labelsArray);
    peroxLabel.position.set(0, -0.6, 0);
    peroxisome.add(peroxLabel);

    const peroxPointer = createPointerLine(
        new THREE.Vector3(0, -0.5, 0),
        new THREE.Vector3(0, -0.2, 0)
    );
    peroxisome.add(peroxPointer);

    // 3. Microtubules (Cytoskeletal structural fibers)
    const pipeGeo = new THREE.CylinderGeometry(0.02, 0.02, 3.5, 8);
    const pipeMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8 });
    const microtubule = new THREE.Mesh(pipeGeo, pipeMat);
    microtubule.position.set(-2.0, 0, 1.2);
    microtubule.rotation.z = Math.PI / 6;
    microtubule.userData = {
        name: "Microtubules",
        tag: "Cytoskeleton Support",
        desc: "Fibrous hollow rods of tubulin protein that give shape to the cell, assist in organelle movement, and aid cell division."
    };
    group.add(microtubule);
    interactiveObjects.push(microtubule);

    const microLabel = createTextLabel('Microtubule', labelsArray);
    microLabel.position.set(-0.8, 0.8, 0);
    microtubule.add(microLabel);

    const microPointer = createPointerLine(
        new THREE.Vector3(-0.8, 0.7, 0),
        new THREE.Vector3(0, 0.2, 0)
    );
    microtubule.add(microPointer);

    return group;
}