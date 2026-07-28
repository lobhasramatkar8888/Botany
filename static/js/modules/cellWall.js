import * as THREE from 'three';

export function createCellWall() {
    const group = new THREE.Group();

    // Outer Cell Wall
    const wallGeo = new THREE.BoxGeometry(6.5, 7.5, 5.5);
    const wallMat = new THREE.MeshPhysicalMaterial({
        color: 0x15803d,
        transparent: true,
        opacity: 0.2,
        roughness: 0.1,
        transmission: 0.7,
        thickness: 1.2
    });
    const wall = new THREE.Mesh(wallGeo, wallMat);
    group.add(wall);

    // Frame Overlay
    const wireframeGeo = new THREE.EdgesGeometry(wallGeo);
    const wireframeMat = new THREE.LineBasicMaterial({ color: 0x22c55e });
    const frame = new THREE.LineSegments(wireframeGeo, wireframeMat);
    group.add(frame);

    return group;
}