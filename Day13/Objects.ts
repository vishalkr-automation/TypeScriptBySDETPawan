//object - object contains properties and behaviour.
// object contains variables & methods
// object is collection of key and value pairs.


//Ex:
// employee --name, desig, sal, dep
//               bonus(), getemdetails(), setdetails()
//student - name, sid,grade
// getdetails(), setdetails()

// Different ways to create an object in JS/TS //
// 1. using 'object' type - Directly define the values for variable (JS/TS)
// 2. Inline Type Object - We also define the datatype of the keys (TS)
// 3. Using type aliases (JS/TS)
// 4. Using the classes (JS ES16/TS)

// 1. using 'object' type - Directly define the values for variable
// The TypeScript 'object' type represents all values that are not in primitive types.

/*
let employee:object={
name:"John",
age:30,
salary:5000,
Job:"Engineer"
}

*/


let employee={
name:"John",
age:30,
salary:5000,
Job:"Engineer",
getDetails:function(){
    //console.log(this.name, this.age,this.salary,this.Job);
    return `${this.name} is ${this.age} years old and his salary is ${this.salary} and he is working as ${this.Job}`
}
}

//accessing object - approach 1 using dot operator
console.log(typeof employee);  //object
console.log(employee.name);  //name
console.log(employee.name,employee.age,employee.salary,employee.Job);  
console.log(employee.getDetails());  //we can call the method of object using dot operator


//accessing object - approach 2 using square bracket operator
console.log(employee["name"], employee["age"], employee["salary"], employee["Job"]);  //name
console.log(employee["getDetails"]());  //we can call the method of object using square bracket operator


//Modify the value

employee.Job="Manager";  //we can modify the value of object using dot operator
console.log("After Modify the value:",employee.getDetails());  //we can call the method of object using dot operator

employee["Job"]="Director";  //we can modify the value of object using square bracket operator
console.log("After Modify the value:",employee.getDetails());  //we can call the method of object using dot operator

//2. Inline the type of object - We also define the datatype of the keys (TS)
let student:{
    name:string,
    age:number,
    grade:string,
    getSummary:()=>string
}=
    {
    name:"Scott",
    age:15,
    grade:"A",
    getSummary:function()
    {
        return `${this.name} is ${this.age} years old and his grade is ${this.grade}`;
    }
    }
    console.log(student.getSummary());


    // Problem with Inline Type object: Need to repeat structure for every object
let student1:{
    name:string,
    age: number,
    grade: string,
    getSummary: ()=>string
} = {
    name: "Marry",
    age: 16,
    grade: "B",
    getSummary: function () {
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;
    }
};
console.log(student1.getSummary()); // Marry is 16 years old and scored grade B


//3. using 'type' aliases (TS): allow us to create a new name for an existing type. 
type product={
    name:string,
    price:number,
    getInfo:()=>string
};

let book1:product={
    name:"Learn Java",
    price:300,
    getInfo:function(){
        return `${this.name} is available at price ${this.price}`;
    }
}

let book2:product={
    name:"Learn Python",
    price:250,
    getInfo:function(){
        return `${this.name} is available at price ${this.price}`;
    }
}

let book3:product={
    name:"Learn JS",
    price:600,
    getInfo:function(){
        return `${this.name} is available at price ${this.price}`;
    }
}
console.log(book1.getInfo());  //Learn Java is available at price 300
console.log(book2.getInfo());  //Learn Python is available at price 250
console.log(book3.getInfo());  //Learn JS is available at price 600

console.log("Iterating over the object using for...in loop");
for(let i in book3){
    console.log(book3.name);
    console.log(book3.price)
}

//Exampe 2: Intersection Types
type personal={
    name:string,
    age:number
}

type contact={
    email:string,
    phone:number
}
type candidate= personal & contact &  //intersection type
{
getContactInfo:()=>string;
}

let cand:candidate={
    name:"Scott",
    age:25,
    email: "abc@gmail.com",
    phone: 1234567890,
    getContactInfo: function(){
        return `${this.name} can be contacted at ${this.email} or ${this.phone}`;
    }
}
console.log(cand.getContactInfo());   //Scott can be contacted at abc@gmail.com or 1234567890

// ============================================
// 4. Using the classes (JS ES16/TS)
class Person{
    ssn:string;
    firstName:string;
    lastName:string;
    constructor(ssn:string,firstName:string,lastName:string)
    {
        this.ssn=ssn;
        this.firstName=firstName;
        this.lastName=lastName;
    }
    getFullName():string{
        return `${this.firstName} ${this.lastName}`;
    }
    getDetails():string{
        return `SSN: ${this.ssn}, Name: ${this.getFullName()}`;
    }
}
//Object Creation
let person1=new Person("123-45-6789","John","Doe");
console.log(person1.getDetails());

let person2=new Person("987-65-4321","Jane","Smith");
console.log(person2.getDetails());
