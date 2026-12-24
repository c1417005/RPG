import type { Attack } from "../character/attack.ts";
import type { Defense } from "../character/defense.ts";

export interface DamageCalculator {
    calc(attack: Attack, defense: Defense): number
}