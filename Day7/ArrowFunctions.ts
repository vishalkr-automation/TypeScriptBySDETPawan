// Arrow Functions/Lambda Function

/*
    Lambda refers to anonymous functions in programming.
    Lambda functions are a concise mechanism to represent anonymous functions.
    These functions are also called as Arrow functions.

    There are 3 parts to a Lambda function.

    1. Parameters - A function may optionally have parameters
    2. The fat arrow notation/lambda notation (=>) - It is also called as the goes to operator
    3. Statements - represent the functions instruction set

    Syntax:

    let variable = (parameters) =>
    {
        // block of code
    }

    variable();
*/

//Example 1: Arrow Function with no parameters and no return type
/*
let greet=():void=>
{
console.log("Heloo TypeScript");
}
greet();
*/

//Example 2: Arrow Function with Parameters and reutun type
/*
  let summ=(a:number,b:number):number=>
  {
     return a+b;
  }
  console.log(summ(10,20));

  */

  //Example 3: Arrow function with implicit return
  /*
  let add=(a:number,b:number):number=>a+b;

  let multiply=(a:number,b:number):number=>a*b;

  console.log(add(10,20));
  console.log(multiply(10,20));
  */

  //Example 4: Arrow function with optional parameters

  //Note: If we make first paramter as optional 2nd paramter also should be optional
 
  /*
  let displayDetails=(id:number,name:string,mailId?:string):void=>
{
    console.log("Id:",id);
    console.log("Name:", name);
    console.log("MailId:",mailId);
    
}
displayDetails(2,"ABC");
displayDetails(3,"gdgdgd","dbhdhdh");

*/

//Example 5: Arrow function with defualt parameters

/*
let calculateDiscount=(price:number, rate:number=0.5):void=>

{
    let discount:number=price*rate;
    console.log(discount);

}

 calculateDiscount(1000,.30);
calculateDiscount(1000);
*/

//Example 6: Arrow function with Rest Parameters
let findElements=(...elements: (number | string)[])=>
{
    return elements.length;
}
console.log(findElements(1,2,"hdhh",6,"huhhh"));   
console.log(findElements(1, 2,3,4,5));  //we can pass only number
console.log(findElements("dhdh","dhdh","gdhdhhd"));