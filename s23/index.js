const jay = {
    firstName: 'Jay',
    lastName: 'Izadfar',
    age: 32,
    isMale: true
}
const setareh = {
    firstName: 'Seti',
    lastName: 'Karimi',
    age: 32,
    isMale: false
}

const greeting = (person) => {
    // let prefix = 'Ms.'
    // if (person.isMale) prefix = 'Mr.'
    const prefix = person.isMale ? 'Mr.' : 'Ms.'

    return `Hello, ${prefix} ${person.lastName}`
    // return 'Hello, ' + prefix + ' ' + person.lastName
}

// const greeting = (person) => `Hello, ${person.isMale ? 'Mr.' : 'Ms.'} ${person.lastName}`

console.log(greeting(jay)) // Hello, Mr. Izadfar
console.log(greeting(setareh)) // Hello, Ms. Karimi

// Vars:
// const
// let
// var

const numA = 1
let numB = 2

// numA = 3
numB = 3
console.log(numB)


// ternary conditions
const trueVar = true;
const personName = trueVar ? jay.firstName : setareh.firstName
console.log(personName)

const people = [
    {
        firstName: 'Seti',
        lastName: 'Karimi',
        age: 32,
        isMale: false
    },
    {
        firstName: 'Ali',
        lastName: 'Ahmadi',
        age: 28,
        isMale: true
    },
    {
        firstName: 'Sara',
        lastName: 'Mohammadi',
        age: 25,
        isMale: false
    },
    {
        firstName: 'Reza',
        lastName: 'Hosseini',
        age: 35,
        isMale: true
    },
    {
        firstName: 'Neda',
        lastName: 'Rahimi',
        age: 29,
        isMale: false
    },
    {
        firstName: 'Amir',
        lastName: 'Karimi',
        age: 22,
        isMale: true
    },
    {
        firstName: 'Mina',
        lastName: 'Jafari',
        age: 31,
        isMale: false
    },
    {
        firstName: 'Mohammad',
        lastName: 'Moradi',
        age: 40,
        isMale: true
    },
    {
        firstName: 'Parisa',
        lastName: 'Ebrahimi',
        age: 27,
        isMale: false
    },
    {
        firstName: 'Sina',
        lastName: 'Abbasi',
        age: 19,
        isMale: true
    }
];

console.log(people.length)

// const sayMyName = (person) => {
//     console.log(person.firstName)
// }
// people.forEach(sayMyName)
people.forEach((person) => {
    console.log(person.firstName)
})
people.push(jay)

console.log(people)

const getPeopleByMaxAge = (peopleList, maxAge) => {
    const youngPeopleList = []

    peopleList.forEach((person) => {
        if (person.age < maxAge) {
            youngPeopleList.push(person)
        }
    })

    return youngPeopleList
}

const youngPeople = getPeopleByMaxAge(people, 25)
console.log(youngPeople)

const getPeopleByGender = (peopleList, gender) => {
    const genderedPeopleList = []

    peopleList.forEach((person) => {
        // if (person.isMale && gender === 'male') {
        //     genderedPeopleList.push(person)
        // } else if (!person.isMale && gender === 'female') {
        //     genderedPeopleList.push(person)
        // }
        if ((person.isMale && gender === 'male') || (!person.isMale && gender === 'female')) {
            genderedPeopleList.push(person)
        }
        // if (person.isMale === (gender === 'male')) {
        //     genderedPeopleList.push(person)
        // }
    })

    return genderedPeopleList
}
const femalePeople = getPeopleByGender(people, 'female')
const malePeople = getPeopleByGender(people, 'male')
console.log(femalePeople)
console.log(malePeople)


const oldPeople = people.filter((person) => person.age > 30)
console.log(oldPeople)

const youngGirls = people.filter((person) => person.age <= 30 && !person.isMale)
console.log(youngGirls)

const getPeopleListByKey = (peopleList) => {
    const lastNames = []
    peopleList.forEach((person) => {
        lastNames.push(person.lastName)
    })
    return lastNames
}
const peopleLastNames = getPeopleListByKey(people)
console.log(peopleLastNames)

const peopleFirstNames = people.map((person) => person.firstName)
console.log(peopleFirstNames)

console.log(
    people.filter((person) => person.age > 30).map((person) => person.firstName)
)

console.log(
    people
        .map((person) => person.lastName)
        .filter((person) => person.isMale)
)

if (people) {
    console.log('yes')
} else {
    console.log('no')
}

console.log(
    people.find((person) => person.age < 30)
)
console.log(
    people.filter((person) => person.age < 30)[0]
)
console.log(
    people.find((person) => person.isMale).firstName
)

console.log(
    !!people.find((person) => person.age > 45)
)
console.log(
    !!people.filter((person) => person.age > 45).length
)
console.log(
    people.some((person) => person.age > 45)
)
console.log(
    people.every((person) => person.age < 45)
)
