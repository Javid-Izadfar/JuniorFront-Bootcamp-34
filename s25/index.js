// // let myString = 'Jay'
// // const myName = myString
// // console.log(myName)
// // myString = 'Javid'
// // console.log(myName)
// // console.log(myString)

// // const myObj = {
// //     name: 'jay'
// // }
// // const person = myObj
// // console.log(person.name)
// // myObj.name = 'Javid'
// // console.log(person.name)

// // const foo = person.name
// // console.log(foo)
// // person.name = 'Amin'
// // console.log(foo)

// // let bar = 12
// // person.age = bar
// // console.log(person)
// // console.log(myObj)
// // bar = 21
// // console.log(person)
// // console.log(myObj)

// let a = 10;
// let b = a;

// console.log(a, b)
// b = 20;
// console.log(a, b)
// ////////////////////////

// let firstName = "John";
// let secondName = firstName;

// secondName = "Alex";

// console.log(firstName, secondName)

// /////////////////////////
// // const user1 = {
// //   name: "John",
// //   age: 25,
// // };

// // const user2 = user1;

// // user2.name = "Alex";
// // console.log(user1, user2)

// ///////////////////////////
// const numbers1 = [1, 2, 3];
// let numbers2 = numbers1;
// const firstItem = numbers1[0]
// console.log(firstItem)
// numbers1[0] = 10
// console.log(firstItem)
// numbers2.push(4);
// console.log(numbers1, numbers2)

// numbers2 = [5, 6]
// console.log(numbers1, numbers2)

// ///////////////////////////////////////////
// const updateUser = (userB) => {
//   console.log(userB)
//   userB.name = "Alex";
//   console.log(userB)
//   userB = {
//     name: "Sarah",
//     age: 30,
//   };
//   console.log(userB)
// }
// const userA = {
//   name: "John",
//   age: 25,
// };
// console.log(userA)

// updateUser(userA)
// console.log(userA)

// ///////

// const defaultMalePerson = {
//     name: '',
//     age: 0,
//     gender: 'male'
// }

// const jay = {...defaultMalePerson}
// jay.name = 'javid'
// jay.age = 32
// console.log(jay)
// console.log(defaultMalePerson)
// const amin = Object.assign({}, defaultMalePerson)
// amin.name = 'amin'
// console.log(amin)
// console.log(jay)

// // JSON.parse(JSON.stringify(jay))

// ////////////////////
// const user1 = {
//   name: "John",
//   address: {
//     city: "Berlin",
//     country: "Germany",
//   },
// };

// const user2 = { ...user1 };

// user2.name = "Alex";
// user2.address.city = "Paris";

// console.log(user2.name)
// console.log(user1.name)

// console.log(user2.address.city)
// console.log(user1.address.city)

// /////////////////////////////////////
// const users = [
//   { id: 1, name: "John" },
//   { id: 2, name: "Alex" },
// ];

// const filteredUsers = users.filter(user => user.id === 1);
// console.log(filteredUsers)
// filteredUsers[0].name = "Sarah";
// console.log(filteredUsers)
// console.log(users)

// //////////////////////////////////////
// const original = {
//   score: 100,
// };

// const first = original;
// const second = { ...original };

// first.score = 200;
// second.score = 300;

// console.log(original.score)

// const third = first;

// third.score = 400;
// console.log(original.score)

/////////////////////////////////////
const user = {
  name: "John",
  age: 25,
  skills: ["JavaScript", "React"],
};

const updateUser = (user) => {
//   user.name = "Alex";
//   user.skills.push("TypeScript");
//     return user
  return {
    ...user,
    name: 'Alex',
    skills: [...user.skills, 'TypeScript']
  };
}

const updatedUser = updateUser(user);
console.log(updatedUser)
console.log(user)

/////////////////////////
let product = {
  name: "Laptop",
  price: 1000,
};

let anotherProduct = product;

anotherProduct.price = 1200;
console.log(product)
console.log(anotherProduct)
anotherProduct = {
  name: "Phone",
  price: 500,
};
console.log(product)
console.log(anotherProduct)

/////////////////////////
const numbers = [1, 2, 3];

const updateNumbers = (arr) => {
  arr.push(4);
  console.log(arr)
  arr = [10, 20, 30];
  console.log(arr)
  arr.push(40);
  console.log(arr)
}
updateNumbers(numbers);
console.log(numbers)

///////////////////////
const employee = {
  name: "John",
  department: {
    name: "Engineering",
    members: ["Alex", "Sarah"],
  },
};

const copiedEmployee = structuredClone(employee);

copiedEmployee.name = "Mike";
copiedEmployee.department.name = "Marketing";
copiedEmployee.department.members.push("David");

console.log(employee.name)
console.log(employee.department.name)
console.log(employee.department.members)

//////////////////////////////////////////
const users = [
  { id: 1, name: "John", active: true },
  { id: 2, name: "Sarah", active: false },
  { id: 3, name: "Alex", active: true },
];

const activeUsers = users.filter(user => user.active);
console.log(activeUsers)

// const updatedUsers = activeUsers.map(user => {
//     const newUser = {
//         ...user,
//         name: user.name.toUpperCase(),
//     }
//     return newUser
// });
const updatedUsers = activeUsers.map(user => ({
    ...user,
    name: user.name.toUpperCase(),
}));
console.log(updatedUsers)

users[2].name = "Mike";

console.log(users[2].name)
console.log(activeUsers[2]?.name)
console.log(updatedUsers[2] ? updatedUsers[2].name : updatedUsers[2])

////////////////////////////////////////
const people = [
  {
    id: 1,
    name: "John",
    profile: {
      city: "Berlin",
      country: "Germany",
    },
    skills: ["JavaScript", "React"],
  },
  {
    id: 2,
    name: "Sarah",
    profile: {
      city: "Paris",
      country: "France",
    },
    skills: ["Vue", "CSS"],
  },
];

const updatePerson = (list, id, updates) => {
    return list.map(item => {
        if (item.id === id) {
            return {
                ...item,
                name: updates.name,
                profile: {
                    ...item.profile,
                    city: updates.city
                },
                skills: [
                    ...item.skills,
                    updates.newSkill
                ]
            }
        }
        return {
            ...item
        }
    })
}

const updatedPeople = updatePerson(people, 1, {
  name: "Mike",
  city: "Munich",
  newSkill: "TypeScript",
});
console.log(updatedPeople[0])

////////////////////////////////
const cart = [
  {
    id: 1,
    name: "Laptop",
    price: 1200,
    quantity: 1,
  },
  {
    id: 2,
    name: "Mouse",
    price: 50,
    quantity: 2,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 100,
    quantity: 1,
  },
];

const updateCart = (cart, productId, newQuantity) => cart.map((item) => ({
        ...item,
        quantity: (productId === item.id) ? newQuantity : item.quantity
    })).filter(item => item.quantity);

const updatedCart = updateCart(cart, 2, 5);

console.log(updatedCart);
// Laptop: quantity 1
// Mouse: quantity 5
// Keyboard: quantity 1

const removedCart = updateCart(cart, 1, 0);

console.log(removedCart);
// Mouse: quantity 2
// Keyboard: quantity 1
