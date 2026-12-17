import { MathUtils } from "three";
import { jumpSettings } from "../config/settings";

// Spring values are relative to the rest pose. Small substeps keep contact
// impulses stable even when the browser drops a frame.
class Spring {
  value = 0;
  speed = 0;
  step(target: number, dt: number, frequency: number, damping: number) {
    const count = Math.ceil(dt * 120);
    for (let i = 0; i < count; i++) {
      const h = dt / count;
      this.speed +=
        ((target - this.value) * frequency * frequency -
          2 * damping * frequency * this.speed) *
        h;
      this.value += this.speed * h;
    }
    return this.value;
  }
}
export class Stuffing {
  private compression = new Spring();
  private nod = new Spring();
  private tilt = new Spring();
  private previousSpeed = 0;
  private stroke = 0;
  private side = 0;
  held = false;
  affection = 0;
  press(x: number) {
    this.side = MathUtils.clamp(x * 1.8, -1, 1);
    this.stroke = 0.81;
    this.compression.speed = Math.min(2, this.compression.speed + 1.24);
    this.nod.speed += 1.1;
  }
  land(impact: number) {
    // Keep the stronger descent from saturating the spring on every flat jump.
    const impulse = Math.min(
      impact / Math.sqrt(jumpSettings.fallGravityScale),
      5.3,
    );
    this.compression.speed = impulse * 0.97;
    this.nod.speed = impulse * 0.57;
  }
  update(dt: number, speed: number, step: number) {
    this.nod.speed += (this.previousSpeed - speed) * 0.39;
    this.previousSpeed = speed;
    this.stroke = this.held ? 0.38 : Math.max(0, this.stroke - dt);
    this.affection = MathUtils.damp(
      this.affection,
      Math.min(1, this.stroke * 4),
      13,
      dt,
    );
    const pressure = this.compression.step(
      (this.held ? 0.128 : 0.045) * this.affection + 0.019 * Math.abs(step),
      dt,
      18,
      0.47,
    );
    const pitch = this.nod.step(
      -0.1 * this.affection + 0.045 * Math.abs(step),
      dt,
      13,
      0.53,
    );
    const roll = this.tilt.step(
      -this.side * 0.22 * this.affection - 0.075 * step,
      dt,
      12,
      0.59,
    );
    return { pressure, pitch, roll, pet: this.affection };
  }
}
