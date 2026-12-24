import { Ally } from "../charactor/ally/ally.ts";
import { Enemy } from "../charactor/enemy/enemy.ts";


class BattleFlow {
    static turn: number;
    static ally : Ally;
    static enemy : Enemy;
    
    initialize(name1:string,name2:string){
        const ally1 = Ally.create(name1,20,20,20,20);
        const enemy1 = Enemy.create(name2,10,10,10,10);
        return {ally1,enemy1}
    }

    battle(ally:Ally,enemy:Enemy){
        console.log("バトルスタート")
        

        const calcedDamage = Math.max(0,ally.ATTACK.AttackAmount - enemy.Defense.DefenseAmount/2);
        console.log(`${enemy1.NAME}に${calcedDamage}のダメージ`);
        const damagedEnemy = enemy.takeDamage(calcedDamage);

        if (damagedEnemy.HITPOINT.HitPointAmount === 0){
            console.log(`${ally.NAME}の勝利！`);
        }
        else{
            console.log(`${ally.NAME}の敗北...`);

        }

    }
    
}

const battle1 = new BattleFlow;
const {ally1,enemy1} = battle1.initialize("勇者","敵")
battle1.battle(ally1,enemy1)

    
