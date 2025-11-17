function passingMessage(message) {
    return function () {
        console.log(" the Message is : ", message);
    };
}
const result= passingMessage("This is the javascript code!");
result();

test();
function test() {
    console.log("This is Hoisting!");
}
 
var globalvar = "I am Global Variable";
function scope() {
    var scopeVariable = " the variable in function";
    if (true) {
        let blockVariable = " The variable is in block";
    }
    console.log(globalvar);
    console.log(scopeVariable);
}
scope();


function filter(arr, useCallback) {
    const result = [];
    for (let item of arr) {
        if (useCallback(item)) {
            result.push(item);
        }
    }
    return result;

}
const numbers = [1, 4, 7, 10, 13];
const evenNumbers = filter(numbers, num => num % 2 == 0);
console.log("EvenNumber:", evenNumbers);
const number = filter(numbers, num => num > 5);
console.log("num:", number);
