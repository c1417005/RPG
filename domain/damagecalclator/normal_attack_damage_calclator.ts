import { Attack } from "../character/attack.ts";
import { Defense } from "../character/defense.ts";
import type { DamageCalculator } from "./damage_calculator.ts";

export class NormalAttackDamageCalclator implements DamageCalculator {

    calc(attack: Attack, defense: Defense): number {
        const halfDefence: number = Math.floor(defense.DefenseAmount / 2)
        const rawDamage: number = attack.AttackAmount - halfDefence
        const damage: number = Math.max(0, rawDamage)
        return damage
    }
}