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


//1. Find the total number of products.

const totalProducts = products.length;
console.log(totalProducts);

//2. Create an array containing only product names.

const productNames = products.map((product) => product.name);
console.log(productNames);

//3. Find all products that cost less than $200.

const cheapProducts = products.filter((product) => product.price < 200);
console.log(cheapProducts);

//4. Find all Electronics products.

const electronicsProducts = products.filter(
  (product) => product.category === "Electronics",
);
console.log(electronicsProducts);

//5. Create an array containing product names and their prices.

//6. Find the first product with a rating higher than 4.8.

const topRatedProduct = products.find((product) => product.rating > 4.8);
console.log(topRatedProduct);

//7. Find the first unavailable product.

const firstUnavailable = products.find((product) => !product.isAvailable);
console.log(firstUnavailable);

//8. Check whether there is any product with zero stock.

const zeroStock = products.some((product) => product.stock === 0);
console.log(zeroStock);

//9. Check whether all products are priced higher than $10.

const higherTen = products.every((product) => product.price > 10);
console.log(higherTen);

//10. Check whether every available product has at least one review.

const allAvailableReviews = products
  .filter((product) => product.isAvailable)
  .every((product) => product.reviews > 0);

console.log(allAvailableReviews);

//11. Create a new array with a 15% discount applied to every product.
//12. Create a list of names of products that are currently available.

const availableProductNames = products
  .filter((product) => product.isAvailable)
  .map((product) => product.name);

console.log(availableProductNames);

//13. Create an array containing each product's name and total review count.
//14. Find all products tagged as Sports.

const sportsProducts = products.filter((product) =>
  product.tags.includes("Sports"),
);
console.log(sportsProducts);

//15. Create an array of unique product categories.

//16. Calculate the total value of all available stock (price × stock).

const totalAvailableValue = products
  .filter((product) => product.isAvailable)
  .reduce((total, product) => {
    return total + product.price * product.stock;
  }, 0);

console.log(totalAvailableValue);

//17. Calculate the total number of reviews across all products.

const totalReviews = products.reduce((sum, product) => {
  return sum + product.reviews;
}, 0);

console.log(totalReviews);

//18. Calculate the average product rating.

const totalRating = products.reduce((sum, product) => {
  return sum + product.rating;
}, 0);

const averageRating = totalRating / products.length;

console.log(averageRating);

//19. Count the number of products in each category.
//20. Find the most expensive product.

const mostExpensiveProduct = products.reduce((mostExpensive, product) => {
  return product.price > mostExpensive.price ? product : mostExpensive;
}, products[0]);

console.log(mostExpensiveProduct);

//21. Calculate how many products are available and unavailable.
//22. Find the total stock of Electronics products.

const electronicsStock = products
  .filter((product) => product.category === "Electronics")
  .reduce((total, product) => {
    return total + product.stock;
  }, 0);

console.log(electronicsStock);

//23. Find the average price of Fashion products.

const fashionProducts = products.filter(
  (product) => product.category === "Fashion",
);

const totalFashionPrice = fashionProducts.reduce((sum, product) => {
  return sum + product.price;
}, 0);

const averageFashionPrice = totalFashionPrice / fashionProducts.length;

console.log(averageFashionPrice);

//24. Create an object containing the total inventory value for each category.
//25. Find the most reviewed product.

const mostReviewedProduct = products.reduce(
  (max, product) => (product.reviews > max.reviews ? product : max),
  products[0],
);
