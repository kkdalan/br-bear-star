import * as T from "three";

// Tile a knitted loop with a fine crosswise fiber. Mipmaps blend the yarn
// into a soft weave as the camera pulls back.
function weave() {
  const size = 256,
    pixels = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const x = ((i % size) * Math.PI) / 8,
      y = (Math.floor(i / size) * Math.PI) / 8;
    const loop = Math.cos(x + 0.73 * Math.sin(y) * Math.sin(x * 0.5));
    const thread = Math.cos(y * 2 + Math.sin(x * 1.5));
    const tone = 184 + 40 * loop + 18 * thread + 11 * Math.sin(x * 5 + y * 3);
    pixels.set([tone, tone, tone, 255], i * 4);
  }
  const tex = new T.DataTexture(pixels, size, size);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipMapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
const woven = weave();
export function fabric(
  color: number,
  columns: number,
  rows: number,
  satin = false,
) {
  const yarn = woven.clone();
  // Rotate the shared color and relief map without stretching the stitches.
  yarn.rotation = Math.PI / 2;
  yarn.repeat.set(rows / 16, columns / 16);
  yarn.needsUpdate = true;
  return new T.MeshPhysicalMaterial({
    color: new T.Color(color).multiplyScalar(1.31),
    map: yarn,
    bumpMap: yarn,
    bumpScale: satin ? 0.0008 : 0.0028,
    roughness: satin ? 0.45 : 0.88,
    sheen: satin ? 0.65 : 0.4,
    sheenColor: 0xffebe2,
    sheenRoughness: 0.68,
  });
}

// The stitches share a draw call and follow the elliptical hem.
export function seam(
  parent: T.Group,
  y: number,
  r: number,
  count: number,
  thread: number,
) {
  const stitch = new T.InstancedMesh(
    new T.SphereGeometry(1, 8, 5),
    new T.MeshStandardMaterial({ color: thread }),
    count,
  );
  const obj = new T.Object3D();
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count;
    obj.position.set(Math.sin(a) * r, y, 0.89 * r * Math.cos(a));
    obj.rotation.y = Math.atan2(0.89 * Math.sin(a), Math.cos(a));
    obj.scale.set((r * 2.05) / count, 0.0045, 0.0055);
    obj.updateMatrix();
    stitch.setMatrixAt(i, obj.matrix);
  }
  parent.add(stitch);
}

export function polish(color: number) {
  const mat = new T.MeshStandardMaterial({ color, roughness: 0.26 });
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 float lightbox=pow(max(0.,dot(reflected,normalize(vec3(-.47,.67,.62)))),14.);
 float horizon=smoothstep(-.35,.66,reflected.y);
 outgoingLight+=vec3(.13,.15,.19)*horizon*.29+vec3(.28,.25,.22)*lightbox;
 #include <opaque_fragment>`,
    );
  };
  return mat;
}
