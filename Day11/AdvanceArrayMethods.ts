//======= foreach(), map(), filter(), reduce(), some(), every() =================

//1. forEach(): execute a function once for each array element
// It takes function as parameter

//syntax:  array.foreach(function(currentValue, index, array){})

//currentValue - The current element being processed in the array
//index (optional) - The index of the current element being processed in the array
//array (optional) - The array the current element belongs to

//Example 1: Get index of all the fruits along with value
export {};


let fruits:string[]= ['apple','banana','orange','mango','kiwi'];

console.log("Printing fruits along with index using for loop....")

for(let i in fruits){
    console.log(i, fruits[i]);
}


console.log("Printing fruits along with index using for...each method")

//anonymus function called in foreach function
/*
fruits.forEach(function(element,index){

    console.log(`${index}`,`${element}`)
});
*/
//using arrow function
fruits.forEach((element,index)=>{

    //console.log(`${index}`, `${element}`);

    console.log(index, element);

});

//Example 2: Print all the array elements in uppercase
fruits.forEach((element)=>{

    console.log(element.toUpperCase());
});

//2. map() - create a new array with result of calling the function on every element of the array
//It takes function as parameter
//Returns same number of elements that we have in original array

//syntax: array.map(function(currentvalue,index,array){})

//Example 1: Get Square of all numbers in an array. Ex- [1,2,3] then result should be [1,4,9]
let numbers:number[]=[1,2,3,4,5];
let squareNumber=numbers.map(function(element){

return (element * element);

})

console.log("Squared Numbers: ", squareNumber);  //[1,4,9,16,25]

//Example 2: Double each number -   [1,2,3,4,5] -> [2,4,6,8,10]
/*
 let DoubledNumbers=numbers.map((element)=>{
     return(element*2);
 })
 console.log("Doubled Number Values: ", DoubledNumbers);
*/

let DoubledNumbers=numbers.map((element)=>element*2); //If you have single return function inside the arrow function the {} and return statements are optional
 console.log("Doubled Number Values: ", DoubledNumbers);

 // 3. filter() - Creates a new array with all the elements that pass/satisfy the function
// It takes function as a parameter.
// Returns either same or fewer number of elements compared to original array.

//Syntax: arrays.filter(function(currentValue, Index, array));

//Example 1: Get only even number from an array
/*
let evenNumbers= numbers.filter((element)=>{
    return(element%2==0);
})
console.log("Printing Even number: ", evenNumbers);

*/
//Same function we will use in single line without curly brace
let evenNumbers= numbers.filter((element)=>(element%2==0));
console.log("Printing Even number: ", evenNumbers);    // [ 2, 4 ]

//Example: Get the only numbers greater than 3 from an array

let filteredNumbers=numbers.filter((num)=>num>3);
console.log("Numbers greater than 3: ", filteredNumbers); [4,5]

// 4. reduce() - Applies a function on every element of an array and returns a single value.
// Syntax: array.reduce(function(accumulator, currentValue, index, array){})

//Example 1: Get the total(sum) of all the elements in an array

/*
let total=0;   //here 0 is default value accumulator

for(let i=0; i<numbers.length; i++){

    total=total+numbers[i];
}
console.log("Sum of all the numbers: "+ total);  //15

*/
//Using reduced method

/*

let reducedResult=numbers.reduce((total,element)=>{
   return(total+element);
},0)   //here 0 is default value accumulator

console.log("Sum of elements of the array: "+ reducedResult);

*/

//same function w can write in single line
let reducedResult=numbers.reduce((total,element)=>total+element,0);  //here 0 is default value accumulator
console.log("Sum of elements of the array: "+ reducedResult);

// 5. some() - Checks if any element satisfies a condition
// Returns true if at least one element passes the condition, else false
// Syntax: array.some(function(currentValue, index, array){})

//Example 1: Check array contains negative values

let hasNegative=numbers.some((elelment)=>elelment<0);
console.log("Does Array contain negative value: ", hasNegative);


//Example 1: Check array contains negative values

let hasPostive=numbers.some((elelment)=>elelment>0);
console.log("Does Array contain Positive value: ", hasPostive);


// 6. every() - Checks if all elements satisfy a condition
// Returns true if all elements pass the condition, else false
// Syntax: array.every(function(currentValue, index, array){})

//Example 1: verify all numbers are only even number or not
let allEven=numbers.every((element)=>element%2==0);
console.log("Are all numbers are even? :", allEven);  //false

//Example 2:Verify all numbers are greater than 1 or not
let allGreaterThanOne=numbers.every((element)=>element>=1);
console.log("Are all the numbers greater than or equal to 1 or not? :", allGreaterThanOne);  //true

//Example 3:Verify all numbers are positive or not
let allNumbersPositiveOrNot=numbers.every((element)=>element>1);
console.log("Are all the numbers greater than or equal to 1 or not? :", allNumbersPositiveOrNot);













