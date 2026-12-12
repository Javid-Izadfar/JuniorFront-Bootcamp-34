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

//1 List of married people

const marriedNames = people
  .filter((person) => person.isMarried)
  .map((person) => person.firstName);
console.log(marriedNames);

//2 List of people living in Tehran and younger than 30 years

const youngTehranPeople = people
  .filter((person) => person.city === "Tehran" && person.age < 30)
  .map((person) => person.firstName);
console.log(youngTehranPeople);

//3 Whats the name of first male person who makes more than 40k

const firstRichMale = people.find(
  (person) => person.isMale && person.salary > 40000,
);
console.log(firstRichMale.firstName);

//4 is there anyone younger than 19

const YoungerThan19 = people.find((person) => person.age < 19);

console.log(YoungerThan19 ? "Yes" : "No");

//5 does everyone have atleast one skill?

const everyoneHasSkill = people.every((person) => person.skills.length > 0);

console.log(everyoneHasSkill ? "Yes" : "No");

//6 List of people name who know how to use CSS

const cssPeople = people
  .filter((person) => person.skills.includes("CSS"))
  .map((person) => person.firstName);

console.log(cssPeople);

//7 how much a person knowing both typescript and css makes?

const typescriptAndCssSalary = people
  .filter(
    (person) =>
      person.skills.includes("TypeScript") && person.skills.includes("CSS"),
  )
  .map((person) => person.salary);

console.log(typescriptAndCssSalary);
