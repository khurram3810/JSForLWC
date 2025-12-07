// simple functions
/* function add(a,b) {
    let sum = a+b;
    console.log(sum);
}
add(1,2);

function multiply(a, b) {
    return a*b;
}
let product = multiply(7,7);
console.log(product);
 */


// storing functoin in a variable and then using variable as function
/* const x = function square(a) {
    return a*a;
}
let result = x(6);
console.log(result); */


// arrow function
/* let add = (a,b) =>{
    let sum = a+b;
    return sum;
}
console.log(add(5,6)); */

// Function inside object 

var person = {
    id : 20,
    walk : function(){
        setTimeout(function(){
            console.log(this.id);
        },1000);
    } 
}
person.walk();

var person = {
    id : 20,
    walk : function(){
        setTimeout(()=>{
            // it will check id in current function's scope i.e. setTimeout(), then it will check 
            // in outer regular functions scope, then it will check id in object's scope
            console.log(this.id); 
        },1000);
    }
}
person.walk();

// if function has a single line then we can use following syntax

let print_1 = _ => console.log('do something.');
let print_2 = () => console.log('do something else.');
print_1();
print_2();