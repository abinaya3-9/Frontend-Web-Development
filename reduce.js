// # **JavaScript reduce() – 30 Fresher Practice Questions**

// **Level 1 – Basic**

// 1. Find the sum of all numbers in an array.

//  [let a=[10,20,35,40,5,3]
// let b=a.reduce((sum,n)=>{
//     return sum+n},0
// )
// console.log(b)
// 2. Find the product of all numbers in an array.
// let b=a.reduce((p,n)=>{
//     return p*n
// },1)
// console.log(b)

// 3. Find the largest number in an array.
// let b=a.reduce((s,n)=>{
//     return  n>s?n:s
    
// },0)
// console.log(b)
// 4. Find the smallest number in an array.
// let b=a.reduce((s,n)=>{
//     return n<s?n:s
// })
// console.log(b)
// 5. Find the average of all numbers.
// let b=a.reduce((s,n)=>{return s+n},0)
// console.log(b/a.length)

// 6. Count the total number of elements.

// let b=a.reduce((s,n)=>{
//     return  s+1

// },0)
// console.log(b)
// 7. Find the sum of even numbers.
// let b=a.reduce((s,n)=>{if(n%2==0){
//     return s+n}
   
    
// },0
// )
// console.log(b)
// 8. Find the sum of odd numbers.
// let b=a.reduce((s,n)=>{if(n%2!==0){
//     return s+n}
//     return s
  
   
    
// },0

// )
// console.log(b)


// 9. Count the even numbers.
// let b=a.reduce((s,n)=>{if(n%2==0){
//     return s+1}
//     return s
   
    
// },0

// )
// console.log(b)

// 10. Count the odd numbers.
// let b=a.reduce((s,n)=>{if(n%2!==0){
//     return s+1}
//     return s
   
    
// },0

// )
// console.log(b)

// **Level 2 – Intermediate**

// 11. Convert an array of strings into a single string.
// let a=["apple","orange","mango"]
// let b=a.reduce((s,n)=>{return s+n+" ";},"")
// console.log(b)



// 12. Find the total length of all words.
// let b=a.reduce((s,n)=>{
//     return s+n.length
// },0
// )
// console.log(b)

// 13. Find the longest word in an array.
// let b=a.reduce((s,n)=>{
//     return n.length>s.length?n:s
// })
// console.log(b)

// 14. Find the shortest word in an array.
// let b=a.reduce((s,n)=>{
//     return n.length<s.length?n:s
// })
// console.log(b)
// 15. Count the total characters in a string using reduce().
// let a="hello"
// let b=a.split("").reduce((s,n)=>{
//  return  s+1
// },0)
// console.log(b)

// let b=a.split("").reduce((s,n)=>{
//      if("aeiou". includes(n)){
//         return s+1
//      }
//      return s

// },0)
// console.log(b)

// 16. Reverse a string using reduce().
// let b=a.split("").reduce((s,n)=>{
//  return  n+s
// })
// console.log(b)

// 17. Find the sum of squares of all numbers.
//  let b=a.reduce((s,n)=>{
//    return  a+n*n
    
//  },0)
// console.log(b)


// 18. Find the sum of cubes of all numbers.

// let b=a.reduce((s,n)=>{
//    return  a+n*n*n
    
//  },0)
// console.log(b)

// 19. Remove duplicate values from an array.
// let a=[1,2,2,3,3,4]
// let b=a.reduce((s,n)=>{
//     if(!s.includes(n)){
//         s.push(n)

//     }
//     return s
// },[])
// console.log(b)
// 20. Convert a 2D array into a 1D array.
// let a=[[1,2],[2,3],[3,4]]
//  let b=a.reduce((s,n)=>{return s.concat(n)},[])
//  console.log(b)


// **Level 3 – Fresher Interview**

// 21. Count positive numbers in an array.
let a=[1,2,-3,4]
// let b=a.reduce((s,n)=>{
//    if(n>0)
//    {
//       return s+1
//    }
//    return s
   
// },0)
// console.log(b)
// 22. Count negative numbers in an array.
// let b=a.reduce((s,n)=>{
//    if(n<0)
//    {
//       return s+1
//    }
//    return s
   
// },0)
// console.log(b)
// 23. Separate even and odd numbers into two arrays.
let b=a.reduce((s,n)=>{
   if(n%2==0){
      s.even.push(n)
   }
   else{
      s.odd.push(n)
   }
   return s 

},{even :[],odd :[]})
console.log(b)
// 24. Count how many times each number appears.
// 25. Find the total price of products.
// 26. Calculate the total salary of employees.
// 27. Count students who passed (mark >= 40).
// 28. Calculate the total shopping cart amount (price × quantity).
// 29. Group students based on their department.
// 30. Find the most repeated number in an array.

// **Practice rule:** Solve all 30 using `reduce()` only. Run each program in VS Code terminal using `node reduce.js`.