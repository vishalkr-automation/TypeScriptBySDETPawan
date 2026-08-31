/*
import { appName} from "./Module.ts";
import {add} from "./Module.ts";
import { Formatter } from "./Module.ts";
*/
import {appName, add, Formatter} from "./Module.ts";   //We can have single import to import all the things

console.log(appName);
console.log(add(5, 10));
console.log(Formatter.convertToUpperCase("Welcome"));
console.log()

