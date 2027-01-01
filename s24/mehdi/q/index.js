// # Part 1 – Basic Operations

// 1. Find the total number of products.
// 2. Create an array containing only product names.
// 3. Find all products that cost less than $200.
// 4. Find all Electronics products.
// 5. Create an array containing product names and their prices.

const products = [
    {
        id: 1,
        name: 'MacBook Air M3',
        category: 'Electronics',
        price: 1200,
        stock: 8,
        rating: 4.8,
        reviews: 245,
        isAvailable: true,
        tags: ['Laptop', 'Apple', 'Computer']
    },
    {
        id: 2,
        name: 'iPhone 15',
        category: 'Electronics',
        price: 900,
        stock: 15,
        rating: 4.6,
        reviews: 520,
        isAvailable: true,
        tags: ['Phone', 'Apple', 'Mobile']
    },
    {
        id: 3,
        name: 'Samsung Galaxy S24',
        category: 'Electronics',
        price: 850,
        stock: 0,
        rating: 4.7,
        reviews: 410,
        isAvailable: false,
        tags: ['Phone', 'Samsung', 'Mobile']
    },
    {
        id: 4,
        name: 'Nike Air Max',
        category: 'Fashion',
        price: 150,
        stock: 25,
        rating: 4.5,
        reviews: 180,
        isAvailable: true,
        tags: ['Shoes', 'Nike', 'Sports']
    },
    {
        id: 5,
        name: 'Adidas Hoodie',
        category: 'Fashion',
        price: 80,
        stock: 12,
        rating: 4.2,
        reviews: 95,
        isAvailable: true,
        tags: ['Clothing', 'Adidas', 'Sports']
    },
    {
        id: 6,
        name: 'Sony WH-1000XM5',
        category: 'Electronics',
        price: 350,
        stock: 6,
        rating: 4.9,
        reviews: 680,
        isAvailable: true,
        tags: ['Headphones', 'Sony', 'Audio']
    },
    {
        id: 7,
        name: 'Coffee Maker',
        category: 'Home',
        price: 120,
        stock: 0,
        rating: 4.1,
        reviews: 75,
        isAvailable: false,
        tags: ['Kitchen', 'Coffee', 'Appliance']
    },
    {
        id: 8,
        name: 'Gaming Mouse',
        category: 'Electronics',
        price: 65,
        stock: 30,
        rating: 4.4,
        reviews: 320,
        isAvailable: true,
        tags: ['Gaming', 'Computer', 'Accessories']
    },
    {
        id: 9,
        name: 'Office Chair',
        category: 'Home',
        price: 280,
        stock: 4,
        rating: 4.3,
        reviews: 110,
        isAvailable: true,
        tags: ['Furniture', 'Office', 'Chair']
    },
    {
        id: 10,
        name: 'Running Shoes',
        category: 'Fashion',
        price: 110,
        stock: 18,
        rating: 4.6,
        reviews: 210,
        isAvailable: true,
        tags: ['Shoes', 'Running', 'Sports']
    },
    {
        id: 11,
        name: 'iPad Air',
        category: 'Electronics',
        price: 700,
        stock: 9,
        rating: 4.7,
        reviews: 390,
        isAvailable: true,
        tags: ['Tablet', 'Apple', 'Computer']
    },
    {
        id: 12,
        name: 'Leather Backpack',
        category: 'Fashion',
        price: 95,
        stock: 0,
        rating: 4.0,
        reviews: 65,
        isAvailable: false,
        tags: ['Bag', 'Leather', 'Accessories']
    }
];

const result = products.length;

console.log(result); 


// Name Products
const productNames = products.map(product => product.name);

console.log(productNames);

// Price < 200
const priceProducts = products.filter(product => product.price < 200);

console.log(productNames);

// All Elec
const electronics = products.filter(product => product.category === 'Electronics');

console.log(electronics);


//productDetails
const productDetails = products.map(product => ({
    name: product.name,
    price: product.price
}));

console.log(productDetails);



// Part 2 – Find & Check

// Find the first product with a rating higher than 4.8.

// Find the first unavailable product.

// Check whether there is any product with zero stock.

// Check whether all products are priced higher than $10.

// Check whether every available product has at least one review.


// Part 2

// Find Rate
const ratedProduct = products.find(product => product.rating > 4.8);

console.log(ratedProduct);

// Unaval
const UnavalProduct = products.find(product => !product.isAvailable);

console.log(UnavalProduct);

// HasZ
const hasZeroStock = products.some(product => product.stock === 0);

console.log(hasZeroStock); 



// AboveProducts
const aboveProducts = products.every(product => product.price > 10);

console.log(aboveProducts); 

// AllProductsComments
const allProductsComments = products
    .filter(product => product.isAvailable)
    .every(product => product.reviews >= 1);

console.log(allProductsComments); 


// 11. Create a new array with a 15% discount applied to every product.
// 12. Create a list of names of products that are currently available.
// 13. Create an array containing each product's name and total review count.
// 14. Find all products tagged as Sports.
// 15. Create an array of unique product categories.

// discountProducts
const discountProducts = products.map(product => ({
    ...product,
    price: product.price * 0.85 
}));

console.log(discountProducts);

// Create Products 
const availableProductNames = products
    .fillter(product => product.isAvailable)
.map(product=>product.name);

console.log(availableProductNames);

//Select Products
const selectProduts = products.map(p => ({
    name: p.name,
    reviews: p.reviews
}));
console.log(selectProduts);


// Find Sports
const  productsSports=products.filter(p=>p.tags.includes('Sports'));
console.log(productsSports);

// Create Array Set
const newCategory = [
    ...new Set(products.map(p => p.category))
];
console.log(newCategory);

// 16. Calculate the total value of all available stock (price × stock).
// 17. Calculate the total number of reviews across all products.
// 18. Calculate the average product rating.
// 19. Count the number of products in each category.
// 20. Find the most expensive product.

// total Products 
const totalProducts = products.
    filter(p => p.isAvailable)
    .reduce((t, p) => {
        return t * p.price * p.stock;
    }, 0)
console.log(totalProducts);

// total Comments
const totalComments = products.reduce
    ((t, p) => {
        return t + p.reviews;
    }, 0);

// Average Rate
const averageRate = products.reduce((t, p) => {
    return t + p.rating;
}, 0) / products.length;

console.log(averageRate.toFixed(3));


// count category

const countCategory = products.reduce((acc, p) => { 
    if(acc[p.category]) {
        acc[p.category]++;
    } else {
        acc[p.category] = 1;
    }
    return acc; 
}, {});

// Find Product

    const findProduct = products.reduce((max, product) => {
    if (product.price > max.price) {
        return product;
    }
    return max;
});

// 21. Calculate how many products are available and unavailable.
// 22. Find the total stock of Electronics products.
// 23. Find the average price of Fashion products.
// 24. Create an object containing the total inventory value for each category.
// 25. Find the most reviewed product.

// poroductsAvalabeCount
const poroductsAvalabeCount=product.fillter(p=>p.isAvailable).length;
const poroductsUnavalabeCount = product.fillter(p => !p.isAvailable).length;


//totalStockElectronics
const totalStockElectronics = products
    .filter(p => p.category === 'Electronics')
    .reduce((t, p) => t + p.stock, 0);


// averageProducts
const productFashion = products.
    filter(p => p.category === 'Fashion');
const totalPrice = productFashion.reduce((t, p) => {
    return t + p.price;
}, 0)    
const averagePriceFashion = totalPrice / productFashion.length;


// priceStockProoducts
const priceStockProducts = products.reduce((acc, p) => {
    if (acc[p.category]) {
        return [p.category] += p.price * p.stock;
    }
    else {
        return [p.category] = p.price * p.stock;
    }
    return result;

}, {});


// Find productsMoreReviewed
const productsMoreReviewed = products.reduce((acc, p) => {
    if (p.reviews > acc.reviews) {
        return p;
    }
    return max;
});
