//foreach
let numbers = [1, 2, 3, 4, 5];

numbers.forEach(num => {
    console.log(num);
});


numbers.forEach(num => {
    console.log(num * 2);
});

//square
numbers.forEach(num => {
    console.log(num * num);
});

//even or odd

numbers.forEach(num => {
    if (num % 2 === 0) {
        console.log(num + " is Even");
    } else {
        console.log(num + " is Odd");
    }
});

//sum 
// let numbers = [10, 20, 30, 40];

let sum = 0;

numbers.forEach(num => {
    sum = sum + num;
});

console.log(sum);

// greater 
// let numbers = [5, 12, 8, 20, 3];

numbers.forEach(num => {
    if (num > 10) {
        console.log(num);
    }
});
//index
let fruits = ["Apple", "Banana", "Mango"];

fruits.forEach((fruit, index) => {
    console.log(index + " : " + fruit);
});