
// after refreshing the page count becomes 0 so to keep the count as it is even after refreshing the page localstorage is used here

const cart = JSON.parse(localStorage.getItem("cart")) || [];

const addToCartButtons = document.querySelectorAll(".add-cart");

const cartCountElement = document.getElementById("cart-count");

cartCountElement.innerText = cart.length;

// here button inside for eah is parameter variable
addToCartButtons.forEach((button)=>{
    
    button.addEventListener("click",()=>{

        const productCard = button.parentElement.parentElement;

        const productImg = productCard.querySelector("img").src

        const productName = productCard.querySelector(".card-title").innerText;

        const productPrice = productCard.querySelector(".price").innerText;

        const product = {
            image:productImg,
            name: productName,
            price: productPrice,
            quantity:1
        }

        const existingProduct = cart.find((item)=>item.name === productName)

        if(existingProduct){
           existingProduct.quantity += 1;
        }else{
           cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart))

        cartCountElement.innerText = cart.length;

        alert(`${productName} added to cart`)

        console.log(cart)
    })
})