import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = Number(prompt("Enter the Number: "));
let sum: number = 0;
for (let i = n; i > 0; i--) {
    sum += i;
    console.log(i);
}
console.log(sum);
