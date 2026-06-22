import PromptSync from "prompt-sync";

const prompt = PromptSync()
let num1: number = Number(prompt("Enter the first integer: "))
let num2: number = Number(prompt("Enter the second integer: "))
console.log("The Sum of " + num1 + " and " + num2 + " is : ", num1 + num2);