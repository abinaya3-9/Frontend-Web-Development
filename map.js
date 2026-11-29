//1. Double every number
// let number=[1,2,3,4,5]
// let result=number.map(function(num){
//     return num*num
// });
// console.log(result)

//2. Square every number
// let result=number.map(function(n){
//     return n*n
// })
//  console.log(result)

//3. Cube every number
// let result=number.map(function(num){
//     return num*num*num
// });
//  console.log(result)

//4. Add 10 to every number
// let r=number.map(function(n){
//     return n+10
//});
//console.log(r)

//5. Subtract 5 from every number
 a=[23,45,67,78,89]
// let r=a.map(function(n){
//     return n-5

// });

// console.log(r)

//6. Convert positive numbers to negative
// let a=[1,2,3,4,5]
// let b=a.map((n)=> {return -n})
// console.log(b)

// 7. Convert Celsius to Fahrenheit
// let a=[32]
// let b=a.map((n)=> {return ((a*9/5)+32)});
// console.log(b)



//8. Convert strings to uppercase
// let s=["hello","welcome"]
// let r=s.map((n)=>n.toUpperCase ());
// console.log(r)

//9. Convert strings to lowercase
// let a=["Hello","welcome"]
// let b=s.map((n)=>n.toLowerCase());
// console.log(b)

//10. Find length of each word
// let a=["hello","welcome"]
// let b=a.map((n)=>n.length)
// console.log(b)

//11.Add greeting to names
// let a=["arun","muraga"]
// let b=a.map((n)=>
//     console.log("welcome " + n));

//12. Add Mr. before every name
//  let a=["arun","muraga"]
// let b=a.map((n)=>
//     console.log("Mr " + n));

//13. Convert numbers to strings
// let a=[1,2,3,4,5]
// let b=a.map((n)=>
// console.log(n.toString()))
// console.log(typeof(b))

//14. Check even or odd
// let a = [2, -4, 3, 0, 7]
// let b=a.map((n)=>{ return n%2==0? "even":"odd";});
// console.log(b)


//15. Check positive or negative
// let b=a.map((n)=>{
//     return n>0?"positive":n<0?"negative":"zero"
// })
// console.log(b)

// 16. Add GST (18%)
// let a=[20000]
// let b=a.map((n)=>n+(n*18/100))
// console.log(b)
// 17. Calculate 10% discount
// let b=a.map((n)=>n-(n*10/100))
// console.log(b)

// 18. Convert marks to pass/fail
//  let a=[35,45]
// let b=a.map((n)=>{
//    return  n>35?"pass":"fail"
// });
// console.log(b)

// 19. Add 5 bonus marks
// let b=a.map((n)=>
//    n+5
//  );
//  console.log(b)

//20. Get first letter of each name
// let b=a.map((n)=>n[0] );
// console.log(b)

// 23. Get only names from objects
//  let a=[{id:"1",name:"arun",age:22}]
// let b=a.map((n)=>n.name)
// console.log(b)
// 24. Get ages from objects
// let b=a.map((n)=>n.age)
// console.log(b)

//25. Increase employee salary
// let  a=[20000,30000]
// let r=a.map((n)=>n+5000);
// console.log(r)
// 28. Calculate percentage
let b=a.map((n)=>n +" %" )
console.log(b)



//29. Create multiplication table (×2)
//  let a=[1,2,3,4,5]
// let b=a.map((n)=>
// console.log(n +" * 2 ="+ n*2))
// 30. Real fresher example – student details
// let b=a.map((n)=>{
//     console.log( "id : "+n.id  + "  name :" + n.name)
// })

