import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createCellWall(interactiveObjects, labelsArray) {
    const group = new THREE.Group();

    // 1. Primary Cell Wall Structure
    const wallGeo = new THREE.BoxGeometry(6.5, 7.5, 5.5);
    const wallMat = new THREE.MeshPhysicalMaterial({
        color: 0x15803d,
        transparent: true,
        opacity: 0.25,
        roughness: 0.2,
        transmission: 0.6,
        thickness: 1.0
    });
    const cellWall = new THREE.Mesh(wallGeo, wallMat);
    cellWall.userData = {
        name: "Cell Wall",
        tag: "Rigid Protective Boundary",
        desc: "A rigid outer layer composed primarily of cellulose. It provides structural strength, protection, and prevents the cell from bursting in hypotonic environments."
    };
    group.add(cellWall);
    interactiveObjects.push(cellWall);

    // Structural wireframe edges highlighting the wall boundary
    const wireframeGeo = new THREE.EdgesGeometry(wallGeo);
    const wireframeMat = new THREE.LineBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.8 });
    const frame = new THREE.LineSegments(wireframeGeo, wireframeMat);
    group.add(frame);

    // Cell Wall Label & Pointer
    const wallLabel = createTextLabel('Cell Wall', labelsArray);
    wallLabel.position.set(0, 4.2, 0);
    cellWall.add(wallLabel);

    const wallPointer = createPointerLine(
        new THREE.Vector3(0, 4.1, 0),
        new THREE.Vector3(0, 3.75, 0)
    );
    cellWall.add(wallPointer);

    // 2. Middle Lamella (Intercellular pectin layer between adjacent walls)
    const middleLamellaGeo = new THREE.BoxGeometry(6.9, 7.9, 5.9);
    const middleLamellaMat = new THREE.MeshPhysicalMaterial({
        color: 0xa16207,
        transparent: true,
        opacity: 0.15,
        roughness: 0.4,
        transmission: 0.8
    });
    const middleLamella = new THREE.Mesh(middleLamellaGeo, middleLamellaMat);
    middleLamella.userData = {
        name: "Middle Lamella",
        tag: "Intercellular Pectin Cement",
        desc: "The cement-like layer rich in calcium and magnesium pectates that glues adjacent plant cell walls together, binding nearby cells into tissue."
    };
    group.add(middleLamella);
    interactiveObjects.push(middleLamella);

    // Middle Lamella Label & Pointer
    const lamellaLabel = createTextLabel('Middle lamella', labelsArray);
    lamellaLabel.position.set(2.2, 4.4, 0);
    middleLamella.add(lamellaLabel);

    const lamellaPointer = createPointerLine(
        new THREE.Vector3(2.2, 4.3, 0),
        new THREE.Vector3(2.2, 3.95, 0)
    );
    middleLamella.add(lamellaPointer);

    return group;
}