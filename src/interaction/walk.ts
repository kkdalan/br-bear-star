import { Camera, Scene, Vector3 } from "three";
import type { Actor } from "../characters/controller";
import { pathTo } from "../physics/path";
import { cloudRoute } from "../physics/clouds";
import { destination } from "../ui/destination";

export class AutoWalk {
  private route: Vector3[] = [];
  private toCloud = false;
  private marker: ReturnType<typeof destination>;
  constructor(scene: Scene) {
    this.marker = destination(scene);
  }
  get waypoint() {
    return this.route[0];
  }
  get target() {
    return this.route.at(-1);
  }
  start(
    actor: Actor,
    point: Vector3,
    others: readonly Vector3[],
    cloud = false,
  ) {
    if (actor.guard.held) return;
    this.toCloud = cloud;
    this.route =
      actor.onCloud || cloud
        ? cloudRoute(actor.pos, actor.onCloud, point, cloud, others)
        : pathTo(actor.pos, point, others);
    if (this.target) this.marker.show(this.target, cloud);
    else this.cancel();
  }
  cancel() {
    this.route.length = 0;
    this.marker.hide();
  }
  steer(
    actor: Actor,
    dir: Vector3,
    time: number,
    camera: Camera,
    cloudOpen: boolean,
  ) {
    if (!this.target) return;
    if (
      dir.lengthSq() > 0.001 ||
      (this.toCloud && !actor.onCloud && !cloudOpen)
    ) {
      this.cancel();
      return;
    }
    this.marker.update(time, camera);
    while (this.route.length) {
      const next = this.route[0];
      dir.set(next.x - actor.pos.x, 0, next.z - actor.pos.z);
      const distance = dir.length();
      const last = this.route.length === 1;
      if (distance > (last ? 0.035 : 0.16)) {
        // Ease out against the movement controller's existing inertia.
        dir.setLength(
          Math.min(actor.abilities.run, distance * (last ? 4 : 8)),
        );
        return;
      }
      if (last) {
        actor.pos.x = next.x;
        actor.pos.z = next.z;
        actor.velocity.setScalar(0);
        dir.setScalar(0);
        this.cancel();
        return;
      }
      this.route.shift();
    }
  }
}
