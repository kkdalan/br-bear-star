import { Swimming } from "../animation/swimming";
import { seaLevel } from "../world/regions/lagoon/basin";
import { standardAbilities, type Abilities } from "./abilities";
import * as T from "three";
import { groundNormal, heightAt } from "../world/layout";
import { Eating } from "../animation/eating";
import { Pose } from "../animation/pose";
import { jumpSettings } from "../config/settings";
import { JumpMotion } from "../physics/jump";
import { move } from "../physics/move";
import type { Friend } from "./friends";
export class Actor {
  layer: import("../world/regions/types").Layer = "surface";
  swimming: Swimming;
  get submerged() {
    return this.layer === "underwater";
  }
  get afloat() {
    return (
      this.submerged ||
      (this.layer === "surface" &&
        !this.airborne &&
        heightAt(this.pos.x, this.pos.z) < seaLevel - 0.4)
    );
  }
  ground() {
    this.swimming.reset();
    this.flight = new JumpMotion();
    this.velocity.setScalar(0);
    this.sitting = false;
    this.wave = 0;
    this.eating.stop();
  }
  readonly abilities: Abilities;
  pose = new Pose();
  eating: Eating;
  velocity = new T.Vector3();
  private flight = new JumpMotion();
  wave = 0;
  sitting = false;
  shadow: T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial>;
  contacts: Actor["shadow"][];
  constructor(public model: Friend) {
    this.abilities = { ...standardAbilities, ...model.spec.abilities };
    this.eating = new Eating(model);
    this.swimming = new Swimming(model);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const c = canvas.getContext("2d")!,
      gradient = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#462c12aa");
    gradient.addColorStop(0.52, "#50341765");
    gradient.addColorStop(1, "#593a1100");
    c.fillStyle = gradient;
    c.fillRect(0, 0, 128, 128);
    this.shadow = new T.Mesh(
      new T.PlaneGeometry(1.71, 1.08),
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(canvas),
        transparent: true,
        depthWrite: false,
      }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    model.root.add(this.shadow);
    this.contacts = model.legs.map(() => {
      const shadow = this.shadow.clone();
      shadow.material = this.shadow.material.clone();
      shadow.scale.set(0.46, 0.65, 1);
      model.root.add(shadow);
      return shadow;
    });
  }
  get pos() {
    return this.model.root.position;
  }
  get h() {
    return this.flight.height;
  }
  get up() {
    return this.flight.speed;
  }
  get airborne() {
    return this.flight.airborne;
  }
  jump() {
    this.eating.stop();
    const normal = groundNormal(this.pos.x, this.pos.z);
    this.flight.launch(
      -normal.dot(this.velocity) / normal.y,
      this.abilities.takeoff,
    );
  }
  tick(t: number, dt: number, dir?: T.Vector3, others?: readonly T.Vector3[]) {
    if (dir) {
      if (this.afloat)
        dir.clampLength(
          0,
          dir.length() > this.abilities.walk + 0.01
            ? this.abilities.fastSwim
            : this.abilities.swim,
        );
      const response = !this.flight.airborne
        ? 11
        : dir.lengthSq() > 0
          ? jumpSettings.airSteering
          : jumpSettings.airDrag;
      this.velocity.lerp(dir, 1 - Math.exp(-dt * response));
    }
    const speed = this.velocity.length();
    const root = this.model.root;
    if (speed > 0.14) {
      const d = Math.atan2(this.velocity.x, this.velocity.z) - root.rotation.y;
      root.rotation.y +=
        Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-dt * 14));
    }
    const previousY = this.pos.y;
    if (dir) move(this.pos, this.velocity.clone().multiplyScalar(dt), others);
    const floor = heightAt(this.pos.x, this.pos.z);
    const impact = this.flight.step(dt, previousY, floor);
    const water = this.afloat;
    if (water) {
      this.sitting = false;
      if (this.eating.kind) this.eating.stop();
    }
    this.pos.y =
      floor + this.h + (this.submerged ? this.swimming.float(dt) : 0);
    this.shadow.visible = !water;
    if (impact > 0) this.pose.stuffing.land(impact);
    const normal = groundNormal(this.pos.x, this.pos.z).applyAxisAngle(
      new T.Vector3(0, 1, 0),
      -root.rotation.y,
    );
    this.shadow.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), normal);
    const localHeight = this.h / root.scale.y;
    this.shadow.position.y = 0.009 - localHeight;
    this.shadow.material.opacity = 0.85 / (1 + 1.35 * this.h);
    this.wave -= dt;
    this.pose.update(
      this.model,
      t,
      dt,
      speed,
      this.sitting && !this.flight.airborne,
      this.wave > 0,
      this.h,
      this.up,
    );
    this.eating.update(dt);
    this.swimming.pose(t, dt, speed, water, this.submerged, this.wave > 0);
    this.model.body.updateMatrix();
    this.model.legs.forEach((leg, i) => {
      const contact = this.contacts[i];
      contact.visible = !water;
      leg.updateMatrix();
      contact.position
        .set(0, -0.216, 0.027)
        .applyMatrix4(leg.matrix)
        .applyMatrix4(this.model.body.matrix);
      contact.material.opacity = Math.max(
        0,
        0.75 - (Math.max(0, contact.position.y - 0.26) + this.h) * 3,
      );
      contact.quaternion.copy(this.shadow.quaternion);
      const { x, z } = contact.position;
      contact.position.y =
        0.012 - localHeight - (normal.x * x + normal.z * z) / normal.y;
    });
    return impact;
  }
}
