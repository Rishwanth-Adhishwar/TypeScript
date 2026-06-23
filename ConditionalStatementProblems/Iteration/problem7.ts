import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n1 = Number(prompt("Enter a Number: "))
let s1: string = n1.toString();
let len: number = s1.length;
if (len == 5) {
    let rev: number = 0;
    let temp = n1;
    while (temp != 0) {

        rev = rev * 10 + temp % 10;
        temp = Math.floor(temp / 10);
    }
    console.log(rev)
}
else {
    console.log("Not a Valid Number");
}
