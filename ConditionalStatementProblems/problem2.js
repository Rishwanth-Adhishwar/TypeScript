import promptSync from "prompt-sync";
const prompt = promptSync();
let num = Number(prompt("Enter number: "));
if (num % 2 == 0) {
    console.log("Even");
}
else {
    console.log("Odd");
}
export {};
