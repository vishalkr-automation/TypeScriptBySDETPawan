/*
    Arrays in TypeScript
    --------------------
    - An array is a special type of variable that stores multiple values.
    - The values can be of the same data type or different data types.
    - Arrays are declared using '[]' or the generic 'Array<T>' type.
    - Indexing starts from 0.
    - Arrays are an ordered collection of elements.
*/

//Approach 1: using leteral

/*
let names:string[]=[];   // Declaration

//Initialization/assigning values
names[0]="John";
names[1]="Smith";
names[2]="Peter";
names[3]="Scott";
*/

/*
let names:string[]=["John","Smith","Peter","Scott"];   // declaration+initialization

console.log(names);
*/

//Approach 2
/*
let empNames:Array<string>=["John", "Smith", "Peter", "Scot"];
console.log(empNames);
*/

//let empIds:Array<number>=[101,102,103,104];
//let data:Array<string|number>=["John",101,"Peter",102];    // Combination of String and Number

/*
let mixedData:Array<any>=["John",1,2,"smith",true,null];
console.log(mixedData[0]);
*/


//Example 1: Iterating over an array using a tradational for loop
//console.log("...... Employee .........")
/*
let empNames:Array<string>=["John", "Smith", "Peter", "Scot"];
console.log(empNames);

console.log(empNames.length);   //return size of the array

for(let i=0; i<empNames.length; i++)     //i<=empNames.length-1     anything we can use
{
    console.log(empNames[i]);
}
*/

//Example 2: Iterating through for ..... In loop
/*
let empIds:Array<number>=[101,102,103,104];

for(let i in empIds)
{
  console.log(empIds[i]);
}
*/
//Example 3: Iterating through for...of loop
//console.log(".......... Mixed data .............")

/*
let mixedData:Array<any>=["John",1,2,"smith",true,null];

for(let value of mixedData)
{
  
    console.log(value);
}

*/

//Example 4: passing an Array to the functions
// Search an element in an array using function

/*
function search(ele:number, arr:number[]):boolean
{
    for(let i=0; i<arr.length; i++){
        if(arr[i]==ele)
        {
            return true;
        }
    }
    return false;
}

let arr:number[]=[10,20,30,40,50];
console.log(search(30,arr));  //true
console.log(search(100,arr));  //false

*/

//Example 5: Functions takes an array and returns an array

function captilizaeArray(arr:string[]):string[]
{
let result:string[]=[];

    for(let i=0; i<arr.length; i++){
        result[i]=arr[i].toUpperCase();

    }
    return result;
}
let words:string[]=["smith","john","jolly"];
console.log(captilizaeArray(words));









