export type House = "Gryffindor" | "Slytheryn" | "Hufflepuff" | "Ravenclaw"

export class Character{
    public name: String;
    public house: House;
    protected magicalStrength: number;

    constructor(name: String, house: House, magicalStrength: number){
        this.name = name;
        this.house = house;
        this.magicalStrength = magicalStrength;
    }

    private setMagicalStrength(strength: number){
        this.magicalStrength = strength ;
    }

    castSpell(spell:string) : void{
        console.log(`${this.name} casts ${spell}`)
        this.magicalStrength++; // this.magicalStrength = this.magicalStrength + 1
    }

    display(): void {
        console.log(`${this.name} from ${this.house} with magical strength ${this.magicalStrength}`)
    }
}
