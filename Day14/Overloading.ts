//method overloading and constructor overloading in typescript

class Calculator
{
    //Constructor overloading
    constructor();  // default constructor
    constructor(a:number, b:number);  // parameterized constructor

    constructor(a?:number, b?:number)
    {
        if(a!==undefined && b!==undefined)
        {
            console.log("Sum of a & b: ",(a+b));
        }
        else{
            console.log("Default constructor called...")
        }
    }

    //Method overloading

    add(a:number, b:number):number;  // method signature
    add(a:number, b:number, c:number):number;  // method signature

    add(a:number, b:number, c?:number):number  // method implementation
    {
        if(c!==undefined)
        {
            return a+b+c;
        }
        return a+b;
    }
}

//Usage of constructor overloading
let calc1=new Calculator();     
let calc2=new Calculator(10, 20);

//Usage of method overloading
console.log("Addition of 2 numbers from S1 object: ",calc1.add(10, 20));
console.log("Addition of 3 numbers from S1 object: ",calc1.add(10, 20, 30));

console.log("\n");  //New line for better readability
console.log("Addition of 2 numbers from S2 object: ",calc2.add(30, 20));
console.log("Addition of 3 numbers from S2 object: ",calc2.add(30, 40, 50));



