/* var myPromise = new Promise((resolve, reject) =>{
    resolve('success payload'); // for success 
    // reject('failure payload'); // for failure 
}).then((success)=>{
    console.log(success);
}, (error) =>{
    console.log(error);
});
 */


 const promiseResolved = Promise.resolve(10);
/*
function main() {
promiseResolved
  .then((age) => {
    console.log(age);
      return age;
    })
    .catch((e) => {
    return 0;
    })
    .then((age) => {
    console.log('age:1', age);
    })
    .then((age) => {
    console.log('age:2', age);
    });
}

main(); */




async function mainAsync() {
let result = -1;

try {
  result = await promiseResolved;
  console.log('Promise check', result);
  }
catch(e) {
  console.error(e);
  }
 
  return result;
}

let result = mainAsync();
result.then((result)=>{
    console.log('Promise check 2', result);
});

