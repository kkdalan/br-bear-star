import type { Object3D } from "three";
import { timeSettings } from "../config/settings";

const day = 24 * 60;
const periods = ["深夜", "白天", "下午", "晚上"] as const;
const periodLength = day / periods.length;

export class GameClock {
  private minuteOfDay = timeSettings.startMinutes;
  pinned = false;

  get minutes() {
    return this.minuteOfDay;
  }
  get period() {
    return periods[Math.floor(this.minutes / periodLength)];
  }
  get isDawn() {
    return this.period === "深夜" && this.minutes >= timeSettings.dawnMinutes;
  }
  get display() {
    const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
    return pad(this.minutes / 60) + ":" + pad(this.minutes % 60);
  }

  advance(seconds: number) {
    this.minuteOfDay =
      (this.minutes + seconds * timeSettings.minutesPerSecond) % day;
  }
  restore(minutes: unknown, pinned = false) {
    this.minuteOfDay =
      typeof minutes === "number" && minutes >= 0 && minutes < day
        ? minutes
        : timeSettings.startMinutes;
    this.pinned = pinned === true;
  }
}

// Both the wearable and the two tower faces display the same whole minute.
export function setHands(hour: Object3D, minute: Object3D, minutes: number) {
  const time = Math.floor(minutes);
  hour.rotation.z = (-(time % 720) * Math.PI) / 360;
  minute.rotation.z = (-(time % 60) * Math.PI) / 30;
}
