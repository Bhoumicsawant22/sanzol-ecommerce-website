// Sample product data with one slider product and one simple product
const products = [
    {
        name: "SANZOL SURFACE CLEANER ROSE",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER ROSE.png"
        ],
      },
      {
        name: "SANZOL SURFACE CLEANER MOGRA",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER MOGRA.png"
        ],
      },
      {
        name: "SANZOL SURFACE CLEANER LIME",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL SURFACE CLEANER LIME.png"
        ],
      },
      {
        name: "SANZOL MILKY FLOOR CLEANER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL MILKY FLOOR CLEANER.png"
        ],
      },
      {
        name: "SANZOL CAMPHOR FLOOR CLEANER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL CAMPHOR FLOOR CLEANER.png"
        ],
      },
      {
        name: "SANZOL BLOSSOM FLOOR CLEANER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL BLOSSOM FLOOR CLEANER.png"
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
        name: "SANZOL CITRONELLA FLOOR CLEANER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL CITRONELLA FLOOR CLEANER.png"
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
        name: "SANZOL PREMIUM GREEN CONCENTRATE 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL PREMIUM GREEN CONCENTRATE 5 LTR.png"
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
      {
        name: "SANZOL PREMIUM GREEN CONCENTRATE",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL PREMIUM GREEN CONCENTRATE.png"
        ],
      },
      {
        name: "SANZOL LEMONGRASS FLOOR CLEANER",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL LEMONGRASS FLOOR CLEANER.png"
        ],
      },
      {
        name: "SANZOL MILKY FLOOR CLEANER 5 LTR",
        price: "₹199.00",
        // Product with a single image (no slider)
        images: [
          "./img/SANZOL MILKY FLOOR CLEANER 5 LTR.png"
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