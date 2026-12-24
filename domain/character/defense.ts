export class Defense{
    static readonly MIN = 1
    static readonly MAX = 999
    readonly DefenseAmount:number;

    constructor(value:number){
        if (value < Defense.MIN){
            throw new RangeError(
                `Defenseは{this.MIN}以上にしてください`
            )
        }
        if (value > Defense.MAX){
            throw new RangeError(
                `Defenseは{this.MAX}以下にしてください`
            )
        }
        this.DefenseAmount = value
    }

    
}