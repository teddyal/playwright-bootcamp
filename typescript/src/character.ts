export type House = "Gryffindor" | "Slytheryn" | "Hufflepuff" | "Ravenclaw"

export class Character{
    name: String;
    house: House;
    magicalStrength: number;

    constructor(name: String, house: House, magicalStrength: number){
        this.name = name;
        this.house = house;
        this.magicalStrength = magicalStrength;
    }

    display(): void {
        console.log(`${this.name} from ${this.house} with magical strength ${this.magicalStrength}`)
    }
}
