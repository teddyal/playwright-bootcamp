
type Topping = "cheese" | "pepperoni" | "tomato" | "mushrooms"
type Size = "small" | "medium" | "large"

function orderPizza(topping: Topping = "pepperoni", size: Size = "medium", note? : string): number {
    let price: number = 0;
    if (size === "small") {
        price = 10;
    }
    else if (size === "medium") {
        price = 15;
    }
    else if (size === "large") {
        price = 20;
    }
    console.log(`One ${size} pizza with ${topping} was ordered`);
    if(note){
        console.log(`Note:  ${note}`)
    }
    return price;
}

// const total = orderPizza("cheese", "large");
const total = orderPizza(undefined, undefined, "No cheese, please!");
console.log(`The total price is ${total}`)
// orderPizza(22, "large");
