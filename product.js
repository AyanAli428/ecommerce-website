// get container
const detailContainer = document.getElementById("product-detail");

// get product from localStorage
const product = JSON.parse(localStorage.getItem("selectedProduct"));

if (product) {
    detailContainer.innerHTML = `
        <div class="card mx-auto" style="max-width: 500px;">
            <img src="${product.image}" class="card-img-top p-3"
                 style="height:300px; object-fit:contain;">
            <div class="card-body">
                <h4 class="card-title">${product.title}</h4>
                <p><strong>Price:</strong> $${product.price}</p>
                <p><strong>Category:</strong> ${product.category}</p>
                <p><strong>Description:</strong> ${product.description}</p>
                <a href="shop.html" class="btn btn-secondary">Back to Shop</a>
            </div>
        </div>
    `;
} else {
    detailContainer.innerHTML = "<p>Product not found.</p>";
}

