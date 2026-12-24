export class HitPoint {
    static readonly MIN = 0;
    static readonly MAX = 999;
    readonly HitPointAmount: number;

    constructor(value: number) {
        if (value < HitPoint.MIN) {
            throw new RangeError(
                `HPは${HitPoint.MIN}以上にしてください。`
            )
        }

        if (value > HitPoint.MAX) {
            throw new RangeError(
                `HPは${HitPoint.MAX}以下にしてください。`
            )
        }

        this.HitPointAmount = value;
    }

    damage(DamageAmount: number): HitPoint {
        if (this.HitPointAmount < DamageAmount) {
            return new HitPoint(0)
        }

        const damaged = this.HitPointAmount - DamageAmount
        return new HitPoint(damaged)

    }


}