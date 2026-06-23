import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = Number(prompt("Enter the Number: "));

for (let i = n; i < 100; i += 10) {
    console.log(i)
}
