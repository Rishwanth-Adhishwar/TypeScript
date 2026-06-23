import PromptSync from "prompt-sync";
const prompt = PromptSync();
function isPrime(a) {
    if (a <= 1) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(a); i++) {
        if (a % i == 0) {
            return false;
        }
    }
    return true;
}
let n = Number(prompt("Enter a Number: "));
let primeResult = isPrime(n);
if (primeResult) {
    console.log("Yes");
}
else {
    console.log("No");
}
