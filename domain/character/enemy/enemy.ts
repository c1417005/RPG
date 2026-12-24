import { Attack } from "../attack.ts"
import { Defense } from "../defense.ts"
import { HitPoint } from "../hp.ts"
import { Speed } from "../speed.ts"
import type { Character } from "../character.ts"


// ステータスをまとめて持ち、新しい自身を作ることを責務とする。

export class Enemy implements Character{
    readonly NAME: string
    readonly ATTACK: Attack
    readonly DEFENSE: Defense
    readonly SPEED: Speed
    readonly HITPOINT: HitPoint

    //外からnew Enemy で作れなくする
    private constructor(name: string, attack: Attack, defense: Defense, speed: Speed, hitpoint: HitPoint) {
          this.NAME = name
          this.ATTACK = attack
          this.DEFENSE = defense
          this.SPEED = speed
          this.HITPOINT = hitpoint
      }

    static create(name: string, attack: number, defense: number, speed: number, hp: number): Enemy {
        return new Enemy(name, new Attack(attack), new Defense(defense), new Speed(speed), new HitPoint(hp));
    }

    takeDamage(amount: number): Enemy {
          return new Enemy(this.NAME, this.ATTACK, this.DEFENSE, this.SPEED, this.HITPOINT.damage(amount));
      }

}