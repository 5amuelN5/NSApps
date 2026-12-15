// Luces de área (paneles, pantallas, ventanas). Van aparte porque sus tablas LTC pesan ~100 KB comprimidas:
// así solo se descargan con las salas que las usan y la portada (el bingo) carga antes.
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

let rectInit = false;
export function rectLight(color, intensity, w, h) {
  if (!rectInit) { RectAreaLightUniformsLib.init(); rectInit = true; }
  return new THREE.RectAreaLight(color, intensity, w, h);
}
