var vegetables: Array<String> = ['tomato', 'brinjal', 'onion', 'chilly'];
console.log(vegetables.sort());
console.log(vegetables.pop());
console.log(vegetables.push('ladiesfinger'));
console.log(vegetables.concat(['capsicum', 'onion', 'small onion']))
console.log(vegetables.indexOf('brinjal'))
console.log(vegetables.lastIndexOf('onion'))
var digit: Array<number> = [4, 5, 3, 10, 1, 2]
console.log(digit.sort((a: number, b: number) => a - b));
console.log(digit.fill(0, 2, 4));