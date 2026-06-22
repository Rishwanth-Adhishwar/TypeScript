import PromptSync from "prompt-sync";

const prompt = PromptSync();

let radius: number = Number(prompt("Enter the Radius: "))
console.log("The area of the circle with radius " + radius + "is: " + Math.PI * radius * radius)