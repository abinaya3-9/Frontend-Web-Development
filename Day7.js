// //Arrays
// let month=["jan","feb","march"]
// console.log(month)
// //index
// console.log(month[0])
// console.log(month[2])
// //length
// console.log(month.length)

// //array constructor
// let number=new Array(10,20,30)
// console.log(number)
// //array with different data types
// let details=["jan",1,"true","nila@gmail.com"]
// console.log(details)
// //using array form-separate letter
// let letter=Array.from("jan")
//     console.log(letter)
//     //push -data add end of the array
//     console.log(month)
//     console.log(month.length)
//     month.push("april")
//     console.log(month)
//     console.log(month.length)
//     //data update
//     month[1]="may"
//     console.log(month)
//     console.log(month[1])
//     //delete the data based on the index
//     console.log(month)
//     delete month[1]
//     console.log(month)
//     month.push("may")
//     console.log(month)
//     //pop delete the last element
    
//     console.log(month)
//     month.pop(month)
//     console.log(month)
    
// console.log(month.find(item=>item=="jan"))

//  console.log(month.findIndex(item=>item =="jan"))
// console.log(month.findLast(item=>item=="jan"))
// console.log(month.findLastIndex(item=>item=="april"))

// //iteration and transformation
// number.forEach(n=>console.log(n))
// number.forEach(n=>console.log(n*2))


//map
// let number=[1,2,3]
// let num=number.map(n=>n*2)
// console.log(num)
// square
// let number=[2,3,4,5]
// let num=number.map(n=>n*n)
// console.log(num)
//add 10 each number
// let a=[1,2,3,4,5]
// let num=a.map(n=>n+10)
// console.log(num)
//convert the name into lowercase,uppercase
// let a=["hello"]
// // let b=a.map(n=>n.toLowerCase())
// let c=a.map(n=>n.toUpperCase())
// console.log(c)
//multiply 5
// let a=[2,3,4]
// let c=a.map(n=>n*5)
// console.log(c)
// name length
// let a=["hello"]
// let c=a.map(n=>n.length)
// console.log(c)
//cube
// let a=[2,3,4]
// let b=a.map(n=>n*n*n)
// console.log(b)





// //filter
// let a=[1,2,3,4,5,6,7,8,9]
// let b=a.filter(n=>n%2==0)
// console.log("even",b)
//reduce
// let a=[1,2,3,4,5,6,7]
// let b=a.reduce((n,d)=>n+d,0)

// console.log(b)


//  Sorting and Reversing Methods
 
// sort(), reverse(), toSorted(), toReversed()


let a=[8,31,9,7,5]
//  let c=a.sort()
// // let c=a.sort((a,b)=>a-b)//ascending order
// let c=a.sort((a,b)=>b-a)//descending order
// console.log(c)//8-31=-22 its stay here it negative
//  31-9=28 its move the front positive//8,9,31
// 9-7 =2 postive the value move front //8,31,7,9 

// reverse()
// let c=a.reverse()
// console.log(c)
// tosorted()
// let c=a.toSorted()
// console.log(c)
// console.log(a)
// let c=a.toReversed()
// console.log(c)
// // Copying and Extracting Methods
 
// slice(), concat(), with(), toSpliced(), copyWithin()
// let c=a.slice(0,3)
// let b=[2,4,5,6]
// let c=a.concat(b)
// let c=a.with(1,22)
// let c=a.toSpliced(0,3)
// let c=a.copyWithin(0,2)
// console.log(c)
let month=[["jan"],"feb","march"]
// let c=month.join(", ")
// console.log(c)
// let d=a.toString()
// console.log( d)
// console.log( typeof(d))
// let n=month.every(n=> n.toString())

// let n=month.some(n=> n.toString())

let c=month.flat()

console.log(c)
//array is array
let b="hello"
console.log(Array.isArray(b))
// convert a string into array
console.log(Array.from(b))
//array of
let num=Array.of(1,2,3)
console.log(num)
for(let i=0;i<=a.length;i++){

    console.log(a[i])


}
a.shift(2)
console.log(a)
a.unshift(5)
console.log(a)
















