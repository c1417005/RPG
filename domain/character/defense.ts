export class Defense{
    static readonly MIN = 1
    static readonly MAX = 999
    readonly DefenseAmount:number;

    constructor(value:number){
        if (value < Defense.MIN){
            throw new RangeError(
                `Defenseは${Defense.MIN}以上にしてください`
            )
        }
        if (value > Defense.MAX){
            throw new RangeError(
                `Defenseは${Defense.MAX}以下にしてください`
            )
        }
        this.DefenseAmount = value
    }

    
}