const users = [];

users.push({
id: 1,
  name: 'User 1',
  age: 10,
});

users.push({
id: 2,
  name: 'User 2',
  age: 20
});

const usersWithAgeGt5 = users.filter((user) => {
return user.age > 5;
});
console.log('usersWithAgeGt5 filter : ', usersWithAgeGt5);

// map creates new collection based on existing data. 
const ageUsersBy10 = users.map((user) => {
return {
   ...user,
    age: user.age + 10,
  };
});
console.log('ageUsersBy10 map : ', ageUsersBy10);


const specialUser = users.find((user) => {
return user.age === 20;
});
console.log('specialUser find : ', specialUser);


// find users with age > 5, increase their age by 1

users
.filter((user) => user.age > 5)
  .map((user) => {
  return {
  ...user,
    age: user.age + 1
  }
  })
  .forEach((user) => {
  console.log(user);
  });
 
console.log(users);