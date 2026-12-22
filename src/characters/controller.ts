import {
  upperY,
  upstairsAt,
  galleryCeiling,
  walkGallery,
} from "../world/regions/crown/upperFloor";
import { ratingBonus } from "../world/chapter";
import { bedX, bedZ, byBed, type BedSite } from "../world/buildings/bed";
import { ceiling, shopAt } from "../world/buildings/dimensions";
import { audio } from "../audio/gameAudio";
import { BedEntry, sleepSigns, breathSeconds } from "../animation/sleep";
import { guard } from "../combat/defense/guard";
import { dodge } from "../combat/defense/dodge";
import { combatController } from "../combat/core/combatController";
import type { HitTest } from "../combat/core/types";
import { Supplies } from "../items/supplies";
import { MagicFlight } from "../physics/magicFlight";
import { Vitals, energyFor, flightCost, type RestPose } from "./vitals";
import { bankPin, followBend, keepOnBank, onBank } from "../physics/clouds";
import { StarCurrent } from "../physics/starlight";
import { Swimming } from "../animation/swimming";
import { seaLevel } from "../world/regions/lagoon/basin";
import { flightLearned, standardAbilities, type Abilities } from "./abilities";
import * as T from "three";
import { groundNormal, heightAt } from "../world/layout";
import { Eating } from "../animation/eating";
import { Pose } from "../animation/pose";
import { jumpSettings, timeSettings } from "../config/settings";
import { JumpMotion } from "../physics/jump";
import { move, free } from "../physics/move";
import { foot } from "./feet";
import type { Friend } from "./friends";
import { Wallet } from "./wallet";
export class Actor {
  nickname?: string;
  get name() {
    return this.nickname || this.model.spec.name;
  }
  readonly wallet = new Wallet();
  diningEnergy?: number;
  upstairs = false;
  readonly guard = guard();
  readonly dodge = dodge();
  readonly combat: ReturnType<typeof combatController>;
  readonly supplies = new Supplies();
  readonly vitals = new Vitals();
  private jumpStartY?: number;
  magic?: MagicFlight;
  takeOff() {
    if (
      this.upstairs ||
      !flightLearned() ||
      this.magic ||
      this.submerged ||
      this.onCloud ||
      !this.vitals.spendMana(flightCost.start)
    )
      return false;
    this.combat.cancel();
    this.eating.stop();
    this.wave = 0;
    this.sitting = false;
    this.jumpStartY = undefined;
    this.flight = new JumpMotion();
    this.swimming.reset(false);
    this.magic = new MagicFlight(this.pos);
    return true;
  }
  layer: import("../world/regions/types").Layer = "surface";
  onCloud = false;
  swimming: Swimming;
  // If an obstruction displaced a crossing, retrace it from the landing.
  waterReturn?: [number, number, number, number];
  get submerged() {
    return this.layer === "underwater";
  }
  get afloat() {
    return (
      this.submerged ||
      (this.layer === "surface" &&
        !this.onCloud &&
        !this.upstairs &&
        !this.airborne &&
        heightAt(this.pos.x, this.pos.z) < seaLevel - 0.4)
    );
  }
  current = new StarCurrent();
  ground() {
    this.upstairs = false;
    this.guard.release();
    this.dodge.cancel();
    this.combat.cancel();
    this.magic = undefined;
    this.jumpStartY = undefined;
    this.current.reset();
    this.swimming.reset(this.submerged);
    this.flight = new JumpMotion();
    this.velocity.setScalar(0);
    this.sitting = false;
    this.wave = 0;
    this.eating.stop();
  }
  private readonly baseAbilities: Abilities;
  private readonly royalAbilities: Abilities;
  get abilities() {
    return ratingBonus() ? this.royalAbilities : this.baseAbilities;
  }
  get ratings() {
    const scores = { ...this.model.spec.ratings };
    for (const key of Object.keys(scores) as (keyof typeof scores)[])
      scores[key] = Math.min(100, scores[key] + ratingBonus());
    return scores;
  }
  pose = new Pose();
  eating: Eating;
  velocity = new T.Vector3();
  private flight = new JumpMotion();
  wave = 0;
  restPose: RestPose = "standing";
  sleepTime = 0;
  bed?: BedSite;
  entry?: BedEntry;
  sleepInBed(home: BedSite) {
    if (
      this.layer !== "surface" ||
      this.airborne ||
      this.afloat ||
      this.eating.kind ||
      !byBed(home, this.pos.x, this.pos.z)
    )
      return;
    this.bed = home;
    this.entry = new BedEntry(
      this.pos.x - home.x - bedX,
      this.pos.z - home.z - bedZ,
      this.model.root.rotation.y,
    );
    this.wave = 0;
    this.restPose = "sleeping";
    this.sleepTime = 0;
    this.velocity.setScalar(0);
    this.signs ??= sleepSigns(this.model);
  }
  private signs?: ReturnType<typeof sleepSigns>;
  get sleeping() {
    return this.restPose === "sleeping";
  }
  get sitting() {
    return this.restPose !== "standing";
  }
  set sitting(value: boolean) {
    if (this.bed) {
      this.bed = undefined;
      this.entry = undefined;
      this.model.body.position.x = 0;
    }
    this.restPose = value ? "sitting" : "standing";
  }
  advanceSleep(seconds: number) {
    if (!this.sleeping || !this.entry) return;
    seconds = this.entry.advance(seconds);
    if (this.entry.waking) {
      if (this.entry.elapsed === 0) this.sitting = false;
      return;
    }
    if (seconds <= 0) return;
    const limit = timeSettings.maxSleepMinutes / timeSettings.minutesPerSecond;
    const next = Math.min(limit, this.sleepTime + seconds);
    this.vitals.tick(next - this.sleepTime, true, "sleeping");
    this.sleepTime = next;
    if (next >= limit) this.entry.wake();
  }
  cycleRest() {
    if (this.entry) {
      this.entry.wake();
      return;
    }
    if (this.airborne || this.afloat) return;
    if (this.restPose === "sitting" && !this.eating.kind) {
      this.wave = 0;
      this.restPose = "lying";
    } else this.sitting = !this.sitting;
  }
  shadow: T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial>;
  contacts: Actor["shadow"][];
  constructor(public model: Friend) {
    this.baseAbilities = { ...standardAbilities, ...model.spec.abilities };
    const { walk, run } = this.baseAbilities;
    this.royalAbilities = {
      ...this.baseAbilities,
      walk: walk * 1.05,
      run: run * 1.05,
    };
    this.combat = combatController(model, this.vitals, this.supplies);
    this.eating = new Eating(model);
    this.swimming = new Swimming(model);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const c = canvas.getContext("2d")!,
      gradient = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#181115f2");
    gradient.addColorStop(0.52, "#26162197");
    gradient.addColorStop(1, "#593a1100");
    c.fillStyle = gradient;
    c.fillRect(0, 0, 128, 128);
    this.shadow = new T.Mesh(
      new T.PlaneGeometry(1.96, 1.36),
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
      shadow.scale.set(0.52, 0.74, 1);
      model.root.add(shadow);
      return shadow;
    });
  }
  get pos() {
    return this.model.root.position;
  }
  get mapPosition() {
    return this.onCloud ? bankPin(this.pos) : this.pos;
  }
  get h() {
    return this.magic?.height ?? this.flight.height;
  }
  get up() {
    return this.magic?.speed ?? this.flight.speed;
  }
  get airborne() {
    return !!this.magic || this.flight.airborne;
  }
  jump() {
    if (this.magic || this.afloat) return false;
    if (this.flight.airborne)
      return this.flight.jumpAgain(this.abilities.takeoff);
    this.combat.cancel();
    // Only the terrain drop counts toward fall damage.
    this.jumpStartY = this.pos.y;
    this.eating.stop();
    const normal = this.upstairs
      ? new T.Vector3(0, 1, 0)
      : groundNormal(this.pos.x, this.pos.z, this.onCloud);
    this.flight.launch(
      -normal.dot(this.velocity) / normal.y,
      this.abilities.takeoff,
    );
    return true;
  }
  tick(
    t: number,
    dt: number,
    dir?: T.Vector3,
    others?: readonly T.Vector3[],
    waypoint?: T.Vector3,
    cloudOpen = false,
    vertical = 0,
    hitTest?: HitTest,
  ) {
    if (dir) {
      if (this.magic) {
        // Keep the original 11.1 m/s flight ceiling independent of running speed.
        dir.multiplyScalar(11.1 / standardAbilities.run);
        if (this.magic.landing) dir.setScalar(0);
      }
      if (!this.magic && !waypoint && (this.onCloud || this.layer === "sky"))
        followBend(this.pos, dir, this.onCloud);
      if (this.afloat) {
        const { walk, run, swim, fastSwim } = this.abilities;
        const pace = T.MathUtils.clamp(
          T.MathUtils.inverseLerp(walk, run, dir.length()),
          0,
          1,
        );
        dir.clampLength(0, T.MathUtils.lerp(swim, fastSwim, pace));
      }
      const response = !this.flight.airborne
        ? 11
        : dir.lengthSq() > 0
          ? jumpSettings.airSteering
          : jumpSettings.airDrag;
      this.velocity.lerp(dir, 1 - Math.exp(-dt * response));
    }
    const speed = this.velocity.length();
    const root = this.model.root;
    if (speed > 0.14 && !this.guard.held) {
      const d = Math.atan2(this.velocity.x, this.velocity.z) - root.rotation.y;
      root.rotation.y +=
        Math.atan2(Math.sin(d), Math.cos(d)) * (1 - Math.exp(-dt * 14));
    }
    const previousY = this.pos.y;
    if (this.magic) {
      this.current.reset();
      if (dir)
        this.magic.move(
          this.pos,
          this.velocity.clone().multiplyScalar(dt),
          others ?? [],
        );
      this.magic.steerLanding(this.pos, others ?? [], dt);
    } else if (dir) {
      const delta = this.velocity.clone().multiplyScalar(dt);
      // Extend only the airborne displacement, leaving landing speed unchanged.
      if (this.flight.airborne)
        delta.multiplyScalar(jumpSettings.horizontalBoost);
      if (this.layer === "stars" && !this.airborne)
        this.current.carry(this.pos, dir, delta, dt, waypoint);
      else this.current.reset();
      const walkway = this.onCloud ? keepOnBank(this.pos, delta) : undefined;
      if (this.upstairs) walkGallery(this.pos, delta, others ?? []);
      else
        move(
          this.pos,
          delta,
          others,
          walkway,
          this.flight.airborne ? previousY : undefined,
        );
      this.onCloud =
        this.layer === "surface" &&
        (this.onCloud || cloudOpen) &&
        onBank(this.pos, this.onCloud);
    } else this.current.reset();
    this.upstairs =
      this.layer === "surface" &&
      !this.onCloud &&
      upstairsAt(this.pos, this.upstairs);
    const floor = this.upstairs
      ? upperY
      : heightAt(this.pos.x, this.pos.z, this.onCloud);
    const sea =
      this.layer === "surface" && !this.onCloud && floor < seaLevel - 0.4;
    const base = sea
      ? Math.max(floor, seaLevel + this.swimming.altitude)
      : floor;
    let impact = 0;
    if (this.magic) {
      const clear = free(this.pos.x, this.pos.z, others ?? []);
      if (
        this.magic.step(
          dt,
          previousY,
          base,
          vertical,
          !!dir && dir.lengthSq() > 0.01,
          clear,
          this.vitals,
        )
      ) {
        this.magic = undefined;
        this.velocity.setScalar(0);
        vertical = 0;
      }
    } else {
      const charging = this.flight.charging;
      impact = this.flight.step(dt, previousY, floor);
      if (charging && !this.flight.charging) audio.airJump();
    }
    const water = this.afloat;
    if (this.jumpStartY !== undefined) {
      if (!this.airborne) {
        if (!water)
          this.vitals.land(
            this.jumpStartY - floor,
            this.model.wardrobe.current.body === "armor",
          );
        this.jumpStartY = undefined;
      }
    }
    if (water) {
      this.sitting = false;
      if (this.eating.kind) this.eating.stop();
    }
    this.pos.y = water
      ? this.swimming.float(dt, vertical, floor, this.submerged)
      : (this.magic ? base : floor) + this.h;
    this.shadow.visible = !water;
    if (impact > 0) this.pose.stuffing.land(impact);
    const normal = this.upstairs
      ? new T.Vector3(0, 1, 0)
      : groundNormal(this.pos.x, this.pos.z, this.onCloud).applyAxisAngle(
          new T.Vector3(0, 1, 0),
          -root.rotation.y,
        );
    this.shadow.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), normal);
    this.wave -= dt;
    if (
      (water || this.magic || !hitTest) &&
      (this.combat.busy || this.combat.step)
    )
      this.combat.cancel();
    this.combat.updatePetals(dt);
    this.combat.ranged.syncLoad();
    if (!this.combat.ownsPose)
      this.pose.update(
        this.model,
        t,
        dt,
        speed,
        this.sitting &&
          !this.flight.airborne &&
          (!this.entry || this.entry.elapsed > 0.35),
        this.wave > 0,
        this.h,
        this.up,
        !this.eating.kind && !water,
        !!this.magic,
        this.flight.crouch,
        this.restPose === "lying" || this.sleeping,
        this.entry?.lean,
      );
    if (hitTest && (this.combat.busy || this.combat.step))
      this.combat.update(dt, hitTest);
    if (
      !this.sleeping &&
      !this.combat.busy &&
      this.vitals.sp <= 50 &&
      !water &&
      !this.airborne
    ) {
      const pant = (this.vitals.sp <= 20 ? 0.029 : 0.012) * Math.sin(t * 7);
      this.model.body.position.y += pant;
      this.model.head.rotation.x += pant * 2;
    }
    this.dodge.update(this, dt, others ?? []);
    this.guard.update(this, dt);
    this.eating.update(dt);
    if (
      this.eating.kind &&
      this.eating.cue === "heart" &&
      (this.diningEnergy !== undefined || this.supplies.take(this.eating.kind))
    )
      this.vitals.replenish(
        "sp",
        this.diningEnergy ??
          energyFor(this.eating.kind, this.model.spec.snack.favorite),
      );
    this.swimming.pose(t, dt, speed, water, this.submerged, this.wave > 0);
    if (
      this.layer === "surface" &&
      !this.onCloud &&
      this.airborne &&
      (this.upstairs || (previousY < ceiling && shopAt(this.pos.x, this.pos.z)))
    ) {
      const roof = this.upstairs
        ? galleryCeiling(this.pos.x, this.pos.z)
        : ceiling;
      // Measure the animated ears and headwear in world space, including grown forms.
      const head = this.model.head;
      head.updateWorldMatrix(true, true);
      let top = this.pos.y;
      head.traverseVisible((node) => {
        if (!(node instanceof T.Mesh) || node.name === "plush-pile") return;
        const p = node.geometry.attributes.position,
          m = node.matrixWorld.elements;
        for (let i = 0; i < p.count; i++)
          top = Math.max(
            top,
            m[1] * p.getX(i) + m[5] * p.getY(i) + m[9] * p.getZ(i) + m[13],
          );
      });
      const motion = this.magic ?? this.flight;
      const excess = Math.min(
        motion.height,
        top + 0.023 + 0.07 * this.wallet.length - roof,
      );
      if (excess > 0) {
        motion.height -= excess;
        this.pos.y -= excess;
        const speed = motion.speed;
        if (this.magic) this.magic.stopRising();
        else if (speed > 0) motion.speed = -speed * 0.18;
        if (speed > 1.8) {
          this.pose.stuffing.land(speed);
          audio.ceiling();
        }
      }
    }
    const localHeight = this.h / root.scale.y;
    this.shadow.position.y = 0.009 - localHeight;
    this.shadow.material.opacity = 0.93 / (1 + 1.35 * this.h);
    const rest = this.pose.recline;
    this.shadow.scale.y = 1 + rest * 1.6;
    this.shadow.position.z = -0.24 * rest;
    const phase = (this.sleepTime / breathSeconds) % 1;
    if (this.entry?.settled) {
      const inhale = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
      this.model.torso.scale.z *= 1 + inhale * 0.063;
      this.model.head.rotation.x += inhale * 0.052;
    }
    if (this.entry) {
      this.entry.pose(this.model);
      this.shadow.visible = this.entry.elapsed < 0.24;
    }
    this.model.body.updateMatrix();
    this.signs?.(this.entry?.settled ? phase : undefined);
    this.model.legs.forEach((leg, i) => {
      const contact = this.contacts[i];
      contact.visible = !water && !this.bed;
      leg.updateMatrix();
      contact.position
        .set(0, -foot.drop, foot.forward)
        .applyMatrix4(leg.matrix)
        .applyMatrix4(this.model.body.matrix);
      contact.material.opacity = Math.max(
        0,
        0.75 - (Math.max(0, contact.position.y - foot.height) + this.h) * 3,
      );
      contact.quaternion.copy(this.shadow.quaternion);
      const { x, z } = contact.position;
      contact.position.y =
        0.012 - localHeight - (normal.x * x + normal.z * z) / normal.y;
    });
    return impact;
  }
}
