// Sample product data with one slider product and one simple product
const products = [
    {
        name: "SANZOL KITCHEN DEGREASER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL KITCHEN DEGREASER.png"
        ],
      },
      {
        name: "SANZOL GLASS CLEANER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL GLASS CLEANER.png"
        ],
      },
      {
        name: "SANZOL GLASS CLEANER 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL GLASS CLEANER 5 LTR.png"
        ],
    },
    {
        name: "SANZOL DISHWASH GEL",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL DISHWASH GEL.png"
        ],
      },
      {
        name: "SANZOL DISHWASH GEL 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL DISHWASH GEL 5 LTR.png"
        ],
      },
      {
        name: "SANZOL 5 IN 1 GEL",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL 5 IN 1 GEL.png"
        ],
      },
      {
        name: "SANZOL SURFACE CLEANER ROSE 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER ROSE 5 LTR.png"
        ],
      },
      {
        name: "SANZOL SURFACE CLEANER LIME 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER LIME 5 LTR.png"
        ],
      },
      {
        name: "SANZOL SURFACE CLEANER LAVENDER 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER LAVENDER 5 LTR.png"
        ],
      },
      {
        name: "SANZOL SURFACE CLEANER MOGRA 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER MOGRA 5 LTR.png"
        ],
      },
      {
        name: "SANZOL SURFACE CLEANER LAVENDER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER LAVENDER.png"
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
    