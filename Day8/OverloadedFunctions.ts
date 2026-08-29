// Step 1: Write a signature of functions
// Step 2: Implement a function
// Step 3: Calling function

//Example 1: Different Parameter Tytpes (data types)

/*
function getInfo(id:number):number;
function getInfo(name:string):string;

function getInfo(param: number | string):string

{
 if(typeof param =="number"){
    return(`User Id is ${param}`);

 }
 else{
    return(`Name is ${param}`)
 }

}
console.log(getInfo(101));
console.log(getInfo("Test User"));

*/

//Example 2: Different Number of parameters

/*
function add(a:number,b:number):number;
function add(a:number,b:number,c:number):number;

function add(a:number, b:number, c?:number):number
{
    if(c!=undefined){
        return a+b+c;
    }
    return a+b;
}

console.log(add(10,20));
console.log(add(10,20,30));

*/

//Example 3: Different Return Types
/*
function processInput(input:string):string;
function processInput(input:number):number;

function processInput(input: string | number):string|number
{
   
    if(typeof input=="string"){
        return input.toUpperCase();
    }
    else{
        return input**2;
    }

}

console.log(processInput("abcde"));
console.log(processInput(10));
*/

//Example 4:

function greet(name:string):string;
function greet(age:number):string;
function greet(IsMarried:boolean):string;

function greet(value: string | number | boolean):string
{
    if(typeof value=="string")
    {
        return (`Heloo ${value}`);
    }
    else if (typeof value=="number")
    {
        return (`You are age ${value} old`);
    }
    else
    {
        let res:string=value?"Married":"Single";
        return res;
    }
}
console.log(greet("Hemanth"));
console.log(greet(20));
console.log(greet(true));
console.log(greet(false));