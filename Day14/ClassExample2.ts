/*
1. Class
2. Read only Properties
3. Optional property
4. Static variables(propeeties) and methods
   1. static properties/methods are common/shared across all the objects
   2. static properties/methods can be accessed through class name without creating an object of the class
   3. static properties/methods can be modified using any class
   4. We can not use this for static properties, instead we can use class name 

*/
export{};

class Student
{
    readonly studentId:number;  // Read-only property (can only be assigned once, inside constructor)
    name:string;               // Regular property
    email?:string;    // Optional property (can be undefined) 
    static schoolName:string="Greenwood School";  //Static property (shared across all instances of the class)   

    //Constructor
    constructor(sid:number,sname:string,semail?:string)
    {
       this.studentId=sid;
       this.name=sname;
       this.email = semail;   //if you don't pass email, it will be undefined
    }

//METHOD
displayInfo():void{
    console.log("Student ID:", this.studentId);
    console.log("Student Name:", this.name);
    if(this.email)
    {
        console.log("Email:", this.email);
    }
    else
    {
        console.log("Email is not provided");
    }

    console.log("School Name:", Student.schoolName);  //Accessing static property using class name
}

static changeSchoolName(newSchoolName:string):void{
    Student.schoolName=newSchoolName;  //Accessing static property using class name
}

}

//usage
let s1=new Student(101,"John");
let s2=new Student(102,"Bob","bob@gmail.com");

//Display
s1.displayInfo();
s2.displayInfo();

//trying to change the read-only property will result in an error
//s1.studentId=200;  //Error: Cannot assign to 'studentId' because it is a read-only property.

//Change the school name using static method

Student.changeSchoolName("Sunrise Academy"); //Accessing static method using class name


//Display the data after changing the school name
console.log("\nAfter changing the school name:");
s1.displayInfo();
s2.displayInfo();
