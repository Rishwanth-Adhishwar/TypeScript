import PromptSync from "prompt-sync";
const prompt = PromptSync();
let classHeld = Number(prompt("Enter the total number of class Held: "));
let noOfClassAttended = Number(prompt("Enter the total number of class attended: "));
let medicalCause = prompt("Enter the student has Medical Cause (Y/N): ");
let percentage = (noOfClassAttended / classHeld) * 100;
if (percentage > 75 || (percentage < 75 && medicalCause == 'Y')) {
    console.log(percentage + "% Allowed");
}
else {
    console.log(percentage + "% Not Allowed");
}
