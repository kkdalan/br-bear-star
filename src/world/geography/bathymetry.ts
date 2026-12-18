import { MathUtils } from "three";
import { bounds, centres, seaRoutes } from "./plan";
import { index, sample, stride, roadAt } from "./field";
import { offshoreRocks, shoreAt, shoreGrid } from "./seaMarks";
import { channelProfile } from "../regions/lagoon/channels";
import { coveProfile, seaLevel } from "../regions/lagoon/basin";

const { smoothstep: fade, lerp } = MathUtils;
const { west, east, north, south } = bounds;
export const shoreWidth = 2.4;

// The sheltered valley opens into the estuary between the two capes.
export function inlandWater(x: number, z: number) {
  return (
    (1 - fade(Math.abs(x + 61), 37, 63)) *
    fade(-z, 45, 92) *
    (1 - fade(-z, 298, 315))
  );
}

// Broken headlands alternate with recessed beaches. Keep bridges, harbour
// aprons, village paths and the shell beaches free of raised ledges.
export function rockCoast(x: number, z: number) {
  if (z > 81 || (x > 205 && z > 0) || roadAt(x, z) < 4) return 0;
  const exposed = Math.max(
    fade(-x, 185, 290),
    fade(-z, 155, 300),
    fade(x, 95, 210),
    fade(-z, 25, 58) * fade(Math.abs(x), 24, 54),
  );
  if (!exposed) return 0;
  const fractures =
    Math.sin(x * 0.117 + z * 0.072) +
    0.63 * Math.cos(x * 0.067 - z * 0.176) +
    0.28 * Math.sin(z * 0.56 + x * 0.21);
  let weight =
    exposed *
    fade(fractures, -1.22, 0.21) *
    fade(roadAt(x, z), 4, 10) *
    (1 - 0.76 * inlandWater(x, z));
  for (const { from, to } of seaRoutes)
    for (const port of [from, to])
      weight *= fade(Math.hypot(x - port.at[0], z - port.at[1]), 10, 22);
  return weight * (1 - fade(z, 46, 81));
}
export function ledgeRise(x: number, z: number, d: number) {
  if (d <= 0 || d >= 17) return 0;
  const weight = rockCoast(x, z);
  if (!weight) return 0;
  const joint =
    0.7 * Math.sin(x * 0.68 - z * 0.32) + 0.45 * Math.sin(z * 0.82 + x * 0.3);
  const band = d + joint;
  const bench =
    0.52 * fade(band, 0.4, 1.8) +
    1.08 * fade(band, 3, 4.4) +
    1.24 * fade(band, 5.8, 8.2);
  return weight * bench * fade(d, 0, 1) * (1 - fade(d, 9, 17));
}

// Extend the narrow signed shoreline band to the continental shelf. Two
// distance sweeps also join overlapping offshore sandbanks without seams.
function survey() {
  const depth = Float32Array.from(shoreGrid, (d) =>
    d < -7 ? 112 : Math.max(0, -d),
  );
  for (const sign of [1, -1]) {
    const row = stride * sign;
    for (
      let z = sign > 0 ? north : south;
      z >= north && z <= south;
      z += sign
    ) {
      for (let x = sign > 0 ? west : east; x >= west && x <= east; x += sign) {
        const k = index(x, z);
        if (depth[k] <= 7) continue;
        let d = depth[k];
        if (x !== (sign > 0 ? west : east))
          d = Math.min(d, depth[k - sign] + 1);
        if (z !== (sign > 0 ? north : south)) {
          d = Math.min(d, depth[k - row] + 1);
          if (x > west) d = Math.min(d, depth[k - row - 1] + Math.SQRT2);
          if (x < east) d = Math.min(d, depth[k - row + 1] + Math.SQRT2);
        }
        depth[k] = d;
      }
    }
  }
  for (let z = north; z <= south; z++)
    for (let x = west, k = index(west, z); x <= east; x++, k++) {
      const d = depth[k];
      if (d === 0) continue;
      const bank = 0.34 * fade(d, 0, shoreWidth);
      if (d <= shoreWidth) {
        depth[k] = bank;
        continue;
      }
      const ribs =
        Math.sin(0.106 * x + 0.049 * z + Math.cos(z * 0.092)) *
        Math.cos(z * 0.118 - 0.044 * x);
      const channels =
        0.63 * Math.sin(x * 0.035 + z * 0.08) +
        0.37 * Math.cos(x * 0.071 - z * 0.025);
      const shelf = 1.72 + 0.18 * ribs;
      const beach = lerp(bank, shelf, fade(d, shoreWidth, 6.6));
      const offshore =
        (0.29 * d + 7 * fade(d, 22, 68)) * (1 + 0.16 * channels) + 1.24 * ribs;
      const basinDepth =
        1.6 + 0.64 * channels + 0.39 * ribs + 6.8 * fade(d, 7, 23);
      depth[k] =
        beach +
        fade(d, 4.5, 12) * lerp(offshore, basinDepth, inlandWater(x, z));
    }
  // Submerged toes of reefs break up the shelf around the stacks.
  for (const rock of offshoreRocks) {
    const reach = rock.r * 2.5 + 4;
    for (
      let z = Math.max(north, Math.floor(rock.z - reach));
      z <= Math.min(south, rock.z + reach);
      z++
    )
      for (
        let x = Math.max(west, Math.floor(rock.x - reach));
        x <= Math.min(east, rock.x + reach);
        x++
      ) {
        const k = index(x, z);
        const rise =
          1 - fade(Math.hypot(x - rock.x, z - rock.z), rock.r * 0.58, reach);
        depth[k] -=
          rise *
          Math.min(0.7 * depth[k], Math.max(0, depth[k] - 1.7), rock.r * 1.1);
      }
  }
  // Limit submarine scarps where a rock toe meets the deep channel.
  for (const sign of [1, -1]) {
    for (
      let z = sign > 0 ? north : south;
      z >= north && z <= south;
      z += sign
    ) {
      for (let x = sign > 0 ? west : east; x >= west && x <= east; x += sign) {
        const k = index(x, z);
        if (depth[k] < 2) continue;
        if (x !== (sign > 0 ? west : east))
          depth[k] = Math.min(depth[k], depth[k - sign] + 0.89);
        if (z !== (sign > 0 ? north : south))
          depth[k] = Math.min(depth[k], depth[k - sign * stride] + 0.89);
      }
    }
  }
  return depth;
}
const depths = survey();
export function waterDepth(x: number, z: number) {
  const u = MathUtils.clamp(x, west, east - 0.001),
    v = MathUtils.clamp(z, north, south - 0.001);
  const depth = sample(depths, u, v, 0);
  if (x === u && z === v) return depth;
  const ocean =
    34 +
    3 * Math.sin(x * 0.056 + z * 0.082) +
    1.6 * Math.cos(x * 0.17 - z * 0.06);
  return lerp(depth, ocean, fade(Math.hypot(x - u, z - v), 0, 70));
}
// Both sheltered channels are cut inside the original coast outlines.
export function poolAt(x: number, z: number) {
  const u = x - centres.lagoon[0],
    v = z - centres.lagoon[1];
  if (Math.abs(u) < 32 && Math.abs(v) < 27) {
    const pool = coveProfile(u, v);
    // Merge the outlet into the main bay where the local plan ends.
    pool.bank = Math.max(pool.bank, u - 21);
    pool.floor *= 1 - fade(u, 18, 24);
    return pool;
  }
  const a = x - centres.shoals[0],
    b = z - centres.shoals[1];
  if (Math.abs(a) < 48 && Math.abs(b) < 46) return channelProfile(a, b);
}
export function diveDepth(x: number, z: number) {
  const pool = poolAt(x, z);
  const bank = Math.min(shoreAt(x, z), pool?.bank ?? Infinity);
  const d = Math.max(waterDepth(x, z), seaLevel - (pool?.floor ?? 0));
  // Leave room to turn while submerged. Continue the banks up to the
  // waterline beyond the swimming limit so narrow rivers have visible sides.
  const column = 3.4 + 0.32 * d + 0.68 * Math.max(0, d - 5);
  return column - 3.4 * fade(bank, -1.2, 2.8) - 2.5 * fade(bank, 2.8, 8);
}
