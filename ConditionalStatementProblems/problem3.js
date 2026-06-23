import promptSync from "prompt-sync";
const prompt = promptSync();
let num = Number(prompt("Enter number: "));
if (num > 0) {
    console.log("positive");
}
else if (num < 0) {
    console.log("negative");
}
else {
    console.log("zero");
}
