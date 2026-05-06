// Sample product data with one slider product and one simple product
const products = [
  {
    name: "SANZOL LIQUID DETERGENT",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL LIQUID DETERGENT.png"
    ],
  },
  {
    name: "SANZOL LIQUID DETERGENT 5 LTR",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL LIQUID DETERGENT 5 LTR.png"
    ],
  },
  {
    name: "SANZOL FABRIC WHITENER",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL FABRIC WHITENER.png"
    ],
  },
  {
    name: "SANZOL FABRIC CONDITIONER",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL FABRIC CONDITIONER.png"
    ],
  },
  {
    name: "SANZOL FABRIC CONDITIONER 5LTR",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL FABRIC CONDITIONER 5LTR.png"
    ],
  },
  {
    name: "SANZOL 2 IN 1 POWER DETERGENT + CONDITIONER",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL 2 IN 1 POWER DETERGENT + CONDITIONER.png"
    ],
  },
  {
    name: "SANZOL 2 IN 1 POWER DETERGENT + CONDITIONER 5 LTR",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL 2 IN 1 POWER DETERGENT + CONDITIONER 5 LTR.png"
    ],
  }, 
  
    // Add more products as needed...
  ];
  
  const productContainer = document.getElementById("productContainer");

products.forEach((product) => {
  productContainer.innerHTML += `
    <div class="custom-product-card p-4 rounded-lg shadow-lg hover:scale-105 transition transform relative min-h-[400px]">
      ${
        product.sale
          ? '<span class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">SALE</span>'
          : ''
      }
      <img src="${product.images[0]}" alt="${product.name}" class="w-full h-56 object-contain rounded-md">
      <h3 class="text-lg font-semibold mt-4">${product.name}</h3>
      <button class="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
        Know More
      </button>
    </div>
  `;
});
  