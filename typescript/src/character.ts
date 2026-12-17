import { Pet } from "./pet";
export type House = "Gryffindor" | "Slytheryn" | "Hufflepuff" | "Ravenclaw"

export class Character{
    public name: String;
    public house: House;
    protected magicalStrength: number;
    private pet?: Pet;

    constructor(name: String, house: House, magicalStrength: number, pet?: Pet){
        this.name = name;
        this.house = house;
        this.magicalStrength = magicalStrength;
        this.pet = pet;
    }

    setMagicalStrength(strength: number){
        this.magicalStrength = strength;
    }

    castSpell(spell:string) : void{
        console.log(`${this.name} casts ${spell}`)
        this.magicalStrength++; // this.magicalStrength = this.magicalStrength + 1
    }

    display(): void {
        console.log(`${this.name} from ${this.house} with magical strength ${this.magicalStrength}`)
    }
    startQuest() : void{
        if(this.pet){
            console.log(`${this.name} is taking ${this.pet.name} to the quest`);
        }
        else {
            console.log(`${this.name} has nopet and does the quest alone`);
        }
    }
}
