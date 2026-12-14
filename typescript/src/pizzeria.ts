// Define a Pizza type with the following properties:

// size: **"small" | "medium" | "large"` (use union types).
// toppings: Array of Toppings
// extraCheese: boolean (optional, default to false).

// A method to order a pizza using the Pizza type.
// Logic to calculate the price based on:
// Base price of $5.
// Each topping costing $1.
// Extra $2 for cheese if requested.
// Return total pizza price

type Topping = "cheese" | "pepperoni" | "tomato" | "mushrooms";
type Size = "small" | "medium" | "large";

type Pizza = {
    size: Size;
    toppings: Topping[];
    extraCheese?: boolean;
};

function orderPizza(pizza: Pizza): number {
    let basePrice = 5;
    let toppingsPrice = pizza.toppings.length;
    let extraCheesePrice = 0;

    if (pizza.extraCheese) {
        extraCheesePrice = 2;
    }

    const total = basePrice + toppingsPrice + extraCheesePrice;
    return total;
}

const myPizza: Pizza = {
    size: "large",
    toppings: ["cheese", "pepperoni", "mushrooms"],
    // extraCheese:true,
}
const price = orderPizza(myPizza);
console.log(`Total price: ${price}`);
