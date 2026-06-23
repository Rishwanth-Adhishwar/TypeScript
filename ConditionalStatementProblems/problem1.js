import promptSync from "prompt-sync";
const prompt = promptSync();
let length = Number(prompt("Enter length: "));
let breadth = Number(prompt("Enter breadth: "));
if (length == breadth) {
    console.log("Square");
}
else {
    console.log("Not a Square");
}
