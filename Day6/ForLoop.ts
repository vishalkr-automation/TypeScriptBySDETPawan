//For loop: A for loop is typically used when number of iterations is known beforehead

/*syntax

for(initilzation; condition; inc/dec){
statements
}
*/

//Example 1: print 1.....10
/*
for(let i=1; i<=10; i++){
    console.log(i);
}
    */

//Print Even numbers between 1....10

//Method 1

/*
for(let i=2; i<=10; i+=2){
    console.log(i)
}
*/

//Method 2
/*
for(let i=1; i<=10; i++){
    if(i%2==0){
        console.log(i);
    }
}
*/

//Example 3: Print descending number 10.....1
/*for(let i=10; i>=1; i--){
    console.log(i);
}
*/
 
//Example 4
/*
let i:number;
for(i=1; i<=5; i++){
    console.log(i);   //1...5
}
console.log(i);  //6
*/

/*
let i:number;
for(i=1; i<=5; i++);
console.log(i);  //It will only print 6 after Incrementd
*/

