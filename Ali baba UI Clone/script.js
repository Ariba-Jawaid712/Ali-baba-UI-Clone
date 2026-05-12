const products = [
  { name: "Wireless Earbuds", price: "$25", image: "https://www.sovo.com.pk/cdn/shop/files/SBT-950-WEB-PNG-min.png?v=1754951938&width=1080" },
  { name: "Smart Watch", price: "$40", image: "https://fonepro.pk/wp-content/uploads/image-30.png" },
  { name: "Gaming Mouse", price: "$15", image: "https://www.amkette.com/cdn/shop/collections/E_Mice_2.png?v=1713247957" },
  { name: "Bluetooth Speaker", price: "$30", image: "https://atlas-content-cdn.pixelsquid.com/assets_v2/261/2611875836407583755/previews/G03-200x200.jpg" },
  { name: "USB Charger", price: "$10", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0g1bul4nhEcNl7jw_mFVT2h4tcwPM1urIVQ&s" },
  { name: "LED Desk Lamp", price: "$20", image: "https://aenzayhomes.pk/wp-content/uploads/2022/02/LED-Desk-Lamp-W.jpg" }
];

const productContainer = document.getElementById('productContainer');

// Render Products
function displayProducts(filteredProducts) {
  productContainer.innerHTML = '';
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
    `;
    productContainer.appendChild(card);
  });
}

displayProducts(products);

// Search Functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const searchTerm = searchInput.value.toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm)
  );
  displayProducts(filtered);
});
