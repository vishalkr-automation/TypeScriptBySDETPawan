//A callback function : A function passed as an argument to another function and executed later.

//Example 1:

/*
//callback function
function showMessage(message:string)
{
    console.log(message);
}

//Function that take callback function as parameter
function greet(name:string,callback:(message:string)=>void)
{

    console.log(name);
    callback("Hello");      //executing the callback function
}

greet("John",showMessage);

*/

//Example 2: 

//callback function
function displayResult(result:number):void
{
    console.log(result);
}

function sum(a:number,b:number,callback:(result:number)=>void)
{
    let result=a+b;
    callback(result);
}


sum(10,20,displayResult);

