function displayName(name: string, greeting: string = "Hello"): string {
    return greeting + "" + name + "!";
}

console.log(displayName("sri", "hey"));
console.log(displayName("sri"));
