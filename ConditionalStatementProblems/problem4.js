import promptSync from "prompt-sync";
const prompt = promptSync();
let age = Number(prompt("Enter age: "));
if (age >= 4) {
    console.log("Eligible");
}
else {
    console.log("Not Eligible");
}
