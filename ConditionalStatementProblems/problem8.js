import promptSync from "prompt-sync";
const prompt = promptSync();
let code = Number(prompt("Enter the code: "));
if (code == 1) {
    let n1 = Number(prompt("Enter a number1: "));
    let n2 = Number(prompt("Enter a number2: "));
    console.log(n1 + n2);
}
else if (code == 2) {
    let n1 = Number(prompt("Enter a number1: "));
    let n2 = Number(prompt("Enter a number2: "));
    console.log(n1 * n2);
}
else if (code == 3) {
    let n1 = prompt("Enter a string1: ");
    let n2 = prompt("Enter a string2: ");
    console.log(n1 + n2);
}
