// if condition

/*

if(condition)
{
  //statements
}

*/

//Example1: If age is greater than or equal to 18, the message "you are eligible for vote". you will be printed

//If condition

/*
let age1:number=20;

if(age1>=18){
    console.log("You are eligible for vote");
}

*/

// If else condition

/*

if(condition)
{
  statment1;
}
else
{
   statment2; 
} 

*/

//Example 2: Print number is even or odd

let num:number=10;

/*

if(num%2==0){
    console.log("Even number");
}
else{
    console.log("Odd Number");
}
*/

/*
if(num%2==0){
    console.log(`${num} Even number`);
}
else{
    console.log(`${num} Odd Number`);
}

*/

//Nested if-else condition
/*
if(condiion 1){
statements;
}
else if(condition 2){
statements;
}
else if(condition 3){
statements;
}
else{
    statements;
    }
*/

//Example 3: Depending on marks, display appropritae grade
/*
marks >=90    Grade A
marks >=75    Grade B
marks >=60    Grade C
Grade D
*/

/*
let marks:number=60;

if(marks >=90 && marks<=100){
    console.log("Grade A");
}
else if(marks>=75 && marks<=90){
    console.log("Grade B");
}
else if(marks>=60 && marks<=75){
    console.log("Grade C");
}
else{
    console.log("Grade D");
}
*/
//Example 4: Browser Selection

/*

let browser="chrome";

if(browser == "chrome"){
console.log("Browser is chrome");
}
else if(browser == "firefox"){
    console.log("Browser is firefox")
}
else if(browser == "safari"){
    console.log("Browser is Safari");
}
else{
    console.log("other brwoser");
}
    */

// Switch Case Statements

/*
switch(expression){
case value 1: statement;
              break;

case value 2: statement;
              break;
case value 3: statement;
              break;
default : statement;
}
*/

//Example 5: Depending on the value of day, print the correspoding day of the week

/*
let day: number = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Invalid day");
}

*/

//Example 6: The switch statement can also include expression
let x1:number=20, y1:number=5;

switch(x1-y1)
{
    case 0: console.log("Result Zero");
        break;
    case 5: console.log("Result is Five")
        break;
    case 10: console.log("Result is Ten")
        break;
    default: console.log("Result is something else")
}














