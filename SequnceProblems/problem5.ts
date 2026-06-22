import promptSync from "prompt-sync";

const prompt = promptSync();

let birthdate = prompt("Enter your birthdate (YYYY-MM-DD): ");
let birthYear = Number(birthdate.substring(0, 4));

let today = new Date();

let currentYear = today.getFullYear();
let age = currentYear - birthYear;

console.log("Your age is: " + age + " years");