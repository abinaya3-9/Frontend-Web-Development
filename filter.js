

// ## **Basic Level (1–10)**

// 1\. Write a JavaScript program to filter even numbers from an array.
// let a=[14,6,23,-4,15]
// let b=a.filter(n=>n%2==0)
// console.log(b)

// 2\. Write a JavaScript program to filter odd numbers from an array.
// let b=a.filter(n=>n%2!=0)
// console.log(b)

// 3\. Write a JavaScript program to filter numbers greater than 10.
// let b=a.filter(n=>n>10)
// console.log(b)


// 4\. Write a JavaScript program to filter numbers less than 50.
// let b=a.filter(n=>n<10)
// console.log(b)


// 5\. Write a JavaScript program to filter positive numbers from an array.
// let b=a.filter(n=>n>0)
// console.log(b)

// 6\. Write a JavaScript program to filter negative numbers from an array.
// let b=a.filter(n=>n<0)
// console.log(b)

// 7\. Write a JavaScript program to filter numbers between 10 and 50.
// let b=a.filter(n=>n>10 && n<50)
// console.log(b)


// 8\. Write a JavaScript program to filter numbers divisible by 5.
// let b=a.filter(n=>n%5==0)
// console.log(b)


// 9\. Write a JavaScript program to filter numbers divisible by both 2 and 3.
// let b=a.filter(n=>n%2==0 && n%3==0)
// console.log(b)

// 10\. Write a JavaScript program to filter numbers greater than the average.


// ## **String Level (11–17)**

// 11\. Write a JavaScript program to filter names starting with the letter A.
// let a=["arun","murgan",""]
// let b=a.filter(n=> n.startsWith("a"))
// console.log(b)

// 12\. Write a JavaScript program to filter names ending with the letter n.
// let b=a.filter(n=> n.endsWith("a"))
// console.log(b)

// 13\. Write a JavaScript program to filter words having more than 5 characters.
// let b=a.filter(n=> n.length>5)
// console.log(b)

// 14\. Write a JavaScript program to filter words having less than 5 characters.
// let b=a.filter(n=> n.length<5)
// console.log(b)


// 15\. Write a JavaScript program to filter names containing the letter a.
// let b=a.filter(n=> n.includes("a"))
// console.log(b)

// 16\. Write a JavaScript program to filter words starting with a vowel.
// let b=a.filter(n=>/^[aeiou]/i.test(n))
// console.log(b)

// 17\. Write a JavaScript program to remove empty strings from an array.
// let b=a.filter(n=>n!=="")
// console.log(b)



// ## **Array Level (18–22)**

// 18\. Write a JavaScript program to remove duplicate elements from an array using `filter()`.
// let a=[18]
// let b=a.filter((num,index,arr)=>{
//     return arr.indexOf(num)==index;
// });
// console.log(b)
// 19\. Write a JavaScript program to filter duplicate elements from an array.
// let b=a.filter((num,index,arr)=>{
//     return arr.indexOf(num)!==index;
// });
// console.log(b)

// 20\. Write a JavaScript program to filter truthy values from an array.
// let b=a.filter(n=>n)
// console.log(b)

// 21\. Write a JavaScript program to filter numbers that are both even and greater than 10.
// let b= a.filter(n=>n%2==0 && n>10)
// console.log(b)


// 22\. Write a JavaScript program to filter numbers that are divisible by 3 but not divisible by 2.
// let b= a.filter(n=>n%2!=0 && n%3==0)
// console.log(b)


// ## **Array of Objects Level (23–30)**

// 23\. Write a JavaScript program to filter students whose age is above 18.
// let a=[{name:"arun",age:"19"},
//     {name:"muruga",age:"20"}
// ]
// let b= a.filter( n=> n.age>18)
// console.log(b)


// 24\. Write a JavaScript program to filter students who scored 50 or more marks.
// let a=[{name:"arun",age:"19",mark:"20"},
//     {name:"muruga",age:"20",mark:"55"}
// ]
// let b= a.filter( n=> n.mark>=50)
// console.log(b)

// 25\. Write a JavaScript program to filter employees whose salary is greater than 30,000.
// let a=[{name:"arun",age:"19",salary:"30000"},
//     {name:"muruga",age:"20",salary:"35000"}
// ]
// let b= a.filter( n=> n.salary>3000)
// console.log(b)

// 26\. Write a JavaScript program to filter employees working in the IT department.
// let a=[{name:"arun",age:"19" ,department:"it"},
//     {name:"muruga",age:"20",department:"civil"}
// ]
// let b= a.filter( n=> n.department=="it")
// console.log(b)

// 27\. Write a JavaScript program to filter products whose price is below 10,000.
// let a=[{name:"arun",age:"19",price:10000},
//     {name:"muruga",age:"20",price:2000}
// ]
// let b= a.filter( n=> n.price<10000)
// console.log(b)

// 28\. Write a JavaScript program to filter products that are available.
// let a=[{name:"arun",age:"19",available:true},
//     {name:"muruga",age:"20",available:false}
// ]
// let b= a.filter( n=> n.available==true)
// console.log(b)

// 29\. Write a JavaScript program to filter users whose status is active.
// let a=[{name:"arun",age:"19",status:"active"},
//     {name:"muruga",age:"20",status:"inactive"}
// ]
// let b= a.filter( n=> n.status=="active")
// console.log(b)

// 30\. Write a JavaScript program to filter employees whose age is between 20 and 30.
let a=[{name:"arun",age:19,available:true},
    {name:"muruga",age:22,available:false}
]
let b= a.filter( n=> n.age>20 && n.age<30)
console.log(b)

// **My suggestion for fresher interviews:** Give extra practice to questions 1, 2, 7, 10, 13, 18, 21, 23, 25 and 29.

// Try solving all 30 independently in VS Code terminal using `node filename.js`.