//Named Function: A Function that is declared with a name

/*
function functionName(parameter):returnType{
//block of code
}

functionName(); //calling the function or declaring the function

*/

//Example 1: Named Function with no parameters and no return type
/*
function display():void{
    console.log("welcome");
}
display();
*/
//Example 2: Named Function with parameters and return type

/*
function addNumber(x:number, y:number):number{
  return x+y;
}

let res1=addNumber(10,20);
console.log(res1);
*/

//Example 3: Named Function with rest parameters
//Rest Paramter do not restrict the number of values paa to function

/*
function addNumber(...nums:number[])
{
    let i;
    let sum:number=0;

    for(i=0; i<nums.length; i++){
        sum =sum+nums[i];
    }
    console.log("Sum of Numbers", sum);
}

addNumber(2,3);
addNumber(2,3,4);
addNumber(2,3,4,5,6);
*/

//Example 4: Named Function with Rest Parametrs - multiple types

/*
function findElements(...elements: (number | string)[]){
    return elements.length;
}
console.log(findElements(1,2,"hdhh",6,"huhhh"));   
console.log(findElements(1, 2,3,4,5));  //we can pass only number
console.log(findElements("dhdh","dhdh","gdhdhhd"))   //we can pass only strings

*/

//Named Function with optional parameters
/*
function displayDetails(id:number,name:string,mailId?:string):void
{
    console.log("Id:",id);
    console.log("Name:", name);
    console.log("MailId:",mailId);
    
}
// displayDetails(2,"ABC");
displayDetails(3,"gdgdgd","dbhdhdh");
*/


/*

function displayDetails(id:number,name:string,mailId?:string):void
{
    console.log("Id:",id);
    console.log("Name:", name);

    if(mailId !=undefined){
    console.log("MailId:",mailId);
    }
    
}
 displayDetails(2,"ABC");
displayDetails(3,"gdgdgd","dbhdhdh");

*/

//Example 6: Named function with defualt parameters
function calculateDiscount(price:number, rate:number=0.5):void{
    let discount:number=price*rate;
    console.log(discount);

}

// calculateDiscount(1000,.30);
calculateDiscount(1000)