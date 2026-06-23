import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = Number(prompt("Enter a Number: "));

for (let i = 2; i <= n; i++) {
    let count = 0;

    for (let j = 1; j <= i; j++) {
        if (i % j == 0) {
            count++;
        }
    }

    if (count == 2) {
        console.log(i);
    }
}