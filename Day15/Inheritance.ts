// Inheritance:
// A class can reuse the properties and methods of another class.
// Inheritance is a mechanism where one class (child) can inherit the properties and methods of another class (parent).
// Inheritance allows you to reuse the functionality of an existing class without rewriting it.

//A ---properties + methods   (Parent class/ BaseClass/Super class)
//B extends A--- properties+methods ( Child class/ derived class/Sub class)

//Method overriding: 
//A subclass/childclass can provide a specific implementation of a method that is already defined in its superclass/parent class.
//The method have same name, same parameters and same return type in both parent and child class





//Parent class
class Car
{
    name: string;
    color: string;
    model : string;
    constructor(name:string, color:string, model:string)
    {
        this.name=name;
        this.color=color;
        this.model=model;
    }
    start(){
        console.log("Car started...")
    }
    stop()
    {
        console.log("Car stopped...")
    }

    displayinfo()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}`);
    }
}

//Child class - Honda inherits from Car
class Honda extends Car
{
    year: number;
    constructor(name:string, color:string, model:string,year: number)
    {
        super(name,color,model);
        this.year=year;
    }
    start()
    {
        console.log("Honda started...")    //Method overriding
    }
    yom()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, Year: ${this.year}`);
    }
}

//Child class - maruti inherits from Car
class Maruti extends Car
{
    year: number;
    constructor(name:string, color:string, model:string,year: number)
    {
        super(name,color,model);
        this.year=year;
    }
    start()
    {
        console.log("Maruti started...")    //Method overriding
    }
    yom()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, Year: ${this.year}`);
    }
}


//Usage
//Create Honda object
let honda=new Honda("Honda","Red","Hond City",2024);
console.log(honda.name);
console.log(honda.color);
console.log(honda.model);
console.log(honda.year);

honda.start();  //called child class method(overriding)
honda.displayinfo();  //called parent class method
honda.stop();  //called parent class method
honda.yom();  //called child class method

//Create Maruthi object
let maruthi=new Maruti("Maruthi","Blue", "Suzuki", 2023);
maruthi.start(); // child class
maruthi.displayinfo();  //called parent class method
maruthi.stop(); // Parent
maruthi.yom(); //Name: Maruthi, Color: Blue, Model: Suzuki, YOM: 2023

// 
let car:Car=new Honda("Honda","Red","Honda city", 2024);
car.displayinfo();  //called parent class method
car.start(); // //called child class method(overriding) - Honda started...

// car.yom(); //not accessible this is belong to child class but not parent class



