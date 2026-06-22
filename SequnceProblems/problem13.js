import promptSync from "prompt-sync";
const prompt = promptSync();
let income = Number(prompt("Enter your monthly income: "));
let expensesInput = prompt("Enter your expenses seperated by Comma's: ");
let expenses = expensesInput.split(",");
let totalExpenses = 0;
for (let expense of expenses) {
    totalExpenses = totalExpenses + Number(expense.trim());
}
let remainingBudget = income - totalExpenses;
console.log("Remaining budget: $" + remainingBudget.toFixed(2));
