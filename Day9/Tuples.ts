//Example 1 : tuple with 2 values of string, number
/*
let person:[string,number]=["John",101];

console.log(person[0]);
console.log(person[1]);

console.log(person);
*/

//Example 2: Tuple with multiple values

let user:[number,string,boolean,number,string]=[10,"John", true,101,"welcome"];
console.log(user);

//Example 3: Iterating over a tuple using a traditional loop

console.log("********* using tradational for loop ************** ")
for(let i=0; i<user.length; i++)
{
   console.log(user[i]);

}

//Example 4: Iterating over a for .......in loop (indexd based iteration)
console.log("********* using for .... in loop ************** ")
for(let i in user)
{
   console.log(user[i]);
}

//Example: Iterating over a for .......of loop (value based iteration)
console.log("********* using for .... of loop ************** ")
for(let value of user){
    console.log(value);
}

//Example 6: Tuple Array (Array of Tuples)
let students:[number,string][]=[[101,"John"],[102,"Peter"],[103,"Scot"]];
console.log(students.length);
console.log(students[0]);    //extarct first tuple (array value)

let tp1=students[0];
console.log(tp1[0]);    //101
console.log(tp1[1]);    //John
