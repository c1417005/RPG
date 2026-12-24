import type { Character } from "../character/character.ts";
import type { DamageCalculator } from "../damagecalclator/damage_calculator.ts";


export class Battle{
    private readonly damageCalculator : DamageCalculator



    constructor(damageCalculator:DamageCalculator){
            this.damageCalculator = damageCalculator;
        }


    order(cha1: Character, cha2: Character): [Character, Character] {
        if (cha2.SPEED.SpeedAmount > cha1.SPEED.SpeedAmount) {
            return [cha2, cha1]
        }
        return [cha1, cha2]
    }

    battle(cha1:Character,cha2:Character){
        console.log("バトルスタート")
        const [firstPlayer, secondPlayer] = this.order(cha1, cha2);
        
        console.log(`${firstPlayer.NAME}の攻撃！`)
        const damage = this.damageCalculator.calc(firstPlayer.ATTACK, secondPlayer.DEFENSE);

        console.log(`${secondPlayer.NAME}に${damage}のダメージ`)
        const damaged = secondPlayer.takeDamage(damage);

        if (damaged.HITPOINT.HitPointAmount === 0) {
            console.log(`${firstPlayer.NAME}の勝利！`);
        }
        else {
            console.log(`${firstPlayer.NAME}の敗北...`);

        }

    }



}