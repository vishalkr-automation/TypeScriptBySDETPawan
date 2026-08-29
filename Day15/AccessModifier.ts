//Parent class
export{};

class Person
{
    public name: string; // public property - accessible anywhere
    protected age: number; // protected property - accessible within the class and its subclasses.
    private ssn:number; // private property - accessible only within this class
    constructor(name:string, age:number, ssn:number)
    {
        this.name=name;
        this.age=age;
        this.ssn=ssn;
    }
    displayinfo()
    {
        console.log("Name:",this.name);
        console.log("Age:",this.age);
        console.log("SSN:",this.ssn);
    }
}

//class child
class Employee extends Person{
    private employeeId:number; 
    constructor(name:string, age:number, ssn:number, employeeId:number){
        super(name,age,ssn);
        this.employeeId=employeeId;
    }
    showEmployeeDetails()
    {
        console.log(this.name); //accessible because name is public
        console.log(this.age); //accessible because age is protected
        //console.log(this.ssn); //not accessible because ssn is private
        console.log(this.employeeId); //accessible because employeeId is private but within the class
    }

}

let emp1=new Employee("John",30,123456789,101);
emp1.displayinfo();  //accessible because displayinfo is public
emp1.showEmployeeDetails();  //accessible because showEmployeeDetails is public

console.log(emp1.name);
//console.log(emp1.age); //not accessible because age is protected
//console.log(emp1.ssn); //not accessible because ssn is private
//console.log(emp1.employeeId); //not accessible because employeeId is private
