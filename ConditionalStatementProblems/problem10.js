import PromptSync from "prompt-sync";
const prompt = PromptSync();
let itemCount = Number(prompt("Enter the item Count: "));
if (itemCount < 10) {
    console.log(itemCount * 12);
}
else if (itemCount >= 10 && itemCount <= 99) {
    console.log(itemCount * 10);
}
else if (itemCount >= 100) {
    console.log(itemCount * 7);
}
