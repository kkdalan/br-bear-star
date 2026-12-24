import * as T from "three";

// A distant, world-anchored moon for the final low-angle shot. The branch
// and the actor occlude both the lunar surface and its atmospheric halo.
export function moonrise(stage: T.Group, perch: T.Vector3, eye: T.Vector3) {
  const centre = perch.clone().add(new T.Vector3(0.24, 1.42, -0.23));
  const moon = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
      varying vec2 disc;
      void main(){
        disc=position.xy*6.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `
      varying vec2 disc;
      float hash(vec2 p){return fract(sin(dot(p,vec2(73.52,409.31)))*20241.93);}
      float rock(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float r=length(disc);
        float z=sqrt(max(0.,1.-r*r));
        vec2 p=disc/(.64+.36*z);
        float sea=rock(p*3.6+7.)*.57+rock(p*8.)*.24+rock(p*18.)*.13+rock(p*49.)*.06;
        float maria=smoothstep(.46,.72,sea);
        vec3 face=mix(vec3(.97,.975,1.),vec3(.42,.56,.765),maria);
        face*=(.69+.31*z)*(.89+.17*rock(p*128.));
        float edge=1.-smoothstep(.992,1.002,r);
        float a=max(r-1.,0.);
        float glow=(.54*exp(-6.*a)+.39*exp(-1.94*a))*(1.-smoothstep(2.,2.98,r));
        gl_FragColor=vec4(mix(vec3(.39,.58,.99),face,edge),mix(glow,1.,edge));
        #include <colorspace_fragment>
      }`,
    }),
  );
  moon.name = "楓梢滿月";
  moon.position.lerpVectors(eye, centre, 5);
  moon.scale.setScalar(5 * 6 * 2.032);
  moon.lookAt(eye);
  moon.renderOrder = -5;
  stage.add(moon);
  // Leaves lifted by the last push-off fall back through the empty frame.
  const leaf = new T.Shape();
  const outline = [
    [0, -0.3],
    [-0.63, -0.48],
    [-0.4, -0.09],
    [-1, 0.23],
    [-0.44, 0.32],
    [-0.68, 0.81],
    [-0.22, 0.53],
    [0, 1.33],
    [0.22, 0.53],
    [0.68, 0.81],
    [0.44, 0.32],
    [1, 0.23],
    [0.4, -0.09],
    [0.63, -0.48],
    [0, -0.3],
  ];
  outline.forEach(([x, y], i) => (i ? leaf.lineTo(x, y) : leaf.moveTo(x, y)));
  const leaves = new T.InstancedMesh(
    new T.ShapeGeometry(leaf),
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
    10,
  );
  leaves.frustumCulled = false;
  const pivot = new T.Object3D();
  for (let i = 0; i < 10; i++)
    leaves.setColorAt(i, new T.Color([0x983726, 0x692437, 0xc06532][i % 3]));
  stage.add(leaves);
  function update(t: number) {
    moon.visible = t >= 13.32 && (t < 17.08 || t >= 18.08);
    leaves.visible = t >= 18.31;
    if (!leaves.visible) return;
    const u = t - 18.31;
    for (let i = 0; i < 10; i++) {
      const lift = 1 - Math.exp(-4 * u);
      pivot.position.copy(perch);
      pivot.position.x += Math.sin(i * 13.7) * lift * 1.1 + u * 0.27;
      pivot.position.y += lift * (0.45 + (2.18 * (i % 4)) / 3) - u * u * 0.57;
      pivot.position.z += Math.cos(i * 5) * lift;
      pivot.scale.setScalar(0.059 + 0.018 * Math.sin(3 * i));
      pivot.rotation.set(u * 3 + i, u * 6 + i * 7, u * 4 - i);
      pivot.updateMatrix();
      leaves.setMatrixAt(i, pivot.matrix);
    }
    leaves.instanceMatrix.needsUpdate = true;
  }
  return { disc: moon, update };
}
