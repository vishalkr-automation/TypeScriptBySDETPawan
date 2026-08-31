export let appName: string = "Calculator";

export function add(a: number, b: number): number
{
    return a + b;
}

export class Formatter
{
   static convertToUpperCase(str: string):string
    {
        return str.toUpperCase();
    }
}

console.log(Formatter.convertToUpperCase("Welcome")); // Output: WELCOME
