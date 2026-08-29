//while loop: A while loop executes as long as the condition is true

/*
while(condition){
statements;
}
*/

//Example1: print 1 ....... 10

/*

let i:number=1;  //initilization

while(i<=10){     //condition
    console.log(i);
    i++;          //increment
}

*/

//Example 2: Print even numbers between 1 to 10
//Method 1
/*
let i:number=2;
while(i<=10){
    console.log(i);
    //i= i+2;
    i+=2;

}
*/

//Method 2
/*
let i=1;
while(i<=10){
    if(i%2==0){
        console.log(i);
    }
    i++;
}
*/

//Example 1 - Print odd numbers 1..........10

//Method 1
/*
let i:number=1;
while(i<=10){

    console.log(i);
    i = i+2;
}
*/
//Method 2
/*
let i:number=1;
while(i<=10){
if(i%2 !=0){
    console.log(i)
}
i++;
}
*/

//Example 4: print numbers 10,9,8.........1
/*
let i:number=10;
while(i>=1){
    console.log(i);
    i--;
}
*/

//Infinite loop - when conditions never become false then it will go to infinite loop
/*
while(true){
    console.log(1);
}
*/



