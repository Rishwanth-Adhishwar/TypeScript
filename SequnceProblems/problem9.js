import PromptSync from "prompt-sync";
const prompt = PromptSync();
let input = prompt("Enter the list of products seperated by commas: ");
let products = input.split(",");
console.log("List Of Products: ");
for (let i of products) {
    console.log(i + " ");
}
