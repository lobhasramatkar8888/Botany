import * as THREE from 'three';

export function createEndoplasmicReticulum(interactiveObjects) {
    const group = new THREE.Group();

    // Rough ER (Torus ribbon surrounding Nucleus)
    const erGeo = new THREE.TorusGeometry(1.3, 0.08, 8, 32, Math.PI * 1.2);
    const roughMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 });

    const roughER = new THREE.Mesh(erGeo, roughMat);
    roughER.position.set(-1.5, 1.2, 0.5);
    roughER.rotation.x = Math.PI / 3;
    roughER.userData = {
        name: "Rough Endoplasmic Reticulum",
        tag: "Protein Synthesis & Transport",
        desc: "Studded with ribosomes on its outer surface. Serves as the primary site for manufacturing and folding proteins."
    };

    group.add(roughER);
    interactiveObjects.push(roughER);

    return group;
}