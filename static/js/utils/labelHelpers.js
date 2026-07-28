import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

/**
 * Creates an unboxed text label using CSS2DObject and registers its DOM element for visibility toggling.
 * @param {string} text - The display text for the organelle.
 * @param {Array} labelsArray - Array tracking label DOM elements.
 * @returns {CSS2DObject} The 2D label object to be added to a Three.js mesh/group.
 */
export function createTextLabel(text, labelsArray = null) {
    const div = document.createElement('div');
    div.className = 'cell-label';
    div.textContent = text;

    // Track the div element in labelsArray so app.js can toggle its CSS class
    if (labelsArray && Array.isArray(labelsArray)) {
        labelsArray.push(div);
    }

    const label = new CSS2DObject(div);
    return label;
}

/**
 * Creates a 3D line segment to point from the label position to the organelle surface.
 * @param {THREE.Vector3} start - Starting point (near label).
 * @param {THREE.Vector3} end - Ending point (on organelle surface).
 * @returns {THREE.Line} The Three.js Line object.
 */
export function createPointerLine(start, end) {
    const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
    const material = new THREE.LineBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.8,
        linewidth: 2
    });
    
    const line = new THREE.Line(geometry, material);
    line.userData.isPointerLine = true; // Flag for app.js toggle tracking
    return line;
}