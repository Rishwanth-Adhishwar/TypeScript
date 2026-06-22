import promptSync from "prompt-sync";

const prompt = promptSync();

let name = prompt("Enter your name: ");
let age: number = Number(prompt("Enter Your Age: "));
let favourite_color = prompt("Enter the favourite color: ");

console.log("Name: " + name + "\nAge: " + age + "\nFavorite Color: " + favourite_color)
