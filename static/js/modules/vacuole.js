import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createVacuole(interactiveObjects, labelsArray) {
    const group = new THREE.Group();

    // Prominent central vacuole occupying most space
    const vacuoleGeo = new THREE.SphereGeometry(1.8, 32, 32);
    vacuoleGeo.scale(1.2, 0.9, 1.1); // Slightly asymmetrical shape
    const vacuoleMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        transmission: 0.8,
        ior: 1.33
    });

    const vacuole = new THREE.Mesh(vacuoleGeo, vacuoleMat);
    vacuole.position.set(0.5, -0.8, -0.2);
    vacuole.userData = {
        name: "Central Vacuole",
        tag: "Turgidity & Storage Tank",
        desc: "Occupies 50-90% of plant cell volume. Stores amino acids, sugars, organic acids, and maintains turgidity and rigidity."
    };

    group.add(vacuole);
    interactiveObjects.push(vacuole);

    // Vacuole Label & Pointer
    const labelObj = createTextLabel('Central Vacuole');
    labelObj.position.set(0, 1.8, 0);
    vacuole.add(labelObj);
    labelsArray.push(labelObj.element);

    const pointer = createPointerLine(
        new THREE.Vector3(0, 1.7, 0),
        new THREE.Vector3(0, 1.0, 0)
    );
    vacuole.add(pointer);

    return group;
}