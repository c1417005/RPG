export class Attack{
    static readonly MIN = 1
    static readonly MAX = 999
    readonly AttackAmount:number;

    constructor(value:number){
        if (value < Attack.MIN){
            throw new RangeError(
                `Attackは${Attack.MIN}以上にしてください`
            )
        }
        if (value > Attack.MAX){
            throw new RangeError(
                `Attackは${Attack.MAX}以下にしてください`
            )
        }
        this.AttackAmount = value
    }

    
    
}