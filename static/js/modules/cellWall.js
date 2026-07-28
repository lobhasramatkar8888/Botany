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
    const wallLabel = createTextLabel('Cell Wall');
    wallLabel.position.set(0, 4.2, 0);
    cellWall.add(wallLabel);
    labelsArray.push(wallLabel.element);

    const wallPointer = createPointerLine(
        new THREE.Vector3(0, 4.1, 0),
        new THREE.Vector3(0, 3.75, 0)
    );
    cellWall.add(wallPointer);

    // 2. Adjacent Cell Wall (Outer middle lamella / neighboring wall boundary)
    const adjWallGeo = new THREE.BoxGeometry(6.9, 7.9, 5.9);
    const adjWallMat = new THREE.MeshPhysicalMaterial({
        color: 0xa16207,
        transparent: true,
        opacity: 0.15,
        roughness: 0.4,
        transmission: 0.8
    });
    const adjCellWall = new THREE.Mesh(adjWallGeo, adjWallMat);
    adjCellWall.userData = {
        name: "Adjacent Cell Wall",
        tag: "Middle Lamella & Intercellular Connection",
        desc: "The cement-like layer (middle lamella) rich in pectins that joins adjacent plant cell walls together, binding nearby cells into tissue."
    };
    group.add(adjCellWall);
    interactiveObjects.push(adjCellWall);

    // Adjacent Cell Wall Label & Pointer
    const adjLabel = createTextLabel('Adjacent Cell Wall');
    adjLabel.position.set(2.2, 4.4, 0);
    adjCellWall.add(adjLabel);
    labelsArray.push(adjLabel.element);

    const adjPointer = createPointerLine(
        new THREE.Vector3(2.2, 4.3, 0),
        new THREE.Vector3(2.2, 3.95, 0)
    );
    adjCellWall.add(adjPointer);

    return group;
}