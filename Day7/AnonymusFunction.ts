// Anonymous function (Unnamed function/Nameless function)

/*
    An anonymous function is a function that does not have a name.
    Instead, it is assigned to a variable, which acts as its name.

    Syntax:

    let variable = function(parameters){
        // function body
    };

    variable(); // Calling the function
*/

//Example 1: Anonymous Function
/*
let msg=function():string{

    return "Heloo TypeScript";
}
console.log(msg());

*/

//Example 2: Anonymous Function with Parameters
let mulitiply=function(a:number,b:number):number{
    return a*b;
}
console.log(mulitiply(10,20));