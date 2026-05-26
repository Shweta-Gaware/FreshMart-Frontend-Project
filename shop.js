const products = [

    {
        id: 1,
        name: "Fresh Apple",
        price: "₹120",
        image: "images/shelley-pauls-I58f47LRQYM-unsplash.jpg",
        category: "Fruits"
    },

    {
        id: 2,
        name: "Banana",
        price: "₹60",
        image: "images/banana.jpg",
        category: "Fruits"
    },

    {
        id: 3,
        name: "Fresh Tomato",
        price: "₹50",
        image: "images/tomato.jpg",
        category: "Vegetables"
    },

    {
        id: 4,
        name: "Broccoli",
        price: "₹90",
        image: "images/brocolli.jpg",
        category: "Vegetables"
    },

    {
        id: 5,
        name: "Organic Milk",
        price: "₹60",
        image: "images/Organic Milk.jpg",
        category: "Dairy"
    },

    {
        id: 6,
        name: "Cheese",
        price: "₹180",
        image: "images/cheese.jpg",
        category: "Dairy"
    },

    {
        id: 7,
        name: "Potato Chips",
        price: "₹40",
        image: "images/chips.jpg",
        category: "Snacks"
    },

    {
        id: 8,
        name: "Chocolate Cookies",
        price: "₹80",
        image: "images/cookies.jpg",
        category: "Snacks"
    },

    {
        id: 9,
        name: "Orange Juice",
        price: "₹110",
        image: "images/juice.jpg",
        category: "Beverages"
    },

    {
        id: 10,
        name: "Brown Bread",
        price: "₹45",
        image: "images/bread.jpg",
        category: "Bakery"
    }

];

const shopProducts = document.getElementById("shop-products")

products.forEach((product)=>{

    shopProducts.innerHTML += `
    
    <div class="card shop-card">

    <img src="${product.image}" class="card-img-top">

    <div class="shop-body">

    <span class="product-category"> ${product.category}</span>
    <h5 class="shop-title">${product.name}</h5>
    <p class="shop-price">${product.price}</p>

     <button class="shop-btn add-cart">
            Add To Cart
        </button>


     </div>
    
    </div>
    `

})
const cart = JSON.parse(localStorage.getItem("cart")) || [];

const addToCartButtons = document.querySelectorAll(".add-cart");

const cartCount = document.getElementById("cart-count");

cartCount.innerText = cart.length;

addToCartButtons.forEach((button,index)=>{

   button.addEventListener("click", ()=>{

    //   let cart = JSON.parse(localStorage.getItem("cart")) || [];

      cart.push({
         ...products[index],
         quantity: 1
      });

      localStorage.setItem("cart", JSON.stringify(cart)); 
      
      cartCount.innerText = cart.length;

      alert("Product Added To Cart");

   })

})
