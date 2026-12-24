import { Attack } from "./attack.ts"
import { Defense } from "./defense.ts"
import { HitPoint } from "./hp.ts"
import { Speed } from "./speed.ts"


export interface Character{
    readonly NAME: string
    readonly ATTACK:Attack
    readonly DEFENSE:Defense
    readonly SPEED:Speed
    readonly HITPOINT:HitPoint
    takeDamage(amount:number):Character
}