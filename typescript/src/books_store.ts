import { Book, BookOrder, OrderStatus } from "./types";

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

const myOrder: BookOrder = {
    books:[book1, book2],
    status: "shipped",
    orderPrice: 100,
};

console.log(`Books ordered:${myOrder.books[0].title}, ${myOrder.books[1].title}`);
console.log(`Status: ${myOrder.status}`);
console.log(`Price: ${myOrder.orderPrice}`);

// console.log(`Book: ${book1.title}`);
// console.log(`Available: ${book1.isAvailable}`);

// console.log(`Book: ${book2.title}`);
// console.log(`Available: ${book2.isAvailable}`);
