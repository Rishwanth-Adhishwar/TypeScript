import PromptSync from "prompt-sync";
const prompt = PromptSync();
let n = Number(prompt("Enter an number: "));
if (n % 2 == 0) {
    console.log(n / 2);
}
else if (n % 2 == 1) {
    console.log((n * 3) + 1);
}
