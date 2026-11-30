import * as THREE from 'three';

/**
 * Uniforms shared by every animated / time-of-day aware material. The
 * environment writes them once per frame; shaders only read.
 */
export const timeUniform = { value: 0 };
/** 0 = full daylight, 1 = deep night. Drives window glow, lamps and sign strength. */
export const nightUniform = { value: 1 };
/** 0 = bone dry, 1 = soaked. Lowers ground roughness and darkens albedo. */
export const wetUniform = { value: 0 };
/** x/z = unit wind direction, y = strength 0..1. Vegetation sway and dust drift read this. */
export const windUniform = { value: new THREE.Vector3(0.8, 0.25, 0.6) };
/** Unit vector toward the dominant sky light (sun by day, moon by night). */
export const sunDirUniform = { value: new THREE.Vector3(1, 0.6, 0.2).normalize() };
