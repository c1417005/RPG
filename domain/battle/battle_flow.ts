import { Ally } from "../character/ally/ally.ts";
import { Enemy } from "../character/enemy/enemy.ts";
import { NormalAttackDamageCalclator } from "../damagecalclator/normal_attack_damage_calclator.ts";

type character = Ally | Enemy

class BattleFlow {
    static turn: number;
    static ally: Ally;
    static enemy: Enemy;


    initialize(name1: string, name2: string) {
        const ally1 = Ally.create(name1, 20, 20, 20, 20);
        const enemy1 = Enemy.create(name2, 10, 10, 30, 10);
        return { ally1, enemy1 }
    }

    order(cha1: character, cha2: character): [character, character] {
        if (cha2.Speed.SpeedAmount > cha1.Speed.SpeedAmount) {
            return [cha2, cha1]
        }
        return [cha1, cha2]
    }

    // select(from:character,to:character):void{
    //      console.log(`${from}が${to}に攻撃!`)
    // }

    battle(cha1: character, cha2: character) {
        console.log("バトルスタート")
        const [firstPlayer, secondPlayer] = this.order(cha1, cha2)

        console.log(`${firstPlayer.NAME}の攻撃！`)
        const damaged = NormalAttackDamageCalclator.damagecalc(firstPlayer, secondPlayer);

        // console.log(`${secondPlayer.Name}の反撃！`)



        if (damaged.HITPOINT.HitPointAmount === 0) {
            console.log(`${firstPlayer.NAME}の勝利！`);
        }
        else {
            console.log(`${firstPlayer.NAME}の敗北...`);

        }

    }

}

const battle1 = new BattleFlow;
const { ally1, enemy1 } = battle1.initialize("勇者", "敵")
battle1.battle(ally1, enemy1)


