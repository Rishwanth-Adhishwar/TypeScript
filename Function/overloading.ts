// function abc(a: string, b: string): string {
//     return a + b;
// }

// function abc(a: number, b: number): number {
//     return a + b;
// }
function abc(a: any, b: any): any {
    return a + b;
}


let j = abc(1, "jay");
console.log(abc("hello", "Steve"))

console.log(abc(10, 30));
console.log(abc(1, "Rishwa"))
console.log(abc(10.17, "Adhishwar"));
console.log(typeof (j));