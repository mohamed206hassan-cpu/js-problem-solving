//1. Personalized Greeting

var name = prompt("enter your name");
var age = Number(prompt("enter your age"));
var born = 2026 - age ;
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + born);

//2. Currency Converter

var egp = Number(prompt('enter amount in EGP'));
USD = Math.round((egp /47.22)*100)/100;
EUR = Math.round((egp /54.35)*100)/100;
GBP = Math.round((egp /61.95)*100)/100;
console.log(
    egp + " EGP = " + USD + " USD , " + EUR + " EUR , " + GBP + " GBP"
);

//3. Even or Odd

var num = Number(prompt("enter number"));
if(num % 2 ==0){
    console.log(num +" is an even number");
}
else{
    console.log(num + " is an odd number");
}

//4. Time of Day Greeting

var hour = Number(25);
if(hour >= 0 && hour <= 11){
    console.log("Good morning!");
}else if(hour >= 12 && hour <= 17){
     console.log("Good afternoon!");
}
else if(hour >= 18 && hour <= 23){
     console.log("Good evening!");
}
else {
    console.log(
        "plz enter number between 0 to 23"
    );
}

//5. Average Score Calculator

var score1 = Number(prompt("enter score1"));
var score2 = Number(prompt("enter score2"));
var score3 = Number(prompt("enter score3"));
var avg =Math.round(((score1 +  score2 +  score3 ) / 3)*100) / 100 ;
if(avg >= 50){
    console.log("Average:"+ avg + " status : pass");
}
else{
    console.log("Average:"+ avg + " status : fail");
}

//6. Simple Calculator

var num1 = Number(prompt("enter number 1"));
var num2 = Number(prompt("enter number 2"));
var oper = prompt("enter operator");
switch(oper){
    case "+":
        console.log(num1+ " + " + num2 +" = " + (num1 + num2));
        break;
    case "-":
        console.log(num1+ " - " + num2 +" = " + (num1-num2));
        break;
    case "*":
        console.log(num1+ " * " + num2 +" = " + (num1*num2));
        break;
    case "/":
        console.log(num1+ " / " + num2 +" = " + (num1/num2));
        break;
    default:
        console.log("invaild operator");    
} 

//7. Multiplication Table

var num = Number(prompt("enter number"));
for(var i=1;i<=10;i++){
    console.log(num+" * " + i + " = "+( num * i ));
}

//8. Even Numbers Printer

for(var i =2 ;i<=10;i+=2){
    console.log(i);
}  

//9. Factorial Calculator

var result = 1;

for (var i = 5; i >= 1; i--) {
    result = result * i;
}
console.log(result);

//10. Smallest Integer Finder

var n = 1;
while (n * n <= 50) {
    n++;
}
console.log(n);

//11. Value Swapper

var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));1
num3 = num1 + num2;
num2 = num3 - num2;
num1 = num3 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

//12. Movie Access Checker

var age = Number(prompt("Enter your age:"));
var hasTicket = prompt("Do you have a ticket? (yes/no)");

if ((age >= 18) || ( hasTicket === "yes")) {
    console.log("Access granted: true");
}
else {
    console.log("Access granted: false");
}
 
// 13. Largest Number Finder

var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));

if (a > b) {
    if (a > c) {
        console.log("Largest number is: " + a);
    }
    else {
        console.log("Largest number is: " + c);
    }
}
else {
    if (b > c) {
        console.log("Largest number is: " + b);
    }
    else {
        console.log("Largest number is: " + c);
    }
}

//14. Salary Calculator

var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));
var regularSalary;
var overtimeSalary;
var totalSalary;

if (hours > 40) {
    regularSalary = 40 * rate;
    var overtimeHours = hours - 40;
    overtimeSalary = overtimeHours * rate * 1.5;
}
else {
    regularSalary = hours * rate;
    overtimeSalary = 0;
}
totalSalary = regularSalary + overtimeSalary;
console.log("Regular: $" + regularSalary + ", Overtime: $" + overtimeSalary + ", Total: $" + totalSalary);

//15. BMI Calculator
var weight = Number(prompt("Enter your weight in kg:"));
var height = Number(prompt("Enter your height in meters:"));
var bmi = weight / (height * height);
var category;
if (bmi < 18.5) {
    category = "Underweight";
}
else if (bmi < 25) {
    category = "Normal weight";
}
else if (bmi < 30) {
    category = "Overweight";
}
else {
    category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category);

//16. Shopping Cart Total

var amount = Number(prompt("Enter purchase amount:"));
var tax = amount * 0.10;
var discount = 0;
var finalPrice;
if (amount > 100) {
    discount = amount * 0.05;
}
finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount +", Tax: $" + tax +", Discount: $" + discount +", Final: $" + finalPrice);

//17. ATM Simulator

var currentBalance = 500;
var operation = Number(prompt("Choose an operation:\n1: Balance\n2: Withdraw\n3: Deposit"));
var amount;
switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;
    case 2:
        amount = Number(prompt("Enter withdrawal amount:"));
        if (amount > 0 && amount <= currentBalance) {
            currentBalance = currentBalance - amount;

            console.log("Withdrew $" + amount +
                ". New balance: $" + currentBalance);
        }
        else {
            console.log("Invalid amount or insufficient balance.");
        }
        break;
    case 3:
        amount = Number(prompt("Enter deposit amount:"));

        if (amount > 0) {
            currentBalance = currentBalance + amount;

            console.log("Deposited $" + amount +
                ". New balance: $" + currentBalance);
        }
        else {
            console.log("Invalid deposit amount.");
        }
        break;

    default:
        console.log("Invalid operation!");
}

//18. FizzBuzz

for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }
}

//19. Star Pattern Printer

var rows = Number(prompt("Enter number of rows:"));

for (var i = 1; i <= rows; i++) {
    var pattern = "";
    for (var j = 1; j <= i; j++) {
        pattern += "*";
    }
    console.log(pattern);
}

//20. Sum of Digits

var num = prompt("Enter a number:");
var sum = 0;
for (var i = 0; i < num.length; i++) {
    var digit = Number(num[i]);
    sum = sum + digit;
}
console.log("Sum of digits: " + sum);
