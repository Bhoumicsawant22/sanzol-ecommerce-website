// Sample product data with one slider product and one simple product
const products = [
  {
    name: "SANZOL TOILET CLEANER",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL TOILET CLEANER.png"

      
      
    ],

    // sale: true
  },
  {
    name: "SANZOL TOILET CLEANER 5 LTR",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL TOILET CLEANER 5 LTR.png"
      
    ],
  },
  {
    name: "SANZOL SURFACE CLEANER ROSE",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL SURFACE CLEANER ROSE.png"
    ],
  },
  {
    name: "SANZOL SURFACE CLEANER MOGRA",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL SURFACE CLEANER MOGRA.png"
    ],
  },
  {
    name: "SANZOL SURFACE CLEANER LIME",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL SURFACE CLEANER LIME.png"
    ],
  },
  {
    name: "SANZOL MILKY FLOOR CLEANER",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL MILKY FLOOR CLEANER.png"
    ],
  },
  {
    name: "SANZOL LIQUID DETERGENT",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL LIQUID DETERGENT.png"
    ],
  },
  {
    name: "SANZOL LIQUID DETERGENT 5 LTR",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL LIQUID DETERGENT 5 LTR.png"
    ],
  },
  {
    name: "SANZOL KITCHEN DEGREASER",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL KITCHEN DEGREASER.png"
    ],
  },
  {
    name: "SANZOL GLASS CLEANER",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL GLASS CLEANER.png"
    ],
  },
  {
    name: "SANZOL GLASS CLEANER 5 LTR",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL GLASS CLEANER 5 LTR.png"
    ],
  },
  {
    name: "SANZOL FABRIC WHITENER",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL FABRIC WHITENER.png"
    ],
  },
  {
    name: "SANZOL FABRIC CONDITIONER",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL FABRIC CONDITIONER.png"
    ],
  },
  {
    name: "SANZOL FABRIC CONDITIONER 5LTR",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL FABRIC CONDITIONER 5LTR.png"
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
    name: "SANZOL BATHROOM CLEANER",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL BATHROOM CLEANER.png"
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
    link: "Dete+Fabric_cond.html"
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
    name: "SANZOL BATHROOM CLEANER 5 LTR",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/BATHROOM CLEANER 5 LTR.png"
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
      ${product.sale ? `
        <span class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          SALE
        </span>` : ``}
      <img
        src="${product.images[0]}"
        alt="${product.name}"
        class="w-full h-56 object-contain rounded-md"
      >
      <h3 class="text-lg font-semibold mt-4">${product.name}</h3>
      <a
        href="${product.link}"
        class="w-full block text-center mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Know More
      </a>
    </div>
  `;
});
