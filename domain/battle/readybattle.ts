import { Ally } from "../character/ally/ally.ts";
import { Enemy } from "../character/enemy/enemy.ts";
import type { Character } from "../character/character.ts";

export class ReadyBattle {
    
    static initialize(name1:string,name2:string):[Character,Character]{
        const ally1 = Ally.create(name1, 20, 20, 20, 20);
        const enemy1 = Enemy.create(name2, 10, 10, 10, 10);
        return [ ally1, enemy1 ] 
    }

}