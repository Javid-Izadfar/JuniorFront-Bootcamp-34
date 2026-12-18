const people = [
  {
    id: 1,
    firstName: "Seti",
    lastName: "Karimi",
    age: 32,
    isMale: false,
    city: "Tehran",
    job: "Designer",
    salary: 45000,
    isMarried: true,
    skills: ["Figma", "Photoshop", "CSS"],
  },
  {
    id: 2,
    firstName: "Ali",
    lastName: "Ahmadi",
    age: 28,
    isMale: true,
    city: "Shiraz",
    job: "Frontend Developer",
    salary: 65000,
    isMarried: false,
    skills: ["JavaScript", "React", "CSS"],
  },
  {
    id: 3,
    firstName: "Sara",
    lastName: "Mohammadi",
    age: 25,
    isMale: false,
    city: "Isfahan",
    job: "Teacher",
    salary: 38000,
    isMarried: false,
    skills: ["JavaScript", "HTML", "CSS"],
  },
  {
    id: 4,
    firstName: "Reza",
    lastName: "Hosseini",
    age: 35,
    isMale: true,
    city: "Tehran",
    job: "Backend Developer",
    salary: 85000,
    isMarried: true,
    skills: ["Node.js", "Express", "MongoDB"],
  },
  {
    id: 5,
    firstName: "Neda",
    lastName: "Rahimi",
    age: 29,
    isMale: false,
    city: "Tabriz",
    job: "UI Designer",
    salary: 52000,
    isMarried: true,
    skills: ["Figma", "Illustrator", "Photoshop"],
  },
  {
    id: 6,
    firstName: "Amir",
    lastName: "Karimi",
    age: 22,
    isMale: true,
    city: "Mashhad",
    job: "Student",
    salary: 0,
    isMarried: false,
    skills: ["HTML", "CSS"],
  },
  {
    id: 7,
    firstName: "Mina",
    lastName: "Jafari",
    age: 31,
    isMale: false,
    city: "Tehran",
    job: "Product Manager",
    salary: 90000,
    isMarried: false,
    skills: ["Management", "Agile", "Jira"],
  },
  {
    id: 8,
    firstName: "Mohammad",
    lastName: "Moradi",
    age: 40,
    isMale: true,
    city: "Shiraz",
    job: "Software Engineer",
    salary: 110000,
    isMarried: true,
    skills: ["JavaScript", "Python", "Docker"],
  },
  {
    id: 9,
    firstName: "Parisa",
    lastName: "Ebrahimi",
    age: 27,
    isMale: false,
    city: "Isfahan",
    job: "Frontend Developer",
    salary: 70000,
    isMarried: false,
    skills: ["Vue", "JavaScript", "Tailwind"],
  },
  {
    id: 10,
    firstName: "Sina",
    lastName: "Abbasi",
    age: 19,
    isMale: true,
    city: "Karaj",
    job: "Student",
    salary: 0,
    isMarried: false,
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 11,
    firstName: "Maryam",
    lastName: "Azizi",
    age: 34,
    isMale: false,
    city: "Tehran",
    job: "HR Manager",
    salary: 60000,
    isMarried: true,
    skills: ["Recruitment", "Communication"],
  },
  {
    id: 12,
    firstName: "Hamed",
    lastName: "Sadeghi",
    age: 26,
    isMale: true,
    city: "Mashhad",
    job: "Frontend Developer",
    salary: 75000,
    isMarried: false,
    skills: ["React", "TypeScript", "CSS"],
  },
  {
    id: 13,
    firstName: "Elham",
    lastName: "Ghasemi",
    age: 23,
    isMale: false,
    city: "Tabriz",
    job: "Student",
    salary: 0,
    isMarried: false,
    skills: ["HTML", "CSS"],
  },
  {
    id: 14,
    firstName: "Pouya",
    lastName: "Hashemi",
    age: 37,
    isMale: true,
    city: "Tehran",
    job: "DevOps Engineer",
    salary: 120000,
    isMarried: true,
    skills: ["Docker", "Kubernetes", "Linux"],
  },
  {
    id: 15,
    firstName: "Shirin",
    lastName: "Fallahi",
    age: 30,
    isMale: false,
    city: "Shiraz",
    job: "Marketing Manager",
    salary: 58000,
    isMarried: true,
    skills: ["SEO", "Content Marketing", "Analytics"],
  },
];

//1
const marriedPeople = people.filter((person) => person.isMarried);
console.log(marriedPeople);

//2
const peopleInTehran = people.filter(
  (person) => person.city === "Tehran" && person.age < 30,
);
console.log(peopleInTehran);

//3
const firstMale = people.find(
  (person) => person.isMale && person.salary > 40000,
);
console.log(firstMale);

//4
const isAnyoneYounger = people.some((person) => person.age < 19);
console.log(isAnyoneYounger);

//5
const skill = people.every((person) => person.skills.length >= 1);
console.log(skill);

//6
const peopleKnowingCss = people
  .filter((person) => person.skills.includes("CSS"))
  .map((person) => person.firstName);
console.log(peopleKnowingCss);

//7
const income2 = people.find(
  (person) =>
    person.skills.includes("TypeScript") && person.skills.includes("CSS"),
);
console.log(income2);
const income = people
  .filter(
    (person) =>
      person.skills.includes("TypeScript") && person.skills.includes("CSS"),
  )
  .map((person) => person.salary);
console.log(income);


const suitableParnerforAli = people
.filter(person => !person.isMale && !person.isMarried)
.sort((person1, person2) => person2.age - person1.age)
.find(person => person.age <= fistSingleMan.age);
console.log(suitableParnerforAli);


const sortedSalaries = people.sort((a, b) => a.salary - b.salary);
console.log(sortedSalaries);

people.forEach((person) => {
  totalSalary += person.salary;
});

const averageSalary = totalSalary / people.length;

console.log(averageSalary);
