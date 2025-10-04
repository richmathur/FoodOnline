let cart=[];
$(document).ready(function(){
  // Get the current URL's query string (e.g., "?name=John&age=30")
const queryString = window.location.search;
// Create a URLSearchParams object from the query string
const urlParams = new URLSearchParams(queryString);
const name = urlParams.get('name');
document.getElementById("myInput").value=urlParams.get('name');

const myInput = document.getElementById('myInput');

const value = myInput.value.toLowerCase();
     $("#mydiv .card").filter(function() {
      if($(this).text().toLowerCase().indexOf(value) > -1){
        const parentElement = $( this ).parent()[0]  ;
            }
                  else{
        const parentElement = $( this ).parent()[0]  ;
        parentElement.style.display = "none";
      }
      
     });
myInput.addEventListener('keyup', function() {
         $("#mydiv .card").filter(function() {
      if($(this).text().toLowerCase().indexOf(value) > -1){
        const parentElement = $( this ).parent()[0]  ;
            }
                  else{
        const parentElement = $( this ).parent()[0]  ;
        parentElement.style.display = "none";
      }
      
     });
    }); 
});
  

const foodlist = [
  {
    id: 1,
    name: "Biryani",
    image: "images/biryani.jpg",
    description: "A flavorful rice dish with spices and meat.",
    price: 12.99,
  },
  {
    id: 2,
    name: "Pizza",
    image: "images/pizza.jpg",          
  } ,
  {
    id: 3,
    name: "Burger",
    image: "images/burger.jpg",     
  } ,
  {
    id: 4,  
    name: "Chowmin",     
    image: "images/chowmin.jpg",     
  } ,    
  {
    id: 5,
    name: "Dosa",
    image: "images/dosa.jpg",
  } ,    
  {
    id: 6,
    name: "Idli",
    image: "images/idli.jpg",           
  } ,    
  {
    id: 7,    
    name: "Khichdi",            
    image: "images/khichdi.jpg",           
  } ];
addtocart = (buttonElement) => {
   const parentElement = buttonElement.parentNode;
    const item = {
      id: Number(buttonElement.id),
      name: buttonElement.parentNode.querySelector('h4').textContent,
      price: Number(buttonElement.parentNode.querySelector('p').textContent.replace("$", ""))
    };
     if (item) { 
        cart.push(item); 
        updateCartDisplay();
         
    } 
}

function updateCartDisplay() { 
    const cartItemsContainer = document.getElementById('cartItems'); 
    cartItemsContainer.innerHTML = ''; 
    cart.forEach(item => { 
        const cartItemElement = document.createElement('li'); 
        cartItemElement.classList.add('cart-item'); 
        cartItemElement.innerHTML = ` 
            <span>${item.name}</span> 
            <span>$${item.price}</span> 
            <button class="btn btn-danger remove-from-cart" data-id="${item.id}">Remove</button> 
        `; 
        cartItemsContainer.appendChild(cartItemElement); 
    }); 
    updateCartTotal(); 
}   
// Function to update the cart total 
function updateCartTotal() {
   
    const cartTotalElement = document.getElementById('cartTotal'); 
    const total = cart.reduce((acc, item) => acc + item.price, 0); 

    cartTotalElement.textContent =total; 
}   
// Function to filter menu items by category 
function filterMenuByCategory(category) { 
    const filteredItems = menuItems.filter(item => item.category === category); 
    displayMenuItems(filteredItems); 
}
document.addEventListener('DOMContentLoaded', function() { 
    // Add event listener for remove from cart buttons using event delegation 
    document.getElementById('cartItems').addEventListener('click', function(e) { 
        if (e.target.classList.contains('remove-from-cart')) { 
            const itemId = parseInt(e.target.getAttribute('data-id')); 
            removeFromCart(itemId); 
        } 
    }); 
}); 

    // Function to add an item to the cart 
    function removeFromCart(itemId) { 

    const itemIndex = cart.findIndex(item => item.id === itemId); 
    if (itemIndex !== -1) { 
        cart.splice(itemIndex, 1);

        updateCartDisplay(); 
    }
  
}
   function checkout() { 
    cart = []; 
    updateCartDisplay(); 
      console.log("Checkout button clicked.");
 const myModalElement = document.getElementById('exampleModal');
 const myModal = new bootstrap.Modal(myModalElement);
 myModal.show();

}

   