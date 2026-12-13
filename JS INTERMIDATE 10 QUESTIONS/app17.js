// // Q17. Restaurant Food Ordering System
// // Ek restaurant ordering application banao.
// // Menu:
// // • Burger – Rs. 500
// // • Pizza – Rs. 1200
// // • Fries – Rs. 250
// // • Cold Drink – Rs. 100
// // Requirements:
// // • User multiple items select kar sake.
// // • Quantity increase/decrease kar sake.
// // • Total bill calculate ho.
// // • Order LocalStorage mein save ho.
// // • Refresh ke baad previous order show ho.


// var foods = [
//     { name: "Burger", price: 500 },
//     { name: "Pizza", price: 1200 },
//     { name: "Fries", price: 250 },
//     { name: "Cold Drink", price: 100 }
// ];

// var foodContainer = document.getElementById('foodContainer');


// function restaurantFoods(){
//     foodContainer.innerHTML = "";


//     for(var i =0; i<foods.length; i++){
//         var uiCard = `
//       <div class="myowenCard">
//         <h1>${foods[i].name}</h1>
//         <h1>${foods[i].price}</h1>
//         <button onclick="buyNow(${i})">Buy Now</button>
//     </div>
        
//         `
//         foodContainer.innerHTML += uiCard
//     }
    
// }

// restaurantFoods()

// function buyNow(index) {
//     var cart = JSON.parse(localStorage.getItem("cart"));
// if (cart == null) {
//     cart = [];
// }

// var found = false;

// for (var i = 0; i < cart.length; i++) {
//     if (cart[i].name == foods[index].name) {
//         cart[i].quantity++;
//         found = true;
//         break;
//     }
// }

// if (found == false) {
//     cart.push({
//         name: foods[index].name,
//         price: foods[index].price,
//         quantity: 1
//     });
// }

// localStorage.setItem('cart', JSON.stringify(cart));
// renderCart();
    
// }

// var orderContainer =  document.getElementById('orderContainer');
// var totalElement = document.getElementById('total');
// function renderCart() {
//     var getCart = JSON.parse(localStorage.getItem('cart'))
//     orderContainer.innerHTML=""
//     var total = 0;
//     if(getCart !== null){
//      for (var i =0; i < getCart.length; i++){
//         total += getCart[i].price * getCart[i].quantity;
//         var uiCard= `
//         <div class="myowenCard">
//         <h1>${getCart[i].name}</h1>
//         <h1>${getCart[i].price}</h1>
//         <p>Quantity: ${getCart[i].quantity}</p>
//         <button onclick="increaseQuantity(${i})">+</button>
//         <button onclick="decreaseQuantity(${i})">-</button>
//     </div>
//       `
      
//       orderContainer.innerHTML += uiCard
//     }
    
//     totalElement.innerHTML = total;
//     }


// }

// function increaseQuantity(index) {
//     var cart = JSON.parse(localStorage.getItem('cart'));
//     cart[index].quantity++;
//     localStorage.setItem('cart', JSON.stringify(cart));

//     renderCart();
// }


// function decreaseQuantity(index) {
//     var cart = JSON.parse(localStorage.getItem('cart'));
//      if(cart[index].quantity !== 0){
//          cart[index].quantity--;

//      }

//     localStorage.setItem('cart', JSON.stringify(cart));
//     renderCart();
// }
// renderCart()