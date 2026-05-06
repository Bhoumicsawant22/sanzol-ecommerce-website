// Sample product data with one slider product and one simple product
const products = [
  {
    name: "SANZOL TOILET CLEANER",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL TOILET CLEANER.png"
    ],
    // sale: true
  },
  {
    name: "SANZOL TOILET CLEANER 5 LTR",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/SANZOL TOILET CLEANER 5 LTR.png"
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
    name: "SANZOL BATHROOM CLEANER 5LTR",
    price: "₹199.00",
    // Product with a single image (no slider)
    images: [
      "./img/BATHROOM CLEANER 5 LTR.png",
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
    
    // Set up slider functionality for products with multiple images
    // products.forEach((product, index) => {
    //   if (product.images.length > 1) {
    //     const slider = document.getElementById("slider-" + index);
    //     const images = slider.querySelectorAll("img");
    //     const prevBtn = slider.querySelector(".slider-prev");
    //     const nextBtn = slider.querySelector(".slider-next");
    //     const dots = slider.querySelectorAll(".dot");
    //     let current = 0;
    
    //     function showImage(i) {
    //       images.forEach((img, idx) => {
    //         img.classList.toggle("hidden", idx !== i);
    //       });
    //       dots.forEach((dot, idx) => {
    //         dot.classList.toggle("bg-blue-500", idx === i);
    //         dot.classList.toggle("bg-gray-400", idx !== i);
    //       });
    //       current = i;
    //     }
    
    //     prevBtn.addEventListener("click", () => {
    //       let newIndex = (current - 1 + images.length) % images.length;
    //       showImage(newIndex);
    //     });
    //     nextBtn.addEventListener("click", () => {
    //       let newIndex = (current + 1) % images.length;
    //       showImage(newIndex);
    //     });
    //     dots.forEach(dot => {
    //       dot.addEventListener("click", () => {
    //         const i = parseInt(dot.getAttribute("data-index"));
    //         showImage(i);
    //       });
    //     });
    //   }
    // });
    