// var : It allows to declare multiple variabes with same name event within the same scope 
// but it picks the recent one. The var declares global scoped variable.
var name = "James";
if(true){
    var name = "John";
}
console.log("name ", name);

var x = 10;
var x = 30;
console.log("x ", x);



// let : It does not allow to declare variables with same name. The let declares block scoped variable.
/* let name = "james";
if(true){
    let name = "john";
    console.log("name ", name);
}
console.log("name ", name);

let x = 10;
let x = 30; */



// const : if it is a premitive data type then its value can not be changed, if it is an object then then value of its 
// property can be canged but can not reassign the reference to a new object, use object.freeze() to make object immutable.
/* const company = "Cloud-1";
company = "Clofgfftud";
console.log(company);

const person = {
    firstName : "Shafaqat",
    lastName : 'Ali'
}
person.lastName = 'Tabasum';
console.log(person)

person ={
    company : 'cloud-1'
} */



// UNDEFIND VS NULL : 
/* let length;
console.log(length);
console.log(typeof(length));

let size = null;
console.log(size);
console.log(typeof(size));

console.log(length==size);
console.log(length===size); */
