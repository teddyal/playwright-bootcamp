import { Book } from "./types";

let book1: Book = {
    id:1,
    title: "The Hobbit",
    author: "Tolkien",
    genres: ["Fantasy", "Adventure"],
    publishedYear: 1937,
    isAvailable: true,
};

let book2: Book = {
    id:2,
    title: "1984",
    author: "Orwell",
    genres: ["Dystopian", "Fiction"],
    publishedYear: 1949,
    isAvailable: false,
};

console.log(`Book: ${book1.title}`);
console.log(`Available: ${book1.isAvailable}`);
console.log(`Book: ${book2.title}`);
console.log(`Available: ${book2.isAvailable}`);
