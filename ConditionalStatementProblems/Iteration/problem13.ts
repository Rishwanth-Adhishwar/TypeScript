import PromptSync from "prompt-sync";
const prompt = PromptSync();

let price = Number(prompt("Enter the Price: "));
let min: number = price;
let max: number = price;
let sum: number = 0;
let count: number = 0;

while (price != -1) {
    if (price < min) {
        min = price;
    }

    if (price > max) {
        max = price;
    }

    if (price >= 5 && price <= 30) {
        sum += price;
        count++;
    }

    price = Number(prompt("Enter the Price: "));
}

let avg: number = Math.floor(sum / count);
console.log(max + " " + min + " " + avg);
