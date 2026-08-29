let a:number=10, b:number=20;

//Arethmatic Operations

/*

console.log(a+b);
console.log(b-a);
console.log(a*b);
console.log(b/a);
console.log(b%a);
console.log(5**2);

*/
console.log("**************** Arithmatic Operator *******************")
//Assignment Operator
a =10;
b =5;

// a = a+b;
// console.log(a);

// a+=b;
// console.log(a);

// console.log(a+=b);

//Shorthand operator

console.log(a+=b);    //a=a+b;
console.log(a-=b);    //a=a-b;
console.log(a*=b);     //a=a*b;
console.log(a/=b);     //a=a/b;
console.log(a%=b);     //a=a%b;


console.log("**************** Relational Operator *******************")
//Relational/Comparisonal Operator
//Returns boolean - true/false
// >  <  >=  <=  ==  !=  ===(strict equality)

a=10;
b=20;

console.log(a>b);   //false
console.log(a<b);   //true
console.log(a>=b);  //false
console.log(a<=b);  //true
console.log(a==b);  //false
console.log(a!=b);  //true


console.log(" *********    Differnce between ==(equality) and ===(strict equality)     ************* ")
// Differnce between ==(equality) and ===(strict equality)

let num1:any=10;  //number
let num2:string="10";  //string

console.log(num1 == num2);  //true  - it compares only value
console.log(num1 === num2) //false  - it compares the value with data type

console.log(" *******************  Logical Operators ***********************  ")
//Logical Operators  &&   ||    ! 
//returns true/false (boolean)
//works between boolean variables

// b1       b2       &&       ||       !b1
//----------------------------------------------
// true     true     true     true     false
// true     false    false    true
// false    true     false    true     true
// false    false    false    false

let b1:boolean=true;
let b2:boolean=false;

console.log(b1 && b2);  //false
console.log(b1 || b2);  //true
console.log(!b1);  //false
console.log(!b2);  //true

//Combination of logical and Relational operators

console.log(" Mixing of Logical and Relational Operators *************");

console.log(20>10 && 10>5);  //true
console.log(10<20 || 5>10);  //true



























