import PromptSync from "prompt-sync";
const prompt = PromptSync();
function divisorSum(n) {
    let sum = 0;
    for (let i = 1; i < n; i++) {
        if (n % i == 0) {
            sum += i;
        }
    }
    return sum;
}
let n1 = Number(prompt("Enter the Number 1: "));
let n2 = Number(prompt("Enter the Number 2: "));
let sum1 = divisorSum(n1);
let sum2 = divisorSum(n2);
if (sum1 == n2 && sum2 == n1) {
    console.log(true);
}
else {
    console.log(false);
}
