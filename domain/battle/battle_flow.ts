import { Ally } from "../character/ally/ally.ts";
import type { Character } from "../character/character.ts";
import { Enemy } from "../character/enemy/enemy.ts";
import type { DamageCalculator } from "../damagecalclator/damage_calculator.ts";
import { NormalAttackDamageCalclator } from "../damagecalclator/normal_attack_damage_calclator.ts";


class BattleFlow {
    static turn: number;
    static ally: Ally;
    static enemy: Enemy;
    static Character: Character;
    private readonly damageCalculator : DamageCalculator
    


    initialize(name1: string, name2: string) {
        const ally1 = Ally.create(name1, 20, 20, 20, 20);
        const enemy1 = Enemy.create(name2, 10, 10, 10, 10);
        return { ally1, enemy1 }
    }

    order(cha1: Character, cha2: Character): [Character, Character] {
        if (cha2.SPEED.SpeedAmount > cha1.SPEED.SpeedAmount) {
            return [cha2, cha1]
        }
        return [cha1, cha2]
    }

    // select(from:Character,to:Character):void{
    //      console.log(`${from}が${to}に攻撃!`)
    // }

    //new を実行したときに自動で一回だけ呼ばれる特別なメソッド
    //damageCalculator は、今受け取った引数
    //this.damageCalculator は、クラスで宣言したプロパティ。
    constructor(damageCalculator:DamageCalculator){
        this.damageCalculator = damageCalculator;
    }

    battle(cha1: Character, cha2: Character) {
        console.log("バトルスタート")
        const [firstPlayer, secondPlayer] = this.order(cha1, cha2)

        console.log(`${firstPlayer.NAME}の攻撃！`)
        const damage = this.damageCalculator.calc(firstPlayer.ATTACK, secondPlayer.DEFENSE);

        console.log(`${secondPlayer.NAME}に${damage}のダメージ`)
        // console.log(`${secondPlayer.Name}の反撃！`)

        const damaged = secondPlayer.takeDamage(damage);

        if (damaged.HITPOINT.HitPointAmount === 0) {
            console.log(`${firstPlayer.NAME}の勝利！`);
        }
        else {
            console.log(`${firstPlayer.NAME}の敗北...`);

        }

    }

}

const calculator : DamageCalculator = new NormalAttackDamageCalclator();
const battle1 = new BattleFlow(calculator);
const { ally1, enemy1 } = battle1.initialize("勇者", "敵")
battle1.battle(ally1, enemy1)


