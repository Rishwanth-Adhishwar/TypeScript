import promptSync from "prompt-sync";
const prompt = promptSync();
let quantitiesInput = prompt("Enter quantities of products (comma-separated): ");
let pricesInput = prompt("Enter prices of products (comma-separated): ");
let quantities = quantitiesInput.split(",");
let prices = pricesInput.split(",");
let total = 0;
for (let i = 0; i < quantities.length; i++) {
    total = total + Number(quantities[i]) * Number(prices[i]);
}
console.log("Total value of the inventory: " + total.toFixed(2));
