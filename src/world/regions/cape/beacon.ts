import * as T from "three";
import { glowAt } from "../../journeys/studio";

// The Fresnel lens sweeps once per ten seconds. The beam is visible in
// suspended moisture, with its strongest glint when aimed at the viewer.
export function beacon(root: T.Object3D) {
  const pivot = new T.Group();
  pivot.position.y = 10.66;
  root.add(pivot);
  const lens = glowAt(pivot, 0, 0, 1.17, 0xffe4aa, 6);
  const beam = new T.Mesh(
    new T.CylinderGeometry(0.47, 4.3, 47, 24, 1, true),
    new T.ShaderMaterial({
      uniforms: { strength: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `varying float k; void main(){
        k=uv.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `varying float k;uniform float strength; void main(){
         gl_FragColor=vec4(1.,.8,.46,strength*k*k*k*.19);
         #include <colorspace_fragment>
      }`,
    }),
  );
  beam.position.set(0, -1.04, 24.48);
  beam.rotation.x = -Math.PI / 2 + 0.044;
  beam.raycast = () => {};
  pivot.add(beam);
  return (seconds: number, night: number) => {
    pivot.visible = night > 0.05;
    pivot.rotation.y = seconds * 0.62832;
    beam.material.uniforms.strength.value = night;
    lens.material.opacity = night * 0.8;
  };
}
