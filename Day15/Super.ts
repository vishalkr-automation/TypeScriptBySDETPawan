//super() - used to invoke immediate parent class constructor
//super - used to invoke immediate parent class methods and properties

class Parent{
    num:number=10;
    constructor()
    {
        console.log("This is Parent class constructor...")
    }
    display()
    {
        console.log("This is display() method from Parent class...")
    }
}
class Child extends Parent{
    num:number=20;  // overriden
    constructor()  //This is called parent class constructor (must be called) 
    {
        super();
        console.log("This is child class constructor...")
    }

    show(){
        //console.log(super.num); // doess not support super.num like java
        console.log(this.num);
        console.log("This is show() method from Child class...");
    }
    //overriden method
    display(){
        super.display();  //Thsi will invoke parent class method
        console.log("This is display() method from Child class...");
    }
}

let c1= new Child();
c1.show();  //called child class method
c1.display();  //called child class method

