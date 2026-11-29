// object literal

// let food={
//     morning:"breakfast",
//     afternoon:"Lunch",
//     night:"dinner"

// }
// console.log(food)
// console.log(typeof(food))


// create a new object
// let month=new Object()
// month.jan="1"
// month.feb="2"
// console.log(month)

// constructor  Function
function display(id,name,course){
    this.id=id
    this.name=name
    this.course=course
}
let s1=new display(1,"arun","cs")
console.log(s1)

