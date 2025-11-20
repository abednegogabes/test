// Product list
const products = [
 { id: 1, name: "Kenzo Flower", price: 500000},
 { id: 2, name: "Jo Malone London Freesia Cologne", price: 1750000},
 { id: 3, name: "Chanel N°5 L'EAU", price: 2120000 },
 { id: 4, name: "Christian Dior Sauvage", price: 2250000 },
 { id: 5, name: "Cherry Blossom Guerlain", price: 3500000 },
 { id: 6, name: "Coco Mademoiselle Chanel", price: 4750000 }, 
 { id: 7, name: "La Vie Est Belle Lancôme", price: 5125000 },
 { id: 8, name: "Black Opium Yves Saint Laurent", price: 5000000},
 { id: 9, name: "J'adore Dior", price:  2450000 },
 { id: 10, name: "Miss Dior", price: 4950000 },
 { id: 11, name: "Si Giorgio Armani", price: 4250000},
 { id: 12, name: "Chloé Eau de Parfum", price: 4850000},
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
