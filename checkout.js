
const cart = JSON.parse(localStorage.getItem("cart")) || []

const checkoutItem = document.getElementById("checkout-item")

const cartCount = document.getElementById("cart-count");

 let totalQuantity = 0;
 let subtotal = 0;
  let deliveryCharge = 40;

cart.forEach((product, index)=>{

    const quantity = product.quantity || 1;
    totalQuantity += quantity;

   
     subtotal += parseInt(product.price.replace("₹","")) * quantity
   

    checkoutItem.innerHTML += `
     
    <div class="checkout-product">
      
       <img src="${product.image}">
       <div class="checkout-product-details">
        
          <h2>${product.name}</h2>
          <p class="qty">Qty:${product.quantity}</p>
       </div>

       <h6>${product.price}</h6>

    </div>
    
    `

})
const total = subtotal + deliveryCharge;
cartCount.innerText = totalQuantity;
document.getElementById("subtotal").innerText = `₹${subtotal}`;
document.getElementById("finalTotal").innerText = `₹${total}`





// when click on the place order button withing filling form it shpuld not procedd that is written in the below

const checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    localStorage.removeItem("cart");

    window.location.href = "success.html";

});