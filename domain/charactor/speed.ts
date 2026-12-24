export class Speed {
    static readonly MIN = 1;
    static readonly MAX = 999;
    readonly HitPointAmount: number;

    constructor(value:number){
        if (value < Speed.MIN){
            throw new RangeError(
                `HPは{HitPoint.MIN}以上にしてください。`
            )
        }

        if (value > Speed.MAX){
            throw new RangeError(
                `HPは{HitPoint.MAX}以下にしてください。`
            )
        }

        this.HitPointAmount = value;
    }

    
}