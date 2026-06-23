import promptSync from "prompt-sync";
const prompt = promptSync();
let cost = Number(prompt("Enter mobile cost: "));
if (cost <= 15000) {
    console.log("Mobile chosen is within the budget");
}
else {
    console.log("Mobile chosen is beyond the budget");
}
export {};
