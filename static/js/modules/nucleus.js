import * as THREE from 'three';

export function createNucleus(interactiveObjects) {
    const group = new THREE.Group();

    // Nuclear Envelope & Nucleus Core
    const nucleusGeo = new THREE.SphereGeometry(0.9, 32, 32);
    const nucleusMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.4 });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    nucleus.position.set(-1.5, 1.2, 0.5);

    nucleus.userData = {
        name: "Nucleus & Nuclear Envelope",
        tag: "Control Center & Genetic Storage",
        desc: "Enclosed by a double-layered nuclear envelope with pores. It contains DNA and directs all cellular activities, including protein synthesis."
    };

    group.add(nucleus);
    interactiveObjects.push(nucleus);

    return group;
}