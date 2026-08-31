/*
1. An interface in TypeScript is a way to define the structure of an object.
2. It tells the compiler what properties and types an object should have.
3. It's like a blueprint for objects.

Abstract method: we only signature of the method ( there is no implementation)

interface InterfaceName
{
    properties
    abstract methods
}

1 Regular properties
2 Optional properties
3 Readonly properties & function types
4 Extending interfaces
5 Class implements interface
*/

//Example 1: Basic Interface
interface Person{
    name: string;
    age: number;
}
let student: Person = {
    name: "John",
    age: 30
};

console.log(student.name); // Output: John
console.log(student.age);  // Output: 30

//Eaxmple 2: Optional Properties (?)

interface Employee{
    id:number;
    name:string;
    department?:string; //optional property
}
let emp:Employee=
{
    id:101,
    name:"John"
}

let emp1:Employee=
{
    id:101,
    name:"John",
    department:"IT"
}

console.log(emp.id,emp.name,emp.department); // Output: 101 John undefined
console.log(emp1.id,emp1.name,emp1.department); // Output: 101 John IT

//Example 3: Readonly Properties (readonly to prevent modification of the property) & Function Types

interface Book{
    title:string;
    readonly isbn:string;
    display():void;   //abstract method
}

let b1: Book ={
    title: "Learn Playwright",
    isbn: "ABC-123",
    display()
    {
        console.log(b1.title, b1.isbn);
    } 
}
console.log(b1.title); // Output: Learn Playwright
console.log(b1.isbn);  // Output: ABC-123
b1.display(); // Output: Learn Playwright ABC-123

console.log("--------------After Changing------------------------------------");
b1.title = "Learn TypeScript"; // Allowed
console.log("After changing the titile: ",b1.title); // Output: Learn TypeScript

//b1.isbn="123=xyz"; // Error: Cannot assign to 'isbn' because it is a read-only property.

//Example 4: Extending Interfaces (Inheritance is applicable)

/*
interface Animal
{
    name:string;
}
//child interface
interface Dog extends Animal
{
    color:string;
}
let myDog: Dog=
{
    name: "Buddy",
    color: "Black"
}
console.log(myDog.name, myDog.color); // Output: Buddy Black

*/

//Example 5:
//  class can extends another class
// Interface can extends another interface
// Class can implement interface

interface Animal
{
    name:string;
    sound(): void;  //abstract method - there is no need to give abstract keyword in interface method it is byfeault
}
 
class Dog implements Animal{
    name: string;
    color: string;

    constructor(name:string, color:string)
    {
        this.name=name;
        this.color=color;
    }
    sound():void;   //if we dont't want to implement the abstract method of interface we have to just redefine the method signature in the class and make the class abstract 
    sound()   //Implementing the abstract method of interface
    {
        console.log("Dog barks");
    }
    
}

let pet: Dog = new Dog("Buddy", "Black");
console.log(pet.name); // Output: Buddy
console.log(pet.color); // Output: Black
pet.sound(); // Output: Dog barks

/*
   class - can have only normal method
   abstract class - can have both normal and abstract method
   interface - can have only abstract method
*/



