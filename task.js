//celsius to fahrenhiet
// let celsius=32
// let fahrenhiet=(celsius*9/5)+32
// console.log(fahrenhiet)

//fahrenhiet to celsius
// let fahrenhiet=22
// let celsius=(fahrenhiet-32)*3/5
// console.log(celsius)

//simple interest
// let principle=20000
// let rate=2
// let time=1
// let simpleInterest=(principle*rate*time)/100
// console.log("SimpleInterest",+simpleInterest)
// console.log("Total amount",principle+simpleInterest)

// compound interest
// let principle=200000
// let rate=2
// let time=2
// let amount=principle*Math.pow((1+rate/100),time)
// let compundInterst=principle-amount
// console.log("Principle",principle)
// console.log("Interst",rate)
// console.log("Time",time)
// console.log("Amount",amount)
// console.log("compoundInterest",compundInterst)

//salary clculator
// let salary=20000
// let hra=salary*0.15
// let allowance=salary*0.10
// let grossSalary=salary+hra+allowance
// let tax=grossSalary*0.10
// let netSalary=grossSalary-tax
// console.log(netSalary)

// age clculation
// let birthYear=2003
// let currentYear=2026
// let age= currentYear-birthYear
// console.log(age)


//Eligible to vote
// let age=20
// if(age>=18){
//     console.log("Eligible for vote")

// }
// else{
//     console.log("Not Eligible for vote")
// }

//even or odd
// let n=20
// if(n%2==0){
//     console.log("even")
// }
// else{
//     console.log("odd")
// }

// leap year or not
// let year=2026
// if(year%4==0){
//     console.log("Leap Year")
// }
// else{
//     console.log("Not a Year")
// }

//multipe table
// let n=10
// for(let i=1;i<=n;i++){
//     console.log(i+" * 2  =",+i*2)
// }

//factorial
// let n=5
// let fact=1
// for(let i=1;i<=n;i++){
//     fact=fact*i
// }
// console.log(fact)

//prime number
// let n=4
// isPrime=true
// for(let i=2;i<7;i++){
//     if(i%n==0){
//         isPrime=false
//         break;

//     }
    
// }
// if(isPrime==true){
//     console.log("Number is prime")
// }
// else{
//     console.log("Number is not a prime")
// }

//palindrome or not palindrome
// let n=1212
// let digit
// let reverse=0
// let original=n
// while(n>0){
//     digit=n%10
//     reverse=reverse*10+digit
//     n=Math.floor(n/10)
// }
// if(original===reverse){
//     console.log("Number is plaindrome")

// }
// else{
//     console.log("Number is not plaindrome")
// }

// reverse Number
// let n=1212
// let digit
//  let reverse=0
//  while(n>0){
//      digit=n%10
//      reverse=reverse*10+digit
//   n=Math.floor(n/10)
//  }
//  console.log(reverse)

// Amstrong Number
// let n=121
// let original=n
// let sum=0
// while(n>0){
//     let digit=n%10
//     sum=sum+(digit*digit*digit)
//     console.log(sum)
//     n=Math.floor(n/10)
// }
// if(original===sum){
//     console.log("Number is Amstrong")
// }
// else{
//     console.log("Number is not Amstrong")
// }

// Fibonacci Series
// let n=10
// let first=0
// let second=1
// for(let i=1;i<=n;i++){
//     console.log(first)
//     let next=first+second
//     first=second
//     second=next

// }

//reverse a string
// let a="hello"
// let word=a.split("").reverse().join("")
// console.log(word)

// //km to miles
// let km=10
// let miles=km *0.621371;
// console.log(" km " +km  +" is to " +miles+ " miles")

//miles to km
let miles=10
let km=miles*1.60934;
 console.log(" miles " +miles +" is to " +km+ " km")





