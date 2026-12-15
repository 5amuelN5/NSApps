import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* une las piezas fijas de un grupo en una malla por material (mismo aspecto, muchas menos llamadas de dibujo) */
export function mergeStatic(group) {
  group.updateMatrixWorld(true);
  const inv = group.matrixWorld.clone().invert(), buckets = new Map(), drop = [];
  group.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material)) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv || !g.attributes.normal) return;
    g.applyMatrix4(o.matrixWorld.clone().premultiply(inv));
    (buckets.get(o.material) || buckets.set(o.material, []).get(o.material)).push(g); drop.push(o);
  });
  drop.forEach(o => o.parent.remove(o));
  buckets.forEach((list, mat) => { const m = new THREE.Mesh(mergeGeometries(list), mat); m.castShadow = m.receiveShadow = true; group.add(m); });
  const empty = []; group.traverse(o => { if (o.isGroup && o !== group && !o.children.length) empty.push(o); }); empty.forEach(o => o.parent.remove(o));
}
