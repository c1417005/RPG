import { Ally } from "../character/ally/ally.ts";
import { Enemy } from "../character/enemy/enemy.ts";

type character = Ally | Enemy

export class NormalAttackDamageCalclator {

    static damagecalc(from: character, to: character) {
        const calcedDamage = Math.max(0, from.ATTACK.AttackAmount - to.Defense.DefenseAmount / 2);
        console.log(`${to.NAME}に${calcedDamage}のダメージ`);
        return to.takeDamage(calcedDamage)
    }

}