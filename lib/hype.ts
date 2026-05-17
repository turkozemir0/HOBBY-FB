import type { HypeLevel } from "@/lib/types";

export function getHypeLevel(supportCount: number): HypeLevel {
  if (supportCount >= 2500) return "on_fire";
  if (supportCount >= 1000) return "triple";
  if (supportCount >= 500) return "double";
  if (supportCount >= 100) return "single";
  return "normal";
}

export function getHypeLabel(level: HypeLevel) {
  switch (level) {
    case "on_fire":
      return "ON FIRE";
    case "triple":
      return "Hot demand";
    case "double":
      return "Rising";
    case "single":
      return "Heating up";
    default:
      return "Open call";
  }
}

export function getHypeMarks(level: HypeLevel) {
  switch (level) {
    case "on_fire":
      return "FIRE";
    case "triple":
      return "FIRE x3";
    case "double":
      return "FIRE x2";
    case "single":
      return "FIRE";
    default:
      return "";
  }
}
