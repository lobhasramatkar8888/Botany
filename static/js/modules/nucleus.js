import * as THREE from 'three';
import { createPointerLine, createTextLabel } from '../utils/labelHelpers.js';

export function createNucleus(interactiveObjects, labelsArray) {
    const nucleusGroup = new THREE.Group();

    // 1. Primary Nucleus Body (Inner Spherical Core)
    const nucGeo = new THREE.SphereGeometry(1.0, 32, 32);
    const nucMat = new THREE.MeshStandardMaterial({
        color: 0x7e22ce,
        roughness: 0.3,
        metalness: 0.1
    });

    const nucleus = new THREE.Mesh(nucGeo, nucMat);
    nucleus.position.set(0, 0, 0);
    nucleus.userData = {
        name: "Nucleus",
        tag: "Control Center of the Cell",
        desc: "Contains the cell's genetic material (DNA/chromatin). Directs cellular activities, growth, metabolism, and reproduction."
    };

    nucleusGroup.add(nucleus);
    interactiveObjects.push(nucleus);

    // Nucleus Label & Pointer Line
    const nucLabel = createTextLabel('Nucleus');
    nucLabel.position.set(0, 1.8, 0);
    nucleus.add(nucLabel);
    labelsArray.push(nucLabel.element);

    const nucPointer = createPointerLine(
        new THREE.Vector3(0, 1.7, 0),
        new THREE.Vector3(0, 1.0, 0)
    );
    nucleus.add(nucPointer);

    // 2. Nuclear Envelope (Outer Double-Layer Membrane Boundary)
    const envGeo = new THREE.SphereGeometry(1.3, 32, 32);
    const envMat = new THREE.MeshPhysicalMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.35,
        roughness: 0.2,
        transmission: 0.5
    });

    const nuclearEnvelope = new THREE.Mesh(envGeo, envMat);
    nuclearEnvelope.position.set(0, 0, 0);
    nuclearEnvelope.userData = {
        name: "Nuclear Envelope",
        tag: "Double-Layered Boundary",
        desc: "Encloses the nucleus and features nuclear pores that regulate the transport of proteins and RNA between the nucleus and the cytoplasm."
    };

    nucleusGroup.add(nuclearEnvelope);
    interactiveObjects.push(nuclearEnvelope);

    // Nuclear Envelope Label & Pointer Line (Lower-Right Offset)
    const envLabel = createTextLabel('Nuclear Envelope');
    envLabel.position.set(1.6, -1.2, 0);
    nuclearEnvelope.add(envLabel);
    labelsArray.push(envLabel.element);

    const envPointer = createPointerLine(
        new THREE.Vector3(1.6, -1.1, 0),
        new THREE.Vector3(1.0, -0.6, 0)
    );
    nuclearEnvelope.add(envPointer);

    // Position entire Nucleus assembly inside the cell body
    nucleusGroup.position.set(0.5, 0.8, 0.2);

    return nucleusGroup;
}