import promptSync from "prompt-sync";

const prompt = promptSync();

let score = Number(prompt("Game Score: "));

let scoreString = String(score);

console.log("Your score is " + scoreString + ".");