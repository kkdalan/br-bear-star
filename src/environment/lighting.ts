import type { Layer } from "../world/regions/types";
import * as T from "three";

// Interpolate colours in linear light. The clock labels change on the hour,
// but the sky, the water and the light on the plushes change continuously.
function key(
  hour: number,
  haze: number,
  sky: number,
  high: number,
  keyColor: number,
  power: number,
  air: number,
  ground: number,
  ambient: number,
  rim: number,
  night: number,
) {
  return {
    hour,
    haze: new T.Color(haze),
    sky: new T.Color(sky),
    high: new T.Color(high),
    keyColor: new T.Color(keyColor),
    power,
    air: new T.Color(air),
    ground: new T.Color(ground),
    ambient,
    rim,
    night,
  };
}
// prettier-ignore
const midnight = key(0, 0x323955, 0x141e41, 0x090e29, 0xb7d5ff, 0.54, 0x9ab8ff, 0x9984a4, 0.67, 0.35, 1);
// prettier-ignore
const keys = [
  // hour  haze      sky       zenith    sun/moon  power  air       ground    fill   rim    darkness
  midnight,
  { ...midnight, hour: 4.5 },
  key(5.65 , 0xc38c98, 0x585f9f, 0x263970, 0xffb988, 0.77 , 0xbccdf8, 0xce9595, 1.02, 0.39, 0.52),
  key(6.5  , 0xffd1a1, 0x8fc0e7, 0x5183bf, 0xffcb8c, 2.25 , 0xc5e0ff, 0xe0b592, 1.42, 0.44, 0),
  key(9    , 0xd4e5eb, 0x78bfea, 0x3b83c9, 0xfff7e4, 2.81 , 0xc2dfff, 0xe1cbac, 1.56, 0.48, 0),
  key(12   , 0xd1e7f0, 0x6abbf0, 0x327eca, 0xfffbee, 3.06 , 0xc4e2ff, 0xe5cfaa, 1.58, 0.49, 0),
  key(16.5 , 0xefe6d8, 0x78b9e6, 0x457abe, 0xffe7ca, 2.88 , 0xc5e1fe, 0xe2c6a6, 1.53, 0.57, 0),
  key(17.8 , 0xffbd88, 0xb68baf, 0x5d6ba5, 0xffb66c, 2.1  , 0xffdfde, 0xe0a47a, 1.23, 0.47, 0.08),
  key(18.5 , 0xe78d80, 0x705d98, 0x2a3a72, 0xff9d62, 0.91 , 0xe1cdf4, 0xe0a394, 1.03, 0.37, 0.5),
  key(19.55, 0x716790, 0x344578, 0x18244f, 0xbdd7ff, 0.74 , 0xabc4fa, 0xa88da4, 0.87, 0.42, 0.94),
  key(21.5 , 0x4f557a, 0x273766, 0x121b45, 0xbcd9ff, 0.68 , 0xadcdff, 0xb09aa6, 0.81, 0.4 , 1),
  { ...midnight, hour: 24 },
];

export function lighting(scene: T.Scene) {
  const fog = new T.FogExp2(0xe4e6df, 0.009);
  scene.fog = fog;
  const keyLight = new T.DirectionalLight();
  const fill = new T.HemisphereLight();
  const rim = new T.DirectionalLight();
  rim.position.set(2, 3, -5);
  scene.add(keyLight, keyLight.target, fill, rim);
  keyLight.castShadow = true;
  const shadow = keyLight.shadow;
  shadow.mapSize.set(2048, 2048);
  Object.assign(shadow.camera, {
    left: -28,
    right: 28,
    top: 28,
    bottom: -28,
    far: 112,
  });
  shadow.normalBias = 0.012;
  shadow.bias = -0.00012;
  const texel =
    (shadow.camera.right - shadow.camera.left) / shadow.mapSize.width;
  const sun = new T.Vector3(),
    moon = new T.Vector3();
  const uniforms = {
    horizonColor: { value: fog.color },
    skyColor: { value: new T.Color() },
    topColor: { value: new T.Color() },
    sunDirection: { value: sun },
    moonDirection: { value: moon },
    darkness: { value: 0 },
  };
  const axis = new T.Vector3(),
    across = new T.Vector3(),
    vertical = new T.Vector3();
  const up = new T.Vector3(0, 1, 0);
  const nightRim = new T.Color(0x8ab6ff),
    dayRim = new T.Color(0xffebcf);
  function update(minutes: number, focus: T.Vector3, layer: Layer = "surface") {
    const hour = minutes / 60;
    let i = 1;
    while (hour > keys[i].hour) i++;
    const a = keys[i - 1],
      b = keys[i],
      f = T.MathUtils.smoothstep(hour, a.hour, b.hour);
    const mix = (x: number, y: number) => T.MathUtils.lerp(x, y, f);
    const night = mix(a.night, b.night);
    uniforms.darkness.value = night;
    fog.color.lerpColors(a.haze, b.haze, f);
    uniforms.skyColor.value.lerpColors(a.sky, b.sky, f);
    uniforms.topColor.value.lerpColors(a.high, b.high, f);
    keyLight.color.lerpColors(a.keyColor, b.keyColor, f);
    keyLight.intensity = mix(a.power, b.power);
    fill.color.lerpColors(a.air, b.air, f);
    fill.groundColor.lerpColors(a.ground, b.ground, f);
    fill.intensity = mix(a.ambient, b.ambient);
    rim.color.lerpColors(dayRim, nightRim, night);
    rim.intensity = mix(a.rim, b.rim);

    // One shadow map serves both the sun and moon. Offset their paths so
    // exchanging them at dusk never leaves the shadow camera without an axis.
    const phase = ((hour - 6.35) * Math.PI) / 12;
    const x = Math.cos(phase),
      y = Math.sin(phase);
    sun.set(x, 1.42 * y, 0.32 + 0.55 * y).normalize();
    moon.set(-x, -0.72 * y, -0.94).normalize();
    axis.lerpVectors(sun, moon, T.MathUtils.smoothstep(night, 0.36, 0.94));
    axis.y = Math.max(0.19, axis.y);
    axis.normalize();
    fog.density = 0.009;
    if (layer === "underwater") {
      fog.color.setHex(0x0e6589);
      fog.density = 0.015;
      uniforms.skyColor.value.setHex(0x1289a8);
      uniforms.topColor.value.setHex(0x8be7ed);
      uniforms.darkness.value = 0.06;
      axis.set(0.39, 0.94, 0.87).normalize();
      sun.copy(axis);
      keyLight.color.setHex(0xfff7db);
      keyLight.intensity = 3.68;
      fill.color.setHex(0xbef6ff);
      fill.groundColor.setHex(0xe0ccc2);
      fill.intensity = 1.8;
      rim.color.setHex(0xa5ffff);
      rim.intensity = 0.85;
    } else if (layer === "stars") {
      fog.color.setHex(0x34305f);
      fog.density = 0.011;
      axis.set(-0.51, 1, 0.56).normalize();
      keyLight.color.setHex(0xffe9ce);
      keyLight.intensity = 1.95;
      fill.color.setHex(0xaeb3ff);
      fill.groundColor.setHex(0xb69ed3);
      fill.intensity = 1.12;
      rim.color.setHex(0xffd48a);
      rim.intensity = 1.3;
    } else if (layer === "sky") {
      fog.color.setHex(0xffe9dc);
      fog.density = 0.012;
      uniforms.skyColor.value.setHex(0x72baef);
      uniforms.topColor.value.setHex(0x426dd1);
      uniforms.darkness.value = 0;
      axis.set(-0.55, 1, 0.58).normalize();
      sun.copy(axis);
      keyLight.color.setHex(0xffe5c2);
      keyLight.intensity = 2.23;
      fill.color.setHex(0xcde9ff);
      fill.groundColor.setHex(0xffdec6);
      fill.intensity = 1.33;
      rim.intensity = 0.44;
      rim.color.setHex(0xffdac2);
    }
    across.crossVectors(up, axis).normalize();
    vertical.crossVectors(axis, across);
    // Snap the focus to the shadow texel grid as the friends travel.
    const target = keyLight.target.position;
    target.copy(axis).multiplyScalar(axis.dot(focus));
    target.addScaledVector(
      across,
      Math.round(across.dot(focus) / texel) * texel,
    );
    target.addScaledVector(
      vertical,
      Math.round(vertical.dot(focus) / texel) * texel,
    );
    keyLight.position.copy(target).addScaledVector(axis, 45);
  }
  return { uniforms, update };
}
export type SkyUniforms = ReturnType<typeof lighting>["uniforms"];
