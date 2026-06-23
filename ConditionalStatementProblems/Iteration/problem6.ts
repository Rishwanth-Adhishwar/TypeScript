import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = Number(prompt("Enter the Number: "));
let odd: number = 0, even: number = 0;
for (var i: number = 1; i <= n; i++) {
    if (i % 2 == 0) {
        even += i;
    }
    else if (i % 2 == 1) {
        odd += i;
    }
}
console.log(odd + "," + even);