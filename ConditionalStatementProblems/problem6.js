import PromptSync from "prompt-sync";
const prompt = PromptSync();
let age = Number(prompt("Enter age: "));
if (age < 0) {
    console.log("Invalid Age");
}
else if (age <= 12) {
    console.log("Cartoon Club");
}
else if (age < 20) {
    console.log("Teens Club");
}
else {
    console.log("Not Allowed");
}
