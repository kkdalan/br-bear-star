import * as T from "three";
import { gateSlope } from "../render/constellations";
import { ascentOffset } from "../world/journeys/starlight";

// A single warm point blooms over the plush, contracts and follows the same
// wind as the surrounding lights. No character materials or scales change.
export function starFlight(scene: T.Scene) {
  const uniforms = { intensity: { value: 0 }, bloom: { value: 0 } };
  const light = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: T.AdditiveBlending,
      vertexShader: `
        varying vec2 q;
        void main(){
          q=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        varying vec2 q;
        uniform float intensity,bloom;
        void main(){
          float r=length(q);
          float core=exp(-r*r*mix(160.,10.,bloom));
          float halo=exp(-r*r*6.)*(1.-smoothstep(.6,1.,r));
          float glint=exp(-abs(q.x*q.y)*220.-r*3.2)*(1.-smoothstep(.55,1.,r));
          vec3 gold=vec3(1.,.56,.10);
          vec3 light=vec3(1.,.96,.72)*core*5.+gold*(halo*.67+glint*2.8);
          gl_FragColor=vec4(light*intensity,1.);
          #include <colorspace_fragment>
        }`,
    }),
  );
  light.name = "ascending-star";
  light.visible = false;
  light.renderOrder = 50;
  scene.add(light);
  const destination = new T.Vector3(gateSlope.x, 1, gateSlope.y).normalize();
  const smooth = T.MathUtils.smoothstep;
  return (
    time: number,
    t: number,
    hero: T.Object3D,
    offset: T.Vector3,
    cam: T.PerspectiveCamera,
  ) => {
    if (t < 0.58) {
      if (light.visible) hero.visible = true;
      light.visible = false;
      return;
    }
    light.visible = true;
    const flash = smooth(t, 0.58, 0.66);
    const bloom = flash * (1 - smooth(t, 0.67, 0.74));
    const fly = smooth(t, 0.7, 0.91);
    // Swap only while the white core covers the silhouette.
    hero.visible = t < 0.66;
    uniforms.intensity.value = flash * (1 + 0.8 * bloom);
    uniforms.bloom.value = bloom;
    const point = light.position;
    const distance = cam.position.distanceTo(hero.position);
    const height = offset.y + (distance * fly) / Math.max(0.004, 1 - fly);
    ascentOffset(time, height, point);
    point.sub(offset).add(hero.position);
    point.y += 1.5;
    // Keep the billboard within the far plane as its ray meets the sky.
    point
      .sub(cam.position)
      .normalize()
      .lerp(destination, smooth(fly, 0.65, 1));
    point.setLength(distance).add(cam.position);
    light.quaternion.copy(cam.quaternion);
    const radius =
      (distance * Math.tan(T.MathUtils.degToRad(cam.fov / 2))) / cam.zoom;
    // The billboard stays near the camera, so restore the perspective
    // of the distant point. Leave only a pinprick at the landing star.
    const apparentSize = Math.max(
      0.012,
      (0.18 * distance) / (distance + height - offset.y),
    );
    light.scale.setScalar(radius * apparentSize + 2.3 * bloom);
  };
}
