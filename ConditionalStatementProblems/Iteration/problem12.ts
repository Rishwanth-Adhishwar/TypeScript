import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = Number(prompt("Enter a Number: "));
let temp = n;
let count: number = 0;
let sum: number = 0;

while (temp != 0) {
    count++;
    temp = Math.floor(temp / 10);
}

temp = n;

while (temp != 0) {
    let last: number = temp % 10;
    sum += Math.pow(last, count);
    temp = Math.floor(temp / 10);
}

if (sum == n) {
    console.log(true);
}
else {
    console.log(false);
}
