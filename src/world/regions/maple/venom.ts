import * as T from "three";

// A translucent green-gold liquid. Narrow reflected strips from the paper
// windows and a brighter meniscus distinguish it from a solid projectile.
export function venomMaterial() {
  const fluid = new T.MeshStandardMaterial({
    color: 0x98ac2c,
    roughness: 0.115,
    transparent: true,
    opacity: 0.89,
    depthWrite: false,
  });
  fluid.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
     vec3 V=normalize(vViewPosition);
     vec3 R=reflect(-V,normal);
     float edge=pow(1.-abs(dot(V,normal)),2.);
     float gleam=pow(max(0.,1.-abs(R.x-.52*R.y-.24)),32.);
     float windowLight=pow(max(0.,dot(R,normalize(vec3(.3,.7,.5)))),18.);
     outgoingLight=outgoingLight*.68+vec3(.135,.209,.022)+vec3(.29,.38,.12)*edge+
       vec3(.96,1.,.8)*(.68*gleam+1.7*windowLight);
     diffuseColor.a=.78+.19*edge;
     #include <opaque_fragment>`,
    );
  };
  return fluid;
}

// Stream follows the same ballistic arc as the hit test. Each ring is normal
// to the local tangent. Cap both ends, neck down and tear into filaments.
export function venomJet(parent: T.Group, material: T.Material) {
  const rings = 34,
    sides = 10;
  const geom = new T.BufferGeometry();
  const p = new T.BufferAttribute(
    new Float32Array((rings + 1) * sides * 3),
    3,
  ).setUsage(T.DynamicDrawUsage);
  const indices: number[] = [];
  for (let j = 0; j < rings; j++)
    for (let i = 0; i < sides; i++) {
      const a = j * sides + i,
        b = j * sides + ((i + 1) % sides);
      indices.push(a, a + sides, b, b, a + sides, b + sides);
    }
  geom.setIndex(indices);
  geom.setAttribute("position", p);
  const mesh = new T.Mesh(geom, material);
  mesh.name = "飛濺的毒液";
  mesh.frustumCulled = false;
  parent.add(mesh);
  const v = new T.Vector3(),
    along = new T.Vector3(),
    right = new T.Vector3(),
    up = new T.Vector3();
  return {
    mesh,
    draw(start: T.Vector3, end: T.Vector3, progress: number) {
      mesh.visible = true;
      right.set(start.z - end.z, 0, end.x - start.x).normalize();
      const length = Math.min(0.63, progress);
      for (let j = 0; j <= rings; j++) {
        const f = j / rings,
          u = progress - f * length;
        v.lerpVectors(start, end, u);
        v.y += 1.71 * u * (1 - u);
        along.subVectors(end, start);
        along.y += 1.71 * (1 - 2 * u);
        up.crossVectors(along, right).normalize();
        v.addScaledVector(right, 0.033 * Math.sin(13 * f + progress * 8) * f);
        v.y -= f * f * 0.11 * progress;
        const neck =
          0.074 +
          0.017 * Math.cos(24 * f + progress * 11) +
          0.058 * Math.exp(-(((f - 0.057) * 12) ** 2));
        const r = neck * Math.sqrt(1 - f) * Math.min(1, Math.sqrt(f * 20));
        for (let i = 0; i < sides; i++) {
          const a = (2 * Math.PI * i) / sides;
          const h = r * Math.sin(a),
            w = r * Math.cos(a);
          p.setXYZ(
            j * sides + i,
            v.x + w * right.x + h * up.x,
            v.y + h * up.y,
            v.z + w * right.z + h * up.z,
          );
        }
      }
      p.needsUpdate = true;
      geom.computeVertexNormals();
    },
    dispose: () => geom.dispose(),
  };
}
