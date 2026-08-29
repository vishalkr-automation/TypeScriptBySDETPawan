/*
1. Class
2. Read only Properties
3. Optional property
4. Static variables(propeeties) and methods
*/
export{};

class Student
{
    readonly studentId:number;  // Read-only property (can only be assigned once, inside constructor)
    name:string;               // Regular property
    email?:string;    // Optional property (can be undefined)    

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




