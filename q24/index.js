const products = [
  {
    id: 1,
    name: "MacBook Air M3",
    category: "Electronics",
    price: 1200,
    stock: 8,
    rating: 4.8,
    reviews: 245,
    isAvailable: true,
    tags: ["Laptop", "Apple", "Computer"],
  },
  {
    id: 2,
    name: "iPhone 15",
    category: "Electronics",
    price: 900,
    stock: 15,
    rating: 4.6,
    reviews: 520,
    isAvailable: true,
    tags: ["Phone", "Apple", "Mobile"],
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    category: "Electronics",
    price: 850,
    stock: 0,
    rating: 4.7,
    reviews: 410,
    isAvailable: false,
    tags: ["Phone", "Samsung", "Mobile"],
  },
  {
    id: 4,
    name: "Nike Air Max",
    category: "Fashion",
    price: 150,
    stock: 25,
    rating: 4.5,
    reviews: 180,
    isAvailable: true,
    tags: ["Shoes", "Nike", "Sports"],
  },
  {
    id: 5,
    name: "Adidas Hoodie",
    category: "Fashion",
    price: 80,
    stock: 12,
    rating: 4.2,
    reviews: 95,
    isAvailable: true,
    tags: ["Clothing", "Adidas", "Sports"],
  },
  {
    id: 6,
    name: "Sony WH-1000XM5",
    category: "Electronics",
    price: 350,
    stock: 6,
    rating: 4.9,
    reviews: 680,
    isAvailable: true,
    tags: ["Headphones", "Sony", "Audio"],
  },
  {
    id: 7,
    name: "Coffee Maker",
    category: "Home",
    price: 120,
    stock: 0,
    rating: 4.1,
    reviews: 75,
    isAvailable: false,
    tags: ["Kitchen", "Coffee", "Appliance"],
  },
  {
    id: 8,
    name: "Gaming Mouse",
    category: "Electronics",
    price: 65,
    stock: 30,
    rating: 4.4,
    reviews: 320,
    isAvailable: true,
    tags: ["Gaming", "Computer", "Accessories"],
  },
  {
    id: 9,
    name: "Office Chair",
    category: "Home",
    price: 280,
    stock: 4,
    rating: 4.3,
    reviews: 110,
    isAvailable: true,
    tags: ["Furniture", "Office", "Chair"],
  },
  {
    id: 10,
    name: "Running Shoes",
    category: "Fashion",
    price: 110,
    stock: 18,
    rating: 4.6,
    reviews: 210,
    isAvailable: true,
    tags: ["Shoes", "Running", "Sports"],
  },
  {
    id: 11,
    name: "iPad Air",
    category: "Electronics",
    price: 700,
    stock: 9,
    rating: 4.7,
    reviews: 390,
    isAvailable: true,
    tags: ["Tablet", "Apple", "Computer"],
  },
  {
    id: 12,
    name: "Leather Backpack",
    category: "Fashion",
    price: 95,
    stock: 0,
    rating: 4.0,
    reviews: 65,
    isAvailable: false,
    tags: ["Bag", "Leather", "Accessories"],
  },
];

// ## Part 1 – Basic Operations

// 1. Find the total number of products.
const totalProducts = products.length;
console.log(totalProducts);

// 2. Create an array containing only product names.
const productNames = products.map((product) => product.name);
console.log(productNames);

// 3. Find all products that cost less than $200.
const Products200 = products.filter((product) => product.price < 200);
console.log(Products200);

// 4. Find all Electronics products.
const electronicsProducts = products.filter(
  (product) => product.category === "Electronics",
);
console.log(electronicsProducts);

// 5. Create an array containing product names and their prices.
const productInfo = products.map((product) => ({
  name: product.name,
  price: product.price,
}));
console.log(productInfo);

// Part 2 – Find & Check

// 6. Find the first product with a rating higher than 4.8.
const ProductRate4 = products.find((product) => product.rating > 4.8);
console.log(ProductRate4);

// 7. Find the first unavailable product.
const unavailableProduct = products.find((product) => !product.isAvailable);
console.log(unavailableProduct);

// 8. Check whether there is any product with zero stock.
const zeroStock = products.some((product) => product.stock === 0);
console.log(zeroStock);

// 9. Check whether all products are priced higher than $10.
const allProducts10 = products.every((product) => product.price > 10);
console.log(allProducts10);

// 10. Check whether every available product has at least one review.
const availableOne = products
  .filter((product) => product.isAvailable)
  .every((product) => product.reviews >= 1);
console.log(availableOne);

// Part 3 - Transformations

// 11. Create a new array with a 15% discount applied to every product.
const Products15 = products.map((product) => ({
  ...product,
  price: product.price * (1 - 0.15),
}));
console.log(Products15);

// 12. Create a list of names of products that are currently available.
const availableProduct = products
  .filter((product) => product.isAvailable)
  .map((product) => product.name);
console.log(availableProduct);

// 13. Create an array containing each product's name and total review count.
const productReviews = products.map((product) => ({
  name: product.name,
  reviews: product.reviews,
}));
console.log(productReviews);

// 14. Find all products tagged as Sports.
const sportsProducts = products.filter((product) =>
  product.tags.includes("Sports"),
);
console.log(sportsProducts);

// 15. Create an array of unique product categories.
let uniqueProduct = [];
products.forEach((product) => {
  if (!uniqueProduct.includes(product.category)) {
    uniqueProduct.push(product.category);
  }
});
console.log(uniqueProduct);

// Part 4

// 16. Calculate the total value of all available stock (price × stock).
const totalStock = products.reduce((acc, product) => {
  if (product.isAvailable) {
    return acc + product.price * product.stock;
  }

  return acc;
}, 0);
console.log(totalStock);

// 17. Calculate the total number of reviews across all products.
const totalReviews = products.reduce((acc, product) => {
  return acc + product.reviews;
}, 0);
console.log(totalReviews);

// 18. Calculate the average product rating.
const totalRate = products.reduce((acc, product) => {
  return acc + product.rating;
}, 0);
const averageRating = totalRate / products.length;
console.log(averageRating);

// 19. Count the number of products in each category.
const numberCategory = products.reduce((acc, product) => {
  acc[product.category] =
    1 + (acc[product.category] ? acc[product.category] : 0);
  return acc;
}, {});
console.log(numberCategory);

// 20. Find the most expensive product.
const mostExpensive = products.sort(
  (price1, price2) => price2.price - price1.price,
)[0];
console.log(mostExpensive);

// Part 5

// 21. Calculate how many products are available and unavailable.
const availableProducts = products.filter((product) => product.isAvailable);
console.log(availableProducts.length);
const unavailableProducts = products.filter((product) => !product.isAvailable);
console.log(unavailableProducts.length);

// 22. Find the total stock of Electronics products.
const electronicsProduct = products
  .filter((product) => product.category === "Electronics")
  .reduce((acc, product) => acc + product.stock, 0);
console.log(electronicsProduct);

// 23. Find the average price of Fashion products.
const fashionPro = products.filter((product) => product.category === "Fashion");
const totalFashionP = fashionPro.reduce((acc, product) => {
  return acc + product.price;
}, 0);
const averageFashion = totalFashionP / fashionPro.length;
console.log(averageFashion);

// 24. Create an object containing the total inventory value for each category.

// 25. Find the most reviewed product.
const mostReviewed = [];
console.log(mostReviewed);
