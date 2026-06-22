let fruits: string[] = ['apple', 'orange', 'banana'];
let digits: Array<number> = [1, 2, 3, 4, 5]

console.log(fruits[0])
console.log(fruits[2])

console.log(digits[3])

for (var i in fruits)
    console.log(fruits[i])

for (var j = 0; j < digits.length; j++)
    console.log(digits[j])

/*Array[Methods]: 
    pop(remove last element and returns it),
    push(add new element and return the element added),
    concat(Join two arrays)
    indexof(Return Index [-1 if not found]),
    sort(Ascending default)
    copyWith(copy sequence of elements within array)
    fill(fill the arrays with static value from start to end index),
    shift(remove and returns first element)
    splice(add or remove element)
    unshift(add one or more element in begining of array)
    includes(check element in array)
    join(join all elemnts of array to String)
    lastindexOf(return last index)
    slice(perform slice)
    toString(return string representation of array)
    toLocalString(Returns localized String representing the array)
*/