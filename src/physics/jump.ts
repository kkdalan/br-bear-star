import { jumpSettings } from "../config/settings";

const { gravity, takeoffSpeed, fallGravityScale } = jumpSettings;

const crouchTime = 0.1;

export class JumpMotion {
  height = 0; // Clearance above the ground, for animation and shadows.
  speed = 0; // Vertical velocity in world space.

  private extraJump = false;
  private springTime = 0;
  private rebound = 0;

  get crouch() {
    if (!this.springTime) return 0;
    const t = this.springTime / crouchTime;
    return Math.sin(Math.PI * 0.5 * t) ** 2;
  }
  get charging() {
    return this.springTime > crouchTime + 1e-8;
  }

  get airborne() {
    return this.charging || this.height > 0 || this.speed > 0;
  }

  launch(climbSpeed: number, speed = takeoffSpeed) {
    if (this.airborne) return;
    this.extraJump = jumpSettings.allowDoubleJump;
    // Keep the uphill component of kinetic energy so a running plush can
    // leave even the steepest part of the path.
    this.speed = Math.hypot(speed, Math.max(0, climbSpeed));
  }

  jumpAgain(speed: number) {
    if (!this.airborne || !this.extraJump) return false;
    this.extraJump = false;
    // Restart vertical motion without stacking impulses or losing forward momentum.
    this.springTime = 2 * crouchTime;
    this.rebound = speed;
    this.speed = 0;
    return true;
  }

  // Integrate the feet in world space. The terrain only determines contact.
  // Returns the closing speed on the frame we land, zero otherwise.
  step(dt: number, previousY: number, floor: number) {
    if (!this.airborne || dt <= 0) return 0;
    const windingUp = this.charging;
    this.springTime = Math.max(0, this.springTime - dt);
    if (windingUp) {
      // Hold the current world altitude as the plush compresses, then
      // integrate just the part of this frame after the spring releases.
      this.height = Math.max(0, previousY - floor);
      if (this.charging) return 0;
      this.speed = this.rebound;
      dt = crouchTime - this.springTime;
      if (dt <= 1e-8) return 0;
    }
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
    this.springTime = this.height = this.speed = 0;
    this.extraJump = false;
    return impact;
  }
}
