const products = [
  { name: "Laptop", category: "electronics", price: 50000, rating: 4.5 },
  { name: "Shirt", category: "clothing", price: 1200, rating: 4.0 },
  { name: "Book - JavaScript", category: "books", price: 800, rating: 5.0 },
  { name: "Headphones", category: "electronics", price: 2000, rating: 4.3 },
  { name: "Jeans", category: "clothing", price: 1800, rating: 4.1 },
];

function displayProducts(list) {
  let container = document.getElementById("productList");
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>Category: ${p.category}</p>
        <p>Price: ₹${p.price}</p>
        <p>Rating: ⭐ ${p.rating}</p>
      </div>
    `;
  });
}

function filterProducts() {
  let category = document.getElementById("categoryFilter").value;
  let filtered = category === "all" ? products : products.filter(p => p.category === category);
  displayProducts(filtered);
}

function sortProducts() {
  let option = document.getElementById("sortFilter").value;
  let sorted = [...products];

  if (option === "priceLow") sorted.sort((a, b) => a.price - b.price);
  if (option === "priceHigh") sorted.sort((a, b) => b.price - a.price);
  if (option === "ratingHigh") sorted.sort((a, b) => b.rating - a.rating);

  displayProducts(sorted);
}

window.onload = () => displayProducts(products);
