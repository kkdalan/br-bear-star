import * as T from "three";
import { finishMould } from "../../buildings/kit";
import { seconds } from "../../../render/weather";

// Narrow caudal peduncle, flared translucent fin, with a travelling bend.
const shape = new T.PlaneGeometry(1, 1, 9, 8);
const p = shape.attributes.position;
for (let i = 0; i < p.count; i++) {
  const t = p.getX(i) + 0.5,
    y = p.getY(i) * 2;
  p.setXYZ(i, -t * (0.36 + 0.13 * y * y), y * (0.03 + t * 0.245), 0.014 * y);
}
shape.computeVertexNormals();
const skin = new T.MeshStandardMaterial({
  side: T.DoubleSide,
  roughness: 0.51,
});
skin.onBeforeCompile = (s) => {
  s.uniforms.seconds = seconds;
  s.vertexShader =
    "uniform float seconds;\n" +
    s.vertexShader.replace(
      "#include <begin_vertex>",
      `
    #include <begin_vertex>
    float phase=instanceMatrix[3].x*3.6+instanceMatrix[3].y*2.3;
    transformed.z+=sin(phase+seconds*8.1-uv.x*1.8)*uv.x*uv.x*.21;
    transformed.y+=.016*sin(uv.x*7.-seconds*3.)*uv.x;
  `,
    );
};
export const tail = finishMould(shape, skin);
