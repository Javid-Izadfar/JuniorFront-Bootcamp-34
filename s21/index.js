// Hell World

const firstName = "Jay";

console.log(firstName);

// String => inside single/double quotation mark

const age = 32;

console.log(age);

// Number
// 21: integer (int)
// 1.2: float

const currentYear = 2026;

const birthYear = currentYear - age;

console.log(birthYear);

console.log(2 + 5);
console.log(age / 10);

const lastName = 'Izadfar';

console.log(firstName +  lastName)
const fullName = firstName + ' ' + lastName;
console.log(fullName)

console.log(typeof firstName)
console.log(typeof age)

console.log(firstName + age)
console.log(age + firstName)

const luckyNumber = '4';

console.log(age + luckyNumber)
console.log(luckyNumber + age)


// Boolean => true/false
const isMale = true;
const isBald = false;

console.log(isMale)
console.log(typeof isBald)

// Primitive Types: Boolean, String, Number

console.log(true && true);
console.log(false && true);
console.log(true && false);
console.log(false && false);

console.log(true || true);
console.log(false || true);
console.log(true || false);
console.log(false || false);

console.log(true && false || true)
console.log((true && false) || true)
console.log(false || true)

console.log(true && (false || true))

console.log(age == 32)
console.log(age == '32')
console.log(age === 32)
console.log(age === '32')
console.log(lastName == 'Karimi')
console.log(firstName !== 'Jay')

console.log(currentYear > 2000)
console.log(birthYear <= 2000)
console.log(birthYear >= 2000)

// C-Like languages: C, C#, C++, JavaScript

console.log(10 + '10')
console.log(10 - '10')

console.log('10' + 10)
console.log('10' - 10)

// NaN = Not a Number
console.log('Jay' - 10)
console.log('Jay' + 10)
console.log('Jay' * 10)
console.log('Jay' / 10)

const notANumber = NaN;
console.log(NaN)
console.log(typeof NaN)

const amir = undefined;
console.log(amir)

const wallet = null;
const money = 0;
const petName = '';
console.log(wallet)

console.log(null + 2)
console.log(undefined + 2)

console.log(null + '2')
console.log(undefined + '2')

// "" + 2 + 10 - 5 + '8'
console.log("" + 2) // "2"
console.log("2" + 10) // "210"
console.log("210" - 5) // 205
console.log(205 + "8") // "2058"

// Non-Primitive
// Object
const jay = {
    firstName: 'Jay',
    lastName: 'Izadfar',
    age: 32,
    isMale: true,
    isBald: false
}
console.log(jay.firstName)
console.log(jay.isMale)

// Array
const studentsName = ['Amin', 'Pouneh', 'Negin', 'Erfun']
const scores = [0, 12, 20, 141254, NaN]
const everything = ['Mahya', 18, false, false]

console.log(studentsName[0])
console.log(scores[2])

// Function (fat-arrow syntax)
const getNumber = () => {
    console.log('here');
    return 10;
}

const num1 = getNumber();
console.log(num1);

const sum = (a, b) => {
    return a + b
}
console.log(sum(1, 2))

if (true) {
    console.log('was true')
}

if (false) {
    console.log('was true')
} else {
    console.log('was false')
}

if (age > 30) {
    console.log('is old')
} else if (age < 10) {
    console.log('is child')
} else {
    console.log('is young')
}

if (jay.isMale) {
    console.log('he has beard')
} else {
    console.log('no beard')
}

// const isEven = (a) => {
//     console.log(a % 2)
//     if (a % 2 === 0) {
//         return true
//     } else {
//         return false
//     }
// }
// const isEven = (a) => {
//     if (a % 2 === 0) {
//         return true
//     }
//     return false
// }
const isEven = (a) => {
    return a % 2 === 0;
}
const isOdd = (a) => {
    return a % 2 !== 0
    // return !isEven(a);
}
console.log(!true)
console.log(isEven(2)) // true
console.log(isEven(5)) // false
