// let value: any = 42;
// value = "abc";
// value = true;
// console.log(value.toUpperCase());

let unknown_value: unknown = 42;
unknown_value = "abc"
if(typeof unknown_value === "string"){
console.log(unknown_value.toUpperCase());
}
else{
    console.log("not a string")
}
