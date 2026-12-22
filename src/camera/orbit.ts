import { court, yard } from "../world/royalRoad";
import { guardian, gateClosed, chapter } from "../world/chapter";
import { gateSlope } from "../render/constellations";
import { seaLevel } from "../world/regions/lagoon/basin";
import { trail } from "../world/regions/heaven/route";
import { seaCentreZ } from "../world/regions/heaven/overlook";
import { activeLayer, walkerRegion } from "../world/archipelago/regions";
import * as T from "three";
import { wheelSpeed } from "../config/preferences";
import { view, worldScale } from "../config/settings";
import { cottages, town, heightAt } from "../world/layout";
import { pines } from "../world/regions";

import { woodlandPacks } from "../world/habitats";
const spiritSites = woodlandPacks.flatMap((pack) =>
  pack.kind === "wood" ? pack.sites : [],
);
const skylines = [town, ...cottages];
export class Orbit {
  camera = new T.PerspectiveCamera(31, 1, 0.05, 440);
  center = new T.Vector3(0, 1.47, 0);
  yaw = 0;
  pitch = 0.131;
  zoom = 1;
  distance = view.distance;
  readonly groupWidth = 4.8;
  private lift = 0;
  private jumping = false;
  get scenic() {
    return this.pitch < -0.14 || this.pitch > 1.01;
  }
  private skylineTilt = 0;
  cancelDrag: () => void;
  constructor(el: HTMLElement) {
    const points = new Map<number, [number, number]>();
    this.cancelDrag = () => {
      for (const id of points.keys())
        if (el.hasPointerCapture(id)) el.releasePointerCapture(id);
      points.clear();
    };
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      points.set(e.pointerId, [e.clientX, e.clientY]);
    };
    el.onlostpointercapture = (e) => points.delete(e.pointerId);
    el.onpointermove = (e) => {
      const p = points.get(e.pointerId);
      if (!p) return;
      if (points.size === 1) {
        this.yaw -= (e.clientX - p[0]) * 0.006;
        this.pitch = T.MathUtils.clamp(
          this.pitch + (e.clientY - p[1]) * 0.004,
          -1.32,
          1.58,
        );
      } else {
        const q = [...points.values()].find((v) => v !== p)!;
        this.scale(
          Math.hypot(e.clientX - q[0], e.clientY - q[1]) /
            Math.max(1, Math.hypot(p[0] - q[0], p[1] - q[1])),
        );
      }
      points.set(e.pointerId, [e.clientX, e.clientY]);
    };
    el.onwheel = (e) => {
      e.preventDefault();
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1;
      this.scale(Math.exp(-e.deltaY * unit * wheelSpeed() * 0.001));
    };
  }
  scale(f: number) {
    this.zoom = T.MathUtils.clamp(this.zoom * f, view.minZoom, view.maxZoom);
  }
  followRoute(direction: T.Vector3, dt: number) {
    // The orbit offset points back from the hero. Take the short turn across ±π.
    const delta = Math.atan2(-direction.x, -direction.z) - this.yaw;
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
    this.yaw += T.MathUtils.damp(0, turn, 7, dt);
    this.pitch = T.MathUtils.damp(this.pitch, 0.24, 5, dt);
  }
  private launch?: {
    view: T.Spherical;
    rotation: T.Quaternion;
    zoom: number;
  };
  followAscent(focus: T.Vector3, offset: T.Vector3, progress: number) {
    const cam = this.camera;
    this.center.copy(focus);
    this.center.y += 1.5;
    // Start from the actual last view on the meadow, including manual zoom.
    // Use flight time so the pullback continues as vertical speed eases off.
    const start = (this.launch ??= {
      view: new T.Spherical().setFromVector3(
        cam.position.clone().sub(this.center).add(offset),
      ),
      rotation: cam.quaternion.clone(),
      zoom: cam.zoom,
    });
    const k = T.MathUtils.smoothstep(progress, 0, 1);
    const distance = start.view.radius + 24 * k;
    // Finish beneath the plush, aligned with the landing star. Separate
    // their sight lines by the same fraction of the frame on any screen.
    const reveal = T.MathUtils.smoothstep(progress, 0.25, 0.7);
    const half = Math.tan(T.MathUtils.degToRad(cam.fov / 2));
    cam.zoom = T.MathUtils.lerp(
      start.zoom,
      Math.min(start.zoom * 0.81, half / 0.46),
      k,
    );
    const framing = Math.atan((0.54 * half) / cam.zoom);
    const azimuth = Math.atan2(gateSlope.x, gateSlope.y);
    const turn = azimuth - start.view.theta;
    const yaw =
      start.view.theta + Math.atan2(Math.sin(turn), Math.cos(turn)) * reveal;
    const endPhi = Math.PI + Math.atan(gateSlope.length()) - 2 * framing;
    cam.position.setFromSphericalCoords(
      distance,
      T.MathUtils.lerp(start.view.phi, endPhi, reveal),
      yaw,
    );
    // Leave the bends visible before settling on the final two subjects.
    cam.position.x -= offset.x * 0.38 * (1 - reveal);
    cam.position.z -= offset.z * 0.38 * (1 - reveal);
    cam.position.setLength(distance).add(this.center);
    cam.lookAt(this.center);
    cam.rotateX(framing * reveal);
    cam.quaternion.slerp(
      start.rotation,
      1 - T.MathUtils.smoothstep(progress, 0, 0.32),
    );
    cam.updateProjectionMatrix();
  }
  update(
    target: T.Vector3,
    dt: number,
    sitting: boolean,
    clearance: number,
    onCloud = false,
    cloudOpen = false,
    flying = false,
  ) {
    this.launch = undefined;
    const cam = this.camera;
    // At street level keep the plush centred. Frame the skyline on the wide orbit.
    const wide =
      1 - T.MathUtils.smoothstep(this.zoom, view.overviewStart, view.wideStart);
    // Release landmark framing for a free, high overview beyond the scenic orbit.
    const overview =
      1 - T.MathUtils.smoothstep(this.zoom, view.minZoom, view.overviewStart);
    const portrait = T.MathUtils.smoothstep(this.zoom, 2.1, view.maxZoom);
    // Pull back on approach so the crown and ground warnings fit together.
    const arena =
      activeLayer === "surface" &&
      (gateClosed() || chapter.collapse > 0) &&
      !flying &&
      !onCloud
        ? (1 -
            T.MathUtils.smoothstep(
              Math.hypot(target.x - guardian.x, target.z - guardian.z),
              10,
              20,
            )) *
          (1 - T.MathUtils.smoothstep(this.zoom, 1, 1.8))
        : 0;
    const grove =
      activeLayer === "surface" && chapter.step >= 5 && !flying && !onCloud
        ? (1 -
            T.MathUtils.smoothstep(
              spiritSites.reduce(
                (nearest, [x, z]) =>
                  Math.min(nearest, Math.hypot(target.x - x, target.z - z)),
                Infinity,
              ),
              7,
              12,
            )) *
          (1 - T.MathUtils.smoothstep(this.zoom, 1, 1.8))
        : 0;
    const site =
      chapter.step >= 8 && chapter.step <= 13
        ? court
        : chapter.step >= 14 && chapter.step <= 18
          ? yard
          : undefined;
    const lift =
      site && activeLayer === "surface" && !onCloud && !flying
        ? (site === court ? 1.06 : 0.8) *
          (1 -
            T.MathUtils.smoothstep(
              Math.hypot(target.x - site.x, target.z - site.z),
              8,
              15,
            )) *
          (1 - T.MathUtils.smoothstep(this.zoom, 1, 1.8))
        : 0;
    const focusHeight =
      view.focusHeight +
      (sitting ? 0 : 0.34 * portrait) +
      Math.max(arena * 4.9, grove * 2.54) +
      lift;
    const skyline =
      activeLayer !== "surface"
        ? 0
        : wide *
          (1 -
            T.MathUtils.smoothstep(
              skylines.reduce(
                (d, s) =>
                  Math.min(d, Math.hypot(target.x - s.x, target.z - s.z)),
                Infinity,
              ),
              6,
              12,
            )) *
          2.28;
    // Leave room for a small hop without bobbing. On a downhill leap, track
    // the plush instead of dropping the camera with the ground underneath it.
    const headroom = 0.24 * (1 - T.MathUtils.smoothstep(this.zoom, 1, 1.6));
    const rise = Math.max(0, clearance - headroom);
    const floor = heightAt(target.x, target.z, onCloud);
    // Follow the swimmer at the waterline instead of sinking with the seabed.
    const focusY = flying
      ? target.y + focusHeight + skyline
      : (activeLayer === "surface" ? Math.max(floor, seaLevel - 0.75) : floor) +
        (sitting && !clearance ? 1.17 * worldScale : focusHeight) +
        skyline +
        rise;
    this.center.lerp(
      new T.Vector3(target.x, focusY, target.z),
      1 - Math.exp(-dt * (flying ? 13 : 6)),
    );
    // Keep a high jump in frame without changing horizontal tracking.
    if ((clearance > 0 || this.jumping) && !flying)
      this.center.y = T.MathUtils.clamp(
        this.center.y,
        focusY - 0.35,
        focusY + 0.3,
      );
    this.jumping = clearance > 0 && !flying;
    // Catch a fast downhill landing without speeding up horizontal tracking.
    if (clearance > 0 && this.center.y > focusY)
      this.center.y = T.MathUtils.damp(
        this.center.y,
        focusY,
        flying ? 12 : 6,
        dt,
      );
    this.center.y = Math.max(
      this.center.y,
      heightAt(this.center.x, this.center.z, onCloud) + 0.92 * worldScale,
    );
    // Lift the camera over the roofs only beyond the original orbit range.
    const biome = walkerRegion(activeLayer, target.x, target.z)?.biome;
    this.lift = T.MathUtils.damp(
      this.lift,
      T.MathUtils.lerp(
        wide * view.wideLift * (biome ? 0.34 : 1),
        0.97,
        overview,
      ),
      9,
      dt,
    );
    // Looking away, pitching overhead or zooming close restores free orbit.
    const ramp = T.MathUtils.smoothstep;
    const focus = biome
      ? (1 - overview) *
        (1 - ramp(this.zoom, 0.59, 1.08)) *
        (1 - ramp(this.pitch, 0.43, 0.97))
      : 0;
    // Look along the cloud bank as it first comes into view. Manual
    // tilting, turning away or zooming in releases the scenic framing.
    const toFoot = Math.hypot(
      target.x - pines.x - trail.approachX,
      target.z - pines.z - trail.approachStart,
    );
    const cloudView =
      activeLayer === "surface" && (onCloud || cloudOpen)
        ? (1 - overview) *
          (onCloud ? 1 : 1 - ramp(toFoot, 4, 11)) *
          ramp(Math.cos(this.yaw), 0.25, 0.9) *
          (1 - ramp(this.pitch, 0.18, 0.68)) *
          (1 - ramp(this.zoom, 0.97, 1.38))
        : 0;
    const tilt =
      biome === "cloud"
        ? (0.256 + 0.04 * ramp(target.z, 5, 29)) *
          ramp(Math.cos(this.yaw), -0.55, 0.72)
        : biome === "cosmos"
          ? 0.099
          : biome === "lagoon"
            ? 0.077
            : biome === "snow"
              ? 0.23
              : biome === "ocean"
                ? 0.16
                : biome === "lava"
                  ? 0.46
                  : 0.195;
    this.skylineTilt = T.MathUtils.damp(
      this.skylineTilt,
      tilt * focus + 0.329 * cloudView,
      6,
      dt,
    );
    const lookUp = ramp(-this.pitch, 0.035, 1.32);
    const lookDown = ramp(this.pitch, 1.03, 1.58);
    const panorama =
      activeLayer === "sky"
        ? ramp(target.y, trail.rise - 10, trail.rise) *
          ramp(this.pitch, 0.76, 1.58)
        : 0;
    // A turn must not reframe the scene. Only explicit zoom changes the
    // orbit radius. Return to the standard lens after a scripted view.
    if (cam.zoom !== 1) {
      cam.zoom = 1;
      cam.updateProjectionMatrix();
    }
    const pitch = T.MathUtils.clamp(this.pitch + this.lift, -0.035, 1.14);
    const offset = new T.Vector3().setFromSphericalCoords(
      1,
      Math.PI / 2 - pitch,
      this.yaw,
    );
    const fit =
      this.groupWidth /
      (2 * cam.aspect * Math.tan(T.MathUtils.degToRad(cam.fov / 2)));
    const dist =
      Math.max(view.distance + Math.max(arena * 20, grove * 10.3), fit) /
      this.zoom;
    this.distance = T.MathUtils.damp(this.distance, dist, 9, dt);
    cam.position.copy(this.center).addScaledVector(offset, this.distance);
    // Keep the line of sight clear when looking uphill from the foot of the slope.
    const p = cam.position;
    const samples = Math.max(16, Math.ceil(this.distance / 1.5));
    for (let i = 1; i <= samples; i++) {
      const t = i / samples;
      const x = T.MathUtils.lerp(this.center.x, p.x, t),
        z = T.MathUtils.lerp(this.center.z, p.z, t);
      const floor = heightAt(x, z) + 0.56;
      p.y = Math.max(p.y, this.center.y + (floor - this.center.y) / t);
    }
    // A raised eye on a hillside still orbits at the same distance.
    p.sub(this.center).setLength(this.distance).add(this.center);
    cam.lookAt(
      this.center.x,
      this.center.y + this.distance * this.skylineTilt,
      this.center.z,
    );
    // Beyond the comfortable orbit, turn the lens in place. This allows a
    // zenith view without moving the eye through the ground or the plush.
    if (lookUp || lookDown || panorama) {
      const angle = lookUp ? 1.565 : -1.565;
      const rotation = new T.Quaternion().setFromEuler(
        new T.Euler(angle, this.yaw, 0, "YXZ"),
      );
      cam.quaternion.slerp(rotation, Math.max(lookUp, lookDown, panorama));
      if (lookUp) {
        // Let the lens clear the roof behind the player when looking skyward.
        p.lerp(
          new T.Vector3(
            this.center.x,
            this.center.y + 1.76 * worldScale,
            this.center.z,
          ),
          ramp(lookUp, 0.46, 1),
        );
      }
      if (panorama) {
        // Rise past the dome before gliding over the north balustrade.
        const w = ramp(panorama, 0.22, 1);
        cam.position.lerp(new T.Vector3(0, trail.rise + 12, seaCentreZ - 8), w);
        cam.position.y += Math.sin(panorama * Math.PI) * 17;
      }
    }
  }
}
