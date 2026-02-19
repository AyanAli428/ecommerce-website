const API_URL = "https://fakestoreapi.com/products";
const productsContainer = document.getElementById("products");

let allProducts = [];

// Fetch products
async function getProducts() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        allProducts = data;
        displayProducts(allProducts);

        console.log(data);
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

// Display products
function displayProducts(products) {
    productsContainer.innerHTML = "";

    products.forEach(product => {
        console.log(product);
        productsContainer.innerHTML += `
            <div class="product-col">
                <div class="card product-card h-100">
                    <img src="${product.image}" class="card-img-top p-3">
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title">${product.title}</h6>
                        <p class="fw-bold">$${product.price}</p>
                        <button class="btn btn-dark mt-auto" onclick="viewProduct(${product.id})">
                            View Product
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Filter products (called from HTML)
function filterProducts(category) {
    if (category === "all") {
        displayProducts(allProducts);
        return;
    }

    let filtered = [];

    if (category === "men") {
        filtered = allProducts.filter(p => p.category === "men's clothing");
    } else if (category === "women") {
        filtered = allProducts.filter(p => p.category === "women's clothing");
    } else if (category === "electronics") {
        filtered = allProducts.filter(p => p.category === "electronics");
    } else if (category === "jewelry") {
        filtered = allProducts.filter(p => p.category === "jewelery");
    }

    displayProducts(filtered);
}

// Save product to localStorage for detail page
function viewProduct(id) {
    const selectedProduct = allProducts.find(p => p.id === id);
    localStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));
    window.location.href = "product.html";
}

// Load products on page load
getProducts();

