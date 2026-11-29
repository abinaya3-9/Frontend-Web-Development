
//nested if

//login validation
let userName = "abi";
let password = "392003";
if (userName == "abi") {
    if (password == "39") {
        console.log("Login Successfull")

    }
    else {
        console.log("Invalid Password")
    }
}
else {
    console.log("Invalid UserName")
}
//electricity
let unit = "250";
let bill;
if (unit <= 100) {
    console.log(unit * 1)
}
else {
    if (unit <= 200) {
        console.log((100 * 1) + (unit - 100) * 2)
    }
    else {
        console.log((100 * 1) + (100 * 2) + (unit - 200) * 3)

    }



}
//experince of bonus
let salary = "20000";
let experince = "1";
let bonus;
if (experince >= 5) {
    bonus = (salary * 10 / 100)
}
else {
    if (experince >= 3) {
        bonus(salary * 5 / 100)
    }
    else {
        bonus = 0;
    }
}
console.log("salary", salary)
console.log("Experince", experince)
console.log("Bonus", bonus)
//discount based  purchasing calculator
let amount = "200000"
let discount;
let finalAmount;
if (amount >= 50000) {
    discount = amount * 10 / 100
}
else {
    if (amount >= 100000) {
        discount = amount * 20 / 100

    }
    else {
        discount = 0;
    }

}
finalAmount = amount - discount;
console.log("Amount", amount)
console.log("discount", discount)
console.log("Final Amount", finalAmount)



//Atm  withdraw calculator Validation 
let pin = "12345"
let enterpin = "12345"
let balance = "30000"
let amount_withdraw = "3000"
if (enterpin == pin) {
    if (amount > 0) {




        if (amount_withdraw <= balance) {
            balance = balance - amount_withdraw;
            console.log("amount", amount_withdraw)
            console.log("balance", balance)





        }
        else {
            console.log("Balance Insufficient")

        }
    }

    else {
        console.log("Invalid Amount")

    }
}
else {
    console.log("Incorrect Pin")
}
//scholorship
let mark = "90";
let income = "100000";
let attendence = "85"
if (mark >= 85) {
    if (income <= 200000) {
        if (attendence >= 75) {
            console.log("Eligible for Scholorship")
        }
        else {
            console.log("Attendence is Low")
        }

    }
    else {
        console.log("Income is High")
    }

}
else {
    console.log("Mark is Low")
}
