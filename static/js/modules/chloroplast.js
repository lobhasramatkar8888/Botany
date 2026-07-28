import * as THREE from 'three';

export function createChloroplasts(interactiveObjects) {
    const group = new THREE.Group();
    const chloroGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
    const chloroMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.3 });

    const positions = [
        [-1.8, -1.8, 1.0], [1.8, 1.8, -1.0],
        [1.5, -1.5, 1.0], [-1.5, 1.5, -1.2],
        [2.0, 0.5, 0.8]
    ];

    positions.forEach(pos => {
        const chloro = new THREE.Mesh(chloroGeo, chloroMat.clone());
        chloro.position.set(...pos);
        chloro.rotation.x = Math.random() * Math.PI;
        chloro.userData = {
            name: "Chloroplast",
            tag: "Photosynthesis Engine",
            desc: "Contains green chlorophyll pigments that capture light energy to synthesize glucose from CO2 and water."
        };
        group.add(chloro);
        interactiveObjects.push(chloro);
    });

    return group;
}