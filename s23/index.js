const people = [
    {
        id: 1,
        firstName: 'Seti',
        lastName: 'Karimi',
        age: 32,
        isMale: false,
        city: 'Tehran',
        job: 'Designer',
        salary: 45000,
        isMarried: true,
        skills: ['Figma', 'Photoshop', 'CSS']
    },
    {
        id: 2,
        firstName: 'Ali',
        lastName: 'Ahmadi',
        age: 28,
        isMale: true,
        city: 'Shiraz',
        job: 'Frontend Developer',
        salary: 65000,
        isMarried: false,
        skills: ['JavaScript', 'React', 'CSS']
    },
    {
        id: 3,
        firstName: 'Sara',
        lastName: 'Mohammadi',
        age: 25,
        isMale: false,
        city: 'Isfahan',
        job: 'Teacher',
        salary: 38000,
        isMarried: false,
        skills: ['JavaScript', 'HTML', 'CSS']
    },
    {
        id: 4,
        firstName: 'Reza',
        lastName: 'Hosseini',
        age: 35,
        isMale: true,
        city: 'Tehran',
        job: 'Backend Developer',
        salary: 85000,
        isMarried: true,
        skills: ['Node.js', 'Express', 'MongoDB']
    },
    {
        id: 5,
        firstName: 'Neda',
        lastName: 'Rahimi',
        age: 29,
        isMale: false,
        city: 'Tabriz',
        job: 'UI Designer',
        salary: 52000,
        isMarried: true,
        skills: ['Figma', 'Illustrator', 'Photoshop']
    },
    {
        id: 6,
        firstName: 'Amir',
        lastName: 'Karimi',
        age: 22,
        isMale: true,
        city: 'Mashhad',
        job: 'Student',
        salary: 0,
        isMarried: false,
        skills: ['HTML', 'CSS']
    },
    {
        id: 7,
        firstName: 'Mina',
        lastName: 'Jafari',
        age: 31,
        isMale: false,
        city: 'Tehran',
        job: 'Product Manager',
        salary: 90000,
        isMarried: false,
        skills: ['Management', 'Agile', 'Jira']
    },
    {
        id: 8,
        firstName: 'Mohammad',
        lastName: 'Moradi',
        age: 40,
        isMale: true,
        city: 'Shiraz',
        job: 'Software Engineer',
        salary: 110000,
        isMarried: true,
        skills: ['JavaScript', 'Python', 'Docker']
    },
    {
        id: 9,
        firstName: 'Parisa',
        lastName: 'Ebrahimi',
        age: 27,
        isMale: false,
        city: 'Isfahan',
        job: 'Frontend Developer',
        salary: 70000,
        isMarried: false,
        skills: ['Vue', 'JavaScript', 'Tailwind']
    },
    {
        id: 10,
        firstName: 'Sina',
        lastName: 'Abbasi',
        age: 19,
        isMale: true,
        city: 'Karaj',
        job: 'Student',
        salary: 0,
        isMarried: false,
        skills: ['HTML', 'CSS', 'JavaScript']
    },
    {
        id: 11,
        firstName: 'Maryam',
        lastName: 'Azizi',
        age: 34,
        isMale: false,
        city: 'Tehran',
        job: 'HR Manager',
        salary: 60000,
        isMarried: true,
        skills: ['Recruitment', 'Communication']
    },
    {
        id: 12,
        firstName: 'Hamed',
        lastName: 'Sadeghi',
        age: 26,
        isMale: true,
        city: 'Mashhad',
        job: 'Frontend Developer',
        salary: 75000,
        isMarried: false,
        skills: ['React', 'TypeScript', 'CSS']
    },
    {
        id: 13,
        firstName: 'Elham',
        lastName: 'Ghasemi',
        age: 23,
        isMale: false,
        city: 'Tabriz',
        job: 'Student',
        salary: 0,
        isMarried: false,
        skills: ['HTML', 'CSS']
    },
    {
        id: 14,
        firstName: 'Pouya',
        lastName: 'Hashemi',
        age: 37,
        isMale: true,
        city: 'Tehran',
        job: 'DevOps Engineer',
        salary: 120000,
        isMarried: true,
        skills: ['Docker', 'Kubernetes', 'Linux']
    },
    {
        id: 15,
        firstName: 'Shirin',
        lastName: 'Fallahi',
        age: 30,
        isMale: false,
        city: 'Shiraz',
        job: 'Marketing Manager',
        salary: 58000,
        isMarried: true,
        skills: ['SEO', 'Content Marketing', 'Analytics']
    }
];

console.log('hi')

const firstSingleMan = people.find(person => person.isMale && !person.isMarried)

console.log(firstSingleMan.age)

// const singleWomen = people.filter(person => !person.isMale && !person.isMarried)

// console.log(singleWomen)

// const sortedSingleWomen = singleWomen.sort((person1, person2) => person2.age - person1.age)
// console.log(sortedSingleWomen)

// const suitablePartnerForAli = sortedSingleWomen.find(person => person.age <= firstSingleMan.age)
// console.log(suitablePartnerForAli)

// const foo = [100, 2, 1, 5, 1000000].sort((a, b) => {
//     console.log(a)
//     console.log(b)
//     return a - b
//     })

const suitablePartnerForAli = people
    .filter(person => !person.isMale && !person.isMarried)
    .sort((person1, person2) => person2.age - person1.age)
    .find(person => person.age <= firstSingleMan.age)
console.log(suitablePartnerForAli.firstName)

const sortedByIncome = people.sort((person1, person2) => person2.salary - person1.salary)
console.log(sortedByIncome)

// let sum = 0;
// people.forEach(person => {
//     sum = sum + person.salary
// })
const sum = people.reduce((accumulative, person) => accumulative + person.salary, 0);
const count = people.length;
console.log(sum)
console.log(sum / count)


console.log(
    people.filter(person => person.isMale).reduce((acc, person) => acc + person.age, 0)
)

console.log(
    people.reduce((acc, person) => acc + (person.isMale ? person.age : 0), 0)
)

// jobs = {
//     'student': 2,
//     'teacher': 3,
//     ...
// }

// const jobs = {}
// people.forEach((person) => {
//     // if (jobs[person.job]) {
//     //     jobs[person.job] = jobs[person.job] + 1
//     // } else {
//     //     jobs[person.job] = 1
//     // }
//     jobs[person.job] = (jobs[person.job] || 0) + 1
// })

const jobs = people.reduce((acc, person) => {
    acc[person.job] = (acc[person.job] || 0) + 1
    return acc
}, {})

console.log(jobs)

const simpleObj = {
    a: 1,
    b: 2,
    c: 3
}
const simpleArr = Object.entries(simpleObj)
console.log(simpleArr)

const simpleArrKeys = Object.keys(simpleObj)
console.log(simpleArrKeys)
const simpleArrValues = Object.values(simpleObj)
console.log(simpleArrValues)

const simpleObj2 = Object.fromEntries([['d', 4], ['e', 5], ['d', 10]])
console.log(simpleObj2)

const jobsMaxSalary = people.reduce((acc, person) => {
    // if (acc[person.job] && (person.salary > acc[person.job])) {
    //     acc[person.job] = person.salary
    // } else {
    //     acc[person.job] = person.salary
    // }
    acc[person.job] = Math.max(person.salary, (acc[person.job] || 0))
    return acc
}, {})
console.log(jobsMaxSalary)

// const jobsMaxSalaryArr = Object.entries(jobsMaxSalary).sort((job1, job2) => job2[1] - job1[1])
const jobsMaxSalaryArr = Object.entries(jobsMaxSalary).sort((([, salary1]), ([, salary2])) => salary2 - salary1)
console.log(jobsMaxSalaryArr)

const bestJobBySalary = jobsMaxSalaryArr[0]
console.log(bestJobBySalary)

const [jobName, jobSalary] = bestJobBySalary
console.log(jobName)
console.log(jobSalary)

console.log(
    Math.min(2, 1)
)
console.log(
    Math.max(2, 1)
)
console.log(
    Math.floor(2.2)
)
console.log(
    Math.ceil(2.2)
)
console.log(
    Math.round(2.2)
)
console.log(
    Math.round(2.6)
)

const foo = ['a', 'b', 'c']
const a1 = foo[0]
console.log(a1)
const [a2, b2] = foo
console.log(a2)
console.log(b2)
const [, b3] = foo
console.log(b3)
