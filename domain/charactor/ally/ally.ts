import { Attack } from "../attack.ts"
import { Defense } from "../defense.ts"
import { HitPoint } from "../hp.ts"
import { Speed } from "../speed.ts"

// ステータスをまとめて持ち、新しい自身を作ることを責務とする。

export class Ally {
    readonly NAME: string
    readonly ATTACK: Attack
    readonly Defense: Defense
    readonly Speed: Speed
    readonly HITPOINT: HitPoint

    //外からnew Ally で作れなくする
    private constructor(name: string, attack: Attack, defense: Defense, speed: Speed, hitpoint: HitPoint) {
          this.NAME = name
          this.ATTACK = attack
          this.Defense = defense
          this.Speed = speed
          this.HITPOINT = hitpoint
      }

    static create(name: string, attack: number, defense: number, speed: number, hp: number): Ally {
        return new Ally(name, new Attack(attack), new Defense(defense), new Speed(speed), new HitPoint(hp));
    }

    takeDamage(amount: number): Ally {
          return new Ally(this.NAME, this.ATTACK, this.Defense, this.Speed, this.HITPOINT.damage(amount));
      }

}