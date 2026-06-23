import PromptSync from "prompt-sync";
const prompt = PromptSync();
let month = Number(prompt("Enter the Month: "));
if (month == 1 || month == 2 || month == 12) {
    console.log("Winter");
}
if (month >= 3 && month <= 5) {
    console.log("Spring");
}
else if (month >= 6 && month <= 8) {
    console.log("Summer");
}
else if (month >= 9 && month <= 11) {
    console.log("Autumn");
}
else {
    console.log("invalid Month");
}
