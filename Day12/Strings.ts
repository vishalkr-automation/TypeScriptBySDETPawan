// string - Text value or a combination of characters
/*
1. Single Quote - String literal ('SingleQuote')
2. Double quote - String literal ("DoubleQuote")
3. backtick (`) - String template - `When we try to use a string variable inside another sting value ${variable}`
// index in string starts with 0

'' or "" or `` (backtick)
*/
export{};

//Declaration of strings
let str1:string='This is a string with single quote';
let str2:string="This is a string with double quote";
let str3:string=`This is a string with back tick`;
console.log(str1);
console.log(str2);
console.log(str3);

//When to use back tick
let num:number=10;
console.log("Number is:", num); //10 //valid
console.log("Number is: ${num}"); //not valid
console.log('Number is: ${num}'); //not valid
console.log(`Number is: ${num}`); // valid

//String Methods
let str:string="Heloo, TypeScript!";

//1. length - find the length of the string (how many number of characters)
console.log("Length of the String: ", str.length);

//2. toUpperCase() and toLowerCase() -
console.log("Upper case: ", str.toUpperCase());  //HELOO, TYPESCRIPT!
console.log("Lower Case: ", str.toLowerCase());  // heloo, typescript!


//3. charAt(index) - charAt method takes index as parameter and return thr character of string
//indexOf("string") - indexOf method takes string as parameter and return string

console.log("Charcter at 4th index: ", str.charAt(4)); //o
console.log("Index of Type: ", str.indexOf('Type'));  //7

//4. substring(starting index, ending index)
//ending index is exclusive
//"Heloo, TypeScript!"
console.log(str.substring(0,5)); //Heloo

//5. includes(): returns true or false (boolean)
//string value is case senstive
console.log(str.includes("abc")); //false
console.log(str.includes("TypeScript")); //true
console.log(str.includes("Typescript")); //false - case senstive


//6. startswith() and endswith() - returns a boolean value (true/false)
console.log(str.startsWith("Heloo")); //true
console.log(str.endsWith("!")); //true

//7. replace() 
//"Heloo, TypeScript!
console.log(str.replace("TypeScript","World"));

//8. split() - Break the strings into multiple parts based on delimeter, returns an array
//"Heloo, TypeScript!
let words:string[]=str.split(" "); //split the string based on array
console.log(words);

//Ex2:
let mystring:string="abc@gmail.com,xyzabc,abc";
let arr= mystring.split(",");
console.log("email:", arr[0]);
console.log("password:", arr[1]);

//9. trim() - remove space both begning and end
// trimStart() - remove space start of the string
// trimEnd()  - remove space of end of the string

mystring="  welcome to typescript  ";
console.log("Original string:",mystring); //  welcome to typescript  
console.log("trim string:",mystring.trim()); // "welcome to typescript"
console.log("trimStart string:",mystring.trimStart()); // "welcome to typescript  "
console.log("trimEnd string:",mystring.trimEnd());//"  welcome to typescript"


//10. concat()
str1="welcome";
str2="to typescript";
str3=" and javascript";

console.log("After concatenation:", str1.concat(str2)); // welcometo typescript
console.log("After concatenation:", str1+str2); // this is alternative but not recomended
console.log("welcome".concat("to typescript")); //welcometo typescript
console.log(str1.concat(str2).concat(str3)); //welcometo typescript and javascript


// Concept of string immutability (immutable - cannot change original)
//num=10;

let res=num+5;
console.log(res); //15
console.log(num);;//10

str1="welcome";
let modifiedstring=str1.concat("to typescript");
console.log(str1); //welcome


//Multiline string with backtik `` operator
let multilinestring = `welcome
                       to typescript`
console.log(multilinestring);
























