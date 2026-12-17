import { jumpSettings } from "../config/settings";

const { gravity, takeoffSpeed, fallGravityScale } = jumpSettings;

export class JumpMotion {
  height = 0; // Clearance above the ground, for animation and shadows.
  speed = 0; // Vertical velocity in world space.

  get airborne() {
    return this.height > 0 || this.speed > 0;
  }

  launch(climbSpeed: number, speed = takeoffSpeed) {
    if (this.airborne) return;
    // Keep the uphill component of kinetic energy so a running plush can
    // leave even the steepest part of the path.
    this.speed = Math.hypot(speed, Math.max(0, climbSpeed));
  }

  // Integrate the feet in world space. The terrain only determines contact.
  // Returns the closing speed on the frame we land, zero otherwise.
  step(dt: number, previousY: number, floor: number) {
    if (!this.airborne || dt <= 0) return 0;
    const groundSpeed = (floor - (previousY - this.height)) / dt;
    // Split the frame at the apex so the faster descent starts from rest
    // at exactly the same height on high and low refresh-rate displays.
    const toApex = this.speed / gravity;
    if (toApex > 0 && toApex < dt) {
      const impact = this.advance(toApex, groundSpeed, gravity);
      if (!this.airborne) return impact; // A rising slope can intercept the jump.
      this.speed = 0;
      dt -= toApex;
    }
    const acceleration = this.speed > 0 ? gravity : gravity * fallGravityScale;
    return this.advance(dt, groundSpeed, acceleration);
  }

  private advance(dt: number, groundSpeed: number, acceleration: number) {
    const relativeSpeed = this.speed - groundSpeed;
    const clearance =
      this.height + (relativeSpeed - 0.5 * acceleration * dt) * dt;
    if (clearance > 0) {
      this.height = clearance;
      this.speed -= acceleration * dt;
      return 0;
    }
    const impact = Math.sqrt(
      relativeSpeed ** 2 + 2 * acceleration * this.height,
    );
    this.height = this.speed = 0;
    return impact;
  }
}
