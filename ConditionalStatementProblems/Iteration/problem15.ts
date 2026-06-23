import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = Number(prompt("Enter a Number: "));
let factors: number[] = [];

for (let i = 2; i <= n; i++) {
    while (n % i == 0) {
        factors.push(i);
        n = Math.floor(n / i);
    }
}

console.log(factors.join(" "));
