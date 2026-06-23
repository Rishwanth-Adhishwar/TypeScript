function sum(a: number, ...b: number[]): number {
    let res = a;
    for (var i = 0; i < b.length; i++) {
        res += b[i];
    }
    return res;
}
let r1 = sum(3, 5);
let r2 = sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

console.log(r1 + "         " + r2);