// Typescript is statically programming language

// let data:number=30;  //number
// data="Ten";    //compile time error

// console.log(data);


// let num1:string="5";
// let num2:number=3;
// let result=num1+num2;
// console.log(result);

// 3. Boolean
// let isStudent:boolean=true;
// let isHasJob:boolean=false;

// console.log("isStudent?", isStudent);
// console.log("isHasJob?",isHasJob);


// 4. null and undefined
// let emptyValue:null=null;
// let notAssigend:undefined=undefined;
// console.log(emptyValue);
// console.log(notAssigend);

// let price:number;
// console.log(price);   //return undefined

//5. ANY TYPE
// loses TypeScript Benefit

// let value:any="welcome";
// console.log(typeof(value));

// value=10;
// console.log(typeof(value));

// value=true;
// console.log(typeof(value))
// console.log(value)

// 6. UNION Type - Combine multiple types
// let id: number | string | boolean

//  id = "ABC123";
//  console.log(id);

//  id= 12345;
//  console.log(id);

//  id = true;
//  console.log(id)

 // 7. VOID TYPE 
 // Used for functions that don't return anything

 function show():void
 {
    console.log("welcome");
 }

 show();

 function sum(x:number, y:number){
    console.log(x + y);
 }
 sum(10, 20);

  function sum2(x:number, y:number):number
 {
    return(x + y);
 }
 let result:number = sum2(10, 20);
 console.log(result);

 


















