
import PromptSync from "prompt-sync";
const prompt = PromptSync()

let m = Number(prompt("Enter a Number M: "));
let n = Number(prompt("Enter a Number N: "));
let pow = 1;
for (var i: number = 1; i <= n; i++) {
    pow = pow * m;
}
console.log(pow);
