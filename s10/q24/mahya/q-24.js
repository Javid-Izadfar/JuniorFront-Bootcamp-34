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

//1.1
console.log(products.length);

//1.2
const productNames = products.map((product) => product.name);

console.log(productNames);

//1.3
const lessThan200 = products.filter((product) => product.price < 200);

console.log(lessThan200);

//1.4
const electronicProducts = products.filter(
  (product) => product.category === "Electronics",
);

console.log(electronicProducts);

//1.5
const productInfo = products.map((product) => [product.name, product.price]);

console.log(productInfo);

//2.6
const firstProduct = products.find((product) => product.rating > 4.8);

console.log(firstProduct);

//2.7
const unavailableProduct = products.find(
  (product) => product.isAvailable === false,
);

console.log(unavailableProduct);

//2.8
const zeroStock = products.some((product) => product.stock === 0);

console.log(zeroStock);

//2.9
const allMoreThan10 = products.every((product) => product.price > 10);

console.log(allMoreThan10);

//2.10
const allAvailablesHaveReviews = products
  .filter((product) => product.isAvailable === true)
  .every((product) => product.reviews >= 1);

console.log(allAvailablesHaveReviews);

//3.11
const discountedProducts = products.map((product) => {
  const newProduct = {};

  Object.keys(product).forEach((key) => {
    newProduct[key] = product[key];
  });

  newProduct.price = product.price * 0.85;

  return newProduct;
});

console.log(discountedProducts);

//3.12
const availableProducts = products
  .filter((product) => product.isAvailable === true)
  .map((product) => product.name);

console.log(availableProducts);

//3.13
const productNameAndTotalReview = products.map((product) => [
  product.name,
  product.reviews,
]);

console.log(productNameAndTotalReview);

//3.14
const sportsProducts = products.filter((product) =>
  product.tags.some((tag) => tag === "Sports"),
);

console.log(sportsProducts);

//3.15
const categories = products.reduce((result, product) => {
  result[product.category] = product.category;
  return result;
}, {});

const uniqueCategories = Object.keys(categories);

console.log(uniqueCategories);

//4.16
const totalValue = products
  .filter((product) => product.isAvailable === true)
  .reduce(
    (totalValue, product) => totalValue + product.price * product.stock,
    0,
  );

console.log(totalValue);

//4.17
const totalReviews = products.reduce((acc, product) => {
  return acc + product.reviews;
}, 0);

console.log(totalReviews);

//4.18
const totalRating = products.reduce((acc, product) => {
  return acc + product.rating;
}, 0);

const averageRating = totalRating / products.length;

console.log(averageRating);

//4.19
const categoryCount = products.reduce((acc, product) => {
  if (acc[product.category] === undefined) {
    acc[product.category] = 1;
  } else {
    acc[product.category] = acc[product.category] + 1;
  }
  return acc;
}, {});

console.log(categoryCount);

//4.20
const mostExpensiveProduct = products.reduce((max, product) => {
  if (max.price > product.price) {
    return max;
  }
  return product;
});

console.log(mostExpensiveProduct);

//5.21
const availablesCount = products.filter(
  (product) => product.isAvailable === true,
).length;

const unavailablesCount = products.filter(
  (product) => product.isAvailable === false,
).length;

console.log(availablesCount);
console.log(unavailablesCount);

//5.22
const totalStock = products
  .filter((product) => product.category === "Electronics")
  .reduce((acc, product) => acc + product.stock, 0);

console.log(totalStock);

//5.23
const fashionProducts = products.filter(
  (product) => product.category === "Fashion",
);

const totalFashionPrice = fashionProducts.reduce(
  (acc, product) => acc + product.price,
  0,
);

const averagePrice = totalFashionPrice / fashionProducts.length;

console.log(averagePrice);

//5.24
const inventoryValue = products.reduce((acc, product) => {
  if (acc[product.category] === undefined) {
    acc[product.category] = product.price * product.stock;
  } else {
    acc[product.category] =
      acc[product.category] + product.price * product.stock;
  }
  return acc;
}, {});

console.log(inventoryValue);

//5.25
const mostReviewedProducts = products.reduce((max, product) => {
  if (max.reviews > product.reviews) {
    return max;
  }
  return product;
});

console.log(mostReviewedProducts);
