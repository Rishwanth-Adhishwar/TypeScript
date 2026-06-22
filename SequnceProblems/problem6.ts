import promptSync from "prompt-sync";

const prompt = promptSync();

let weight = Number(prompt("Enter weight in kilograms: "));
let height = Number(prompt("Enter height in meters: "));

let bmi = weight / (height * height);

console.log("BMI: " + bmi.toFixed(2));