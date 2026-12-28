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

// 1. Find the total number of products.
const totalNumOfProds = products.length
console.log(totalNumOfProds)

// 2. Create an array containing only product names.
const prodsNameArr = products.map(product => product.name)
console.log(prodsNameArr)

// 3. Find all products that cost less than $200.
const lessThan200 = products.filter(product => product.price < 200)
console.log(lessThan200)

// 4. Find all Electronics products.
const electronicProds = products.filter(product => product.category === 'Electronics')
console.log(electronicProds)

// 5. Create an array containing product names and their prices.
// const prodNamesAndPrices = products.map(product => {
//     return {
//         name: product.name,
//         price: product.price
//     }
// })
const prodNamesAndPrices = products.map(product => ({
    name: product.name,
    price: product.price
}))
console.log(prodNamesAndPrices)

// 6. Find the first product with a rating higher than 4.8.
const firstHighRate = products.find(product => product.rating > 4.8)
console.log(firstHighRate)

// 7. Find the first unavailable product.
const firstUnavailableProd = products.find(product => !product.isAvailable)
console.log(firstUnavailableProd)

// 8. Check whether there is any product with zero stock.
// const hasZeroStockProd = !!products.filter(product => !product.stock).length
const hasZeroStockProd = products.some(product => !product.stock)
console.log(hasZeroStockProd)

// 9. Check whether all products are priced higher than $10.
// const allProdsHigherThan10 = products.filter(product => product.price > 10).length === products.length
const allProdsHigherThan10 = products.every(product => product.price > 10)
console.log(allProdsHigherThan10)

// 10. Check whether every available product has at least one review.
// const allAvailProdsHaveReview = products
//     .filter(product => product.isAvailable)
// //     .every(product => !!product.reviews)
// const allAvailProdsHaveReview = products.every(product => {
//     if (product.isAvailable) {
//         return !!product.reviews
//     }
//     return true
// })
const allAvailProdsHaveReview = products
    .every(product => product.isAvailable ? !!product.reviews : true)
console.log(allAvailProdsHaveReview)


// 11. Create a new array with a 15% discount applied to every product.
// const discountApplied = products.map(product => ({
//         id: product.id,
//         name: product.name,
//         category: product.category,
//         price: (product.price * (1 - 0.15)),
//         stock: product.stock,
//         rating: product.rating,
//         reviews: product.reviews,
//         isAvailable: product.isAvailable,
//         tags: product.tags
//     }))
const discountApplied = products.map(product => ({
    ...product,
    price: (product.price * (1 - 0.15)),
}))
console.log(discountApplied)

// 12. Create a list of names of products that are currently available.
const availableProdsName = products.filter(product => product.isAvailable).map(product => product.name)
console.log(availableProdsName)

// 13. Create an array containing each product's name and total review count.
const prodsNameAndTotalCount = products.map(product => ({
    name: product.name,
    reviews: product.reviews
}))
console.log(prodsNameAndTotalCount)

// 14. Find all products tagged as Sports.
// const sportTagProds = products.filter(product => product.tags.some(tag => tag === 'Sports'))
const sportTagProds = products.filter(product => product.tags.includes('Sports'))
console.log(sportTagProds)

// 15. Create an array of unique product categories.
// const uniqueCategories = []
// products.forEach(product => {
//     if (!uniqueCategories.includes(product.category)) {
//         uniqueCategories.push(product.category)
//     }
// })
const uniqueCategories = products.reduce((acc, product) => {
    if (!acc.includes(product.category)) {
        acc.push(product.category)
    }
    return acc
}, [])
console.log(uniqueCategories)

// 16. Calculate the total value of all available stock (price × stock).
// const totalValue = products.reduce((acc, product) => {
//     if (product.isAvailable) {
//         acc = acc + (product.price * product.stock)
//     }
//     return acc
// }, 0)
const totalValue = products
    .reduce((acc, product) => acc + (product.isAvailable ? (product.price * product.stock) : 0) , 0)
console.log(totalValue)

// 17. Calculate the total number of reviews across all products.
const totalReviews = products.reduce((acc, product) => acc + product.reviews, 0)
console.log(totalReviews)

// 18. Calculate the average product rating.
const averageRate = (
        products.reduce((acc, product) => acc + product.rating, 0)
    ) / products.length
console.log(averageRate)

// 19. Count the number of products in each category.
const prodsByCategory = products.reduce((acc, product) => {
    // if (acc[product.category]) {
    //     acc[product.category] = acc[product.category] + 1
    // } else {
    //     acc[product.category] = 1
    // }
    acc[product.category] = 1 + (acc[product.category] ? acc[product.category] : 0)
    return acc
}, {})
console.log(prodsByCategory)

// 20. Find the most expensive product.
// const mostExpensive = products.reduce((acc, product) => (acc.price < product.price) ? product : acc, products[0])
const mostExpensive = products.sort((prod1, prod2) => prod2.price - prod1.price)[0]
console.log(mostExpensive)

// 21. Calculate how many products are available and unavailable.
// const availableProdsCount = products.filter(product => product.isAvailable).length
// const unavailableProdsCount = products.length - availableProdsCount
let availableProdsCount = 0
let unavailableProdsCount = 0
products.forEach(product => {
    product.isAvailable ? availableProdsCount++ : unavailableProdsCount++
    // if (product.isAvailable) {
    //     availableProdsCount = availableProdsCount + 1
    // } else {
    //     unavailableProdsCount = unavailableProdsCount + 1
    // }
})
console.log(availableProdsCount)
console.log(unavailableProdsCount)

// 22. Find the total stock of Electronics products.
const electronicProdsLength = products
    .filter(product => product.category === 'Electronics').length
console.log(electronicProdsLength)

// 23. Find the average price of Fashion products.
const fashionProds = products.filter(product => product.category === 'Fashion')
const averagePriceOfFashion = fashionProds.reduce((acc, prod) => acc + prod.price, 0) / fashionProds.length
console.log(averagePriceOfFashion)

// 24. Create an object containing the total inventory value for each category.
// same as 19

// 25. Find the most reviewed product.
const mostReviewProd = products.sort((prod1, prod2) => prod2.reviews - prod1.reviews)[0]
console.log(mostReviewProd)
