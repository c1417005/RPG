import type { DamageCalculator } from "../damagecalclator/damage_calculator.ts";
import { NormalAttackDamageCalclator } from "../damagecalclator/normal_attack_damage_calclator.ts";
import { Battle } from "./battle.ts";
import { ReadyBattle } from "./readybattle.ts";

// class BattleFlow {
//     static turn: number;
//     static ally: Ally;
//     static enemy: Enemy;
//     static Character: Character;
//     battleflow()
    


   

   

//     // select(from:Character,to:Character):void{
//     //      console.log(`${from}が${to}に攻撃!`)
//     // }

//     //new を実行したときに自動で一回だけ呼ばれる特別なメソッド
//     //damageCalculator は、今受け取った引数
//     //this.damageCalculator は、クラスで宣言したプロパティ。
    

// }



const calculator : DamageCalculator = new NormalAttackDamageCalclator();
const [cha1,cha2] = ReadyBattle.initialize("勇者","敵")
const setbattle = new Battle(calculator);
setbattle.battle(cha1,cha2)



