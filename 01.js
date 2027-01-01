// API Practice — 5 Questions
// API:
// https://dummyjson.com/products?limit=10
// 🟢 Q1 — Total Products
// API se data fetch karo aur total products count console me print karo.

// 🟢 Q2 — First Product
// API se data fetch karke first product ka:
// - title
// - price
// print karo.

// 🟢 Q3 — for...of Practice
// API se products fetch karo.
// for...of ka use karke har product ka title aur price print karo.

// 🟢 Q4 — Condition 🔥
// API se products fetch karo aur for...of ka use karke sirf un products ko print karo jinki price 100 se greater hai.

// 🟢 Q5 — try...catch + API 🔥
// getProducts() naam ka async function banao.

// Function ke andar:
// 1. API ko fetch() karo.
// 2. response.json() se data lo.
// 3. response.ok check karo.
// 4. Agar response successful nahi hai → throw new Error()
// 5. try...catch se error handle karo.
// 6. Successfully data milne par first 5 product titles print karo.





const fetchProducts = async () => {
    try {
        const res = await fetch('https://dummyjson.com/products?limit=10');

        if (!res.ok) throw new Error('Product Not Loaded' + res.statusText);

        const data = await res.json();   
        
        const titles = data.products.slice(0, 5).map((product) => product.title)
        console.log(titles)

    } catch (error) {

        console.log(error.message);

    } finally {

        console.log("Process Complete");
    }
};

fetchProducts();
