
import PromptSync from "prompt-sync";
const prompt = PromptSync()

let num = Number(prompt("Enter a Number: "));

for (let i: number = 1; i <= num; i++) {
    console.log(i + " ");
}