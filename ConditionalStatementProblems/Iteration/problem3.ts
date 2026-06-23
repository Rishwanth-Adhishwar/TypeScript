import PromptSync from "prompt-sync";
const prompt = PromptSync();

let table = Number(prompt("Enter the table: "));

let i = 1;
while (i <= 10) {
    console.log(table * i)
    i++;
}
