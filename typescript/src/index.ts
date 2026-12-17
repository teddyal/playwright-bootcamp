import { Character, House } from "./character";
import { HouseManager } from "./house_manager";
import { Pet } from "./pet";
import { Professor } from "./professor";

const hedwig = new Pet("Hedwig", "Owl");

const harry = new Character("Harry Potter", "Gryffindor", 90, hedwig);

harry.setMagicalStrength(60);
const hermione = new Character("Hermione Granger", "Gryffindor", 100);
const draco = new Character("Draco Malfoy","Slytheryn", 85);
const cedric = new Character("Cedric Diggory", "Hufflepuff", 80);
const snape = new Professor("Severus Snape", "Slytheryn", 100);
const gryffindorManager = new HouseManager("Gryffindor");
gryffindorManager.addMember(harry);
gryffindorManager.addMember(hermione);
gryffindorManager.addMember(draco);
// gryffindorManager.showStudents();


const slytherinManager = new HouseManager("Slytheryn");
slytherinManager.addMember(snape);

snape.boostStrength();
snape.display();

harry.startQuest();
// harry.display();
// harry.castSpell("Accio");
// harry.display();
