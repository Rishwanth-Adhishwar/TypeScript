import promptSync from "prompt-sync";
const prompt = promptSync();
let totalCount = Number(prompt("Enter the total animal Count: "));
let rdbs = prompt("Enter the rabbit,deer,birds,squirrel Count seperated by Commas: ");
let counts = rdbs.split(",");
let sum = 0;
for (var c of counts) {
    sum += Number(c);
}
if (sum == totalCount) {
    console.log("Baby lion is well behaved");
}
else if (sum > totalCount) {
    console.log("Counted wrongly")
}
else {
    console.log("Baby lion is mischievous")
}