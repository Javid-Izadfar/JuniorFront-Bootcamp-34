const myName: string = "jay";
const myAge: number = 32;

type Person = {
  name: string;
  age: number;
  isMale: boolean;
  skills?: string[];
};

const javid: Person = {
  name: "javid",
  age: 32,
  isMale: true,
  skills: ["javascript", "react"],
};
const setarh: Person = {
  name: "setarh",
  age: 32,
  isMale: false,
};

const getName = (person: Person): string => {
  console.log("here");
  return person.name;
};
getName(javid);
// getName('')

type BookId = number;
type Book = {
  id: BookId;
  title: string;
  author: string;
  publishedYear: number;
  pages: number;
  price: number;
  isAvailable: boolean;
  genres: string[];
  rating: number;
  language: "English" | "French" | "Portuguese" | "Farsi";
};
const books: Book[] = [
  {
    id: 1,
    title: "The Martian",
    author: "Andy Weir",
    publishedYear: 2011,
    pages: 369,
    price: 18.99,
    isAvailable: true,
    genres: ["Science Fiction", "Adventure"],
    rating: 4.8,
    language: "English",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    publishedYear: 2018,
    pages: 320,
    price: 21.5,
    isAvailable: true,
    genres: ["Self-help", "Psychology"],
    rating: 4.7,
    language: "English",
  },
  {
    id: 3,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    publishedYear: 2011,
    pages: 443,
    price: 24.0,
    isAvailable: false,
    genres: ["History", "Anthropology"],
    rating: 4.6,
    language: "English",
  },
  {
    id: 4,
    title: "Project Hail Mary",
    author: "Andy Weir",
    publishedYear: 2021,
    pages: 496,
    price: 19.99,
    isAvailable: true,
    genres: ["Science Fiction", "Adventure"],
    rating: 4.9,
    language: "English",
  },
  {
    id: 5,
    title: "Dark Matter",
    author: "Blake Crouch",
    publishedYear: 2016,
    pages: 342,
    price: 16.75,
    isAvailable: false,
    genres: ["Thriller", "Science Fiction"],
    rating: 4.5,
    language: "English",
  },
  {
    id: 6,
    title: "The Alchemist",
    author: "Paulo Coelho",
    publishedYear: 1988,
    pages: 208,
    price: 14.99,
    isAvailable: true,
    genres: ["Fantasy", "Adventure"],
    rating: 4.3,
    language: "Portuguese",
  },
  {
    id: 7,
    title: "1984",
    author: "George Orwell",
    publishedYear: 1949,
    pages: 328,
    price: 12.5,
    isAvailable: true,
    genres: ["Dystopian", "Political Fiction"],
    rating: 4.6,
    language: "English",
  },
  {
    id: 8,
    title: "Clean Code",
    author: "Robert C. Martin",
    publishedYear: 2008,
    pages: 464,
    price: 35.0,
    isAvailable: false,
    genres: ["Programming", "Technology"],
    rating: 4.4,
    language: "English",
  },
  {
    id: 9,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    publishedYear: 2020,
    pages: 256,
    price: 17.99,
    isAvailable: true,
    genres: ["Finance", "Psychology"],
    rating: 4.7,
    language: "English",
  },
  {
    id: 10,
    title: "Dune",
    author: "Frank Herbert",
    publishedYear: 1965,
    pages: 688,
    price: 22.99,
    isAvailable: true,
    genres: ["Science Fiction", "Fantasy"],
    rating: 4.8,
    language: "English",
  },
];

const getBookPublish = books.map(
  (book: Book): Pick<Book, "title" | "publishedYear"> => {
    return {
      title: book.title,
      publishedYear: book.publishedYear,
    };
  },
);

const getBookById = (id: BookId): Book | undefined => {
  return books.find((book) => book.id === id);
};
console.log(getBookById(124124));
