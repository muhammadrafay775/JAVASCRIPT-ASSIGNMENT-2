// javascript assignment 2  — if / else / else if

// Question 1
let num = 7;
if(num % 2 === 0){
    console.log("is even" + num); 
}else{
    console.log("is odd" + num); 
}

// Question 2
let number2 = -5;
if (number2 > 0) {
    console.log("Positive number");
} else if (number2 < 0) {
    console.log("Negative number");
} else {
    console.log("Zero");
}

// Question 3
let a = 15
let b = 20
if(a == b){
    console.log("A is lower =" + a);
}else{
    console.log("B is bigger =" + b);
}

// Question 
let marks = 35;
if (marks >= 40) {
    console.log("Passed");
} else {
    console.log("Failed");
}

// Question 5
let age = 14;
if (age <= 12) {
    console.log("Child");
} else if (age <= 17) {
    console.log("Teenager");
} else {
    console.log("Adult");
}

// Question 6
let karachi = 38;
let lahore = 42;
if (karachi > lahore) {
    console.log("Karachi is hotter");
} else if (lahore > karachi) {
    console.log("Lahore is hotter");
} else {
    console.log("Both cities have same temperature");
}

// Question 7
let bill = 750;
if (bill >= 1000) {
    console.log("10% discount applied");
} else if (bill >= 500) {
    console.log("5% discount applied");
} else {
    console.log("No discount");
}

// Question 8
let battery = 18;
if (battery >= 50) {
    console.log("Battery Good");
} else if (battery >= 20) {
    console.log("Battery Low, plug in soon");
} else {
    console.log("Critical! Plug in now!");
}

// Question 9
let day = 6;
if (day >= 1 && day <= 5) {
    console.log("Weekday, go to school");
} else if (day >= 6 && day <= 7) {
    console.log("Weekend, enjoy!");
} else {
    console.log("Invalid day");
}

// Question 10
let speed = 95;
if (speed < 60) {
    console.log("Safe driving");
} else if (speed <= 80) {
    console.log("Slight overspeed, warning");
} else if (speed <= 120) {
    console.log("Fine: Rs 500");
} else {
    console.log("Heavy fine: Rs 2000 + license cancelled");
}

// Question 11
let units = 150;
let rate;
if (units <= 100) {
    rate = 5;
} else if (units <= 300) {
    rate = 10;
} else {
    rate = 20;
}
let totalBill = units * rate;
console.log("Total bill: Rs " + totalBill);

// Question 12
let username = "student";
let password = "abc123";
if (username !== "student") {
    console.log("Username not found");
} else if (password !== "abc123") {
    console.log("Wrong password");
} else {
    console.log("Login successful!");
}

// Question 13

let side1 = 5;
let side2 = 5;
let side3 = 8;
if (side1 === side2 && side2 === side3) {
    console.log("Equilateral triangle");
} else if (
    side1 === side2 ||
    side1 === side3 ||
    side2 === side3
) {
    console.log("Isosceles triangle");
} else {
    console.log("Scalene triangle");
}

// Question 14
let items = 12;
let isMember = false;
if (items >= 10 && isMember === true) {
    console.log("20% discount");
} else if (items >= 10 && isMember === false) {
    console.log("10% discount");
} else if (items < 10 && isMember === true) {
    console.log("5% discount");
} else {
    console.log("No discount");
}

