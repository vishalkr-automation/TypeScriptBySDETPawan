let numbers:number[]=[1,2,3,4,5];
let fruits:string[]=["appple","orange","banana","mango"];

console.log("Numbers Array", numbers);   //[ 1, 2, 3, 4, 5 ]
console.log("Fruits Array", fruits);    //[ 'appple', 'orange', 'banana', 'mango' ]

//length - attribute (not a method)  - it returns size of array

console.log("size of numbers of array: ", numbers.length);  //5
console.log("size of numbers of array: ", fruits.length);  //4

//1. push() - add single/multiple elements to the end of the array
// Syntax : array.push(element1......elementN)

numbers.push(6,7);
console.log("After push():", numbers);

//2. pop() - Removes the last element of the array
//Syntax: array.pop()
let lastFruit=fruits.pop();
console.log("After pop(): ", fruits);       //[ 'appple', 'orange', 'banana' ]
console.log("Removed fruit is: ", lastFruit);    // mango

//3. shift() - removes the first element of the array
//Syntax: array.shift();

let firstNumber=numbers.shift();
console.log("After Shift(): ", numbers);         //[ 2, 3, 4, 5, 6, 7 ]
console.log("Removed Number: ", firstNumber);   // 1

//4. unshift - Adds single/multiple elements to the begning of an array
// Syntax: array.unshift(element1.......elementN)

fruits.unshift("kiwi","pear");     
console.log("After unshift()", fruits);    //[ 'kiwi', 'pear', 'appple', 'orange', 'banana' ]

//5. concat() - Combines two or more ararys
//Syntax: array.concat(array1.......arrayN)
let combineArray=numbers.concat([8,9],[10]);

// 6. slice() - Extracts a section of an array
// Starting Index starts from Zero
// Ending Index will be exclusive. Ex: If 3 is Ending Index It will consider 2  (3-1=2)
// Syntax: array.slice(start, end)

console.log("************** Afetr Sclice *********************")
let extractedArray = fruits.slice(1,3);
console.log("After Slice(): ", extractedArray);     //[ 'pear', 'appple' ]

//7. splice() - add/removes elements from array (from everywhere)
// syntax: array.splice(start, deletecount, item1, .....itemN)

console.log("Current elements in fruits array: ", fruits);   //[ 'kiwi', 'pear', 'appple', 'orange', 'banana' ]

let removedElements=fruits.splice(1,2);  //here 1 is starting index, 2 is represent how many elements to be removed
console.log("After slice(): ", fruits); //[kiwi, banana, orange]
console.log("After Slice(1,2): ",removedElements);   //[ 'pear', 'appple' ]

//Example 2: Adding elements using splice method
fruits.splice(1,0,"pineapple,grapes");
console.log("After sclice(1,0,'pineapple','grapes'): ",fruits);  [ 'kiwi', 'pineapple,grapes', 'orange', 'banana' ]

//Example 3: Remove and addling both of the actions using splice() method

fruits.splice(1,2,'mango','cherry');
console.log("After splice(1,2,'mango','cherry'): ", fruits);  //[ 'kiwi', 'mango', 'cherry', 'banana' ]

//8. IndexOf() - find the index of the element, if element not found return -1
// Syntax - array.idexOf(SearchElement) Or array.idexOf(SearchElement, startingIndex)

//Example 1: 
console.log(fruits); // [ 'kiwi', 'mango', 'cherry', 'banana' ]
let bananaIndex=fruits.indexOf('banana');
console.log("Index of banana: ", bananaIndex); //3

//Example 2:
let papayaIndex=fruits.indexOf('papaya');
console.log("Index of Papaya: ", papayaIndex);   //-1   if element is not available then return -1

//Example 3: 
let bananaIndex1=fruits.indexOf('banana', 2); // -it will start searching the element from 2
console.log("Index of banana: ", bananaIndex1);  //3

//9. Includes(): checks if element exist
//It retuns true/false
//syntax: array.includes(searchElement, fromIndex)

let isAppleExist=fruits.includes('apple');
console.log("Check if Apple exist in Fruits array: ", isAppleExist);  //false

let isBananaExist=fruits.includes('banana');
console.log("Check if Apple exist in Fruits array: ", isBananaExist);  //true

//10. toString(): converts array to string
//syntax: array.tostring()

console.log(numbers);     //[ 2, 3, 4, 5, 6, 7 ]
console.log("Converted Attay to String: ", numbers.toString());    // 2,3,4,5,6,7

let myarray:string[] = ['w','e','l','c','o','m','e'];
console.log("Orignal myArray: ", myarray);

let str:string=myarray.toString();     //[ 'w', 'e', 'l','c', 'o', 'm', 'e']
console.log("Converted String: ", str);    // w,e,l,c,o,m,e
















































