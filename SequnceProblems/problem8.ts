import promptSync from "prompt-sync";

const prompt = promptSync();

let rating = Number(prompt("Average Rating: "));

let roundedRating = Math.round(rating);

console.log("Rounded Rating: " + roundedRating);