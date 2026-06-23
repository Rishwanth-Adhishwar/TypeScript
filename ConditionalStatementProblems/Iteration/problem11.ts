import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n1 = Number(prompt("Enter the Number 1: "));
let n2 = Number(prompt("Enter the Number 2: "));

let numl: (number | string)[] = [];

for (let i = n1; i <= n2; i++) {
    numl.push(i);
}

for (let i = 0; i < numl.length; i++) {
    if (Number(numl[i]) % 10 === 0) {
        numl[i] = "dong";
    }
    else if (Number(numl[i]) % 5 === 0) {
        numl[i] = "ding";
    }
}

console.log(numl.join(" "));