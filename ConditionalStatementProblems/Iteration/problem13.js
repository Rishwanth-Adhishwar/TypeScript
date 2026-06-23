import PromptSync from "prompt-sync";
const prompt = PromptSync();
let price = Number(prompt("Enter the Price: "));
let min = price;
let max = price;
let sum = 0;
let count = 0;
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
let avg = Math.floor(sum / count);
console.log(max + " " + min + " " + avg);
