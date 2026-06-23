import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = Number(prompt("Enter a Number: "));

let odd: number = 0, even: number = 0;

while (n != 0) {
    let last: number = n % 10;

    if (last % 2 == 0) {
        even += last;
    } else {
        odd += last;
    }
    n = Math.floor(n / 10);
}

console.log(odd + " " + even);