import promptSync from "prompt-sync";
const prompt = promptSync();
let total = 0;
let answer = "yes";
while (answer === "yes") {
    let price = Number(prompt("Enter the price of the item: "));
    let quantity = Number(prompt("Enter the quantity of the item: "));
    total = total + price * quantity;
    answer = prompt("Do you want to enter another item? (yes/no): ");
}
console.log("Total Price: " + total);
