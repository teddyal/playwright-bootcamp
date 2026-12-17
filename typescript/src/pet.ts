export class Pet{
    public name: string;
    public type: string;

    constructor(name: string, type: string){
        this.name = name;
        this.type = type;
    }

    public display(): void{
        console.log(`Pet ${this.name}, Type: ${this.type}`)
    }
}
