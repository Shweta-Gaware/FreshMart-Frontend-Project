let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");

const totalPrice = document.getElementById("total-price");

const cartCount = document.getElementById("cart-count");

let total = 0;
let totalQuantity = 0;

if(cart.length===0){
 
  cartItems.innerHTML =`
  
       <div class="empty-cart">
            <i class="fa-solid fa-cart-shopping empty-cart-icon"></i>

            <h2>Your cart is empty</h2>

            <p>Add some product to your cart</p>
          
            <a href="shop.html" class="btn btn-warning">Continue Shopping</a>
       </div>
  `
}else{

  cart.forEach((product,index)=>{

   const quantity = product.quantity || 1;

    total += parseInt(product.price.replace("₹","")) * quantity;

    totalQuantity += quantity;



    cartItems.innerHTML += `
    
    <div class="card cart-card">
    
     <img src="${product.image}" class="cart-img">
                    

      <div class="card-details">
           <h4>${product.name}</h4>
           <p >${product.price}</p>
      </div>

       <div class="qty-container">
           <button class="qty-btn minus-btn" data-index="${index}">-</button>

           <span class="qty-count">${product.quantity || 1}</span>

            <button class="qty-btn plus-btn" data-index="${index}">+</button>
       </div>
    
    </div>

    `
})
}

// navbar count of products incereasing and deacreasing ater clicking on plus and minus is from here
cartCount.innerText = totalQuantity;

 const plusButtons = document.querySelectorAll(".plus-btn")

 plusButtons.forEach((button)=>{
  button.addEventListener("click",()=>{
    const index = button.dataset.index

    cart[index].quantity = (cart[index].quantity || 1) + 1;

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload()
  })

 })

 const minusButton = document.querySelectorAll(".minus-btn")

 minusButton.forEach((button)=>{

  button.addEventListener("click",()=>{
    const index = button.dataset.index;

   if((cart[index].quantity || 1) > 1){
    cart[index].quantity -= 1;
    }else{
      cart.splice(index,1)
    }
    localStorage.setItem("cart",JSON.stringify(cart))

    location.reload()
  })
 })



 totalPrice.innerHTML = `Total: ₹${total}`;

 const removeButtons = document.querySelectorAll(".remove-btn")

 removeButtons.forEach((button)=>{

    button.addEventListener("click", ()=>{

        const index= button.dataset.index

        cart.splice(index, 1)

        localStorage.setItem("cart", JSON.stringify(cart));

        location.reload();
    })

 })