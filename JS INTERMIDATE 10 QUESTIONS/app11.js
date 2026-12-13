// Q11. Shopping Cart System
// Ek simple shopping cart application banao.
// Products:
// • Laptop – Rs. 150,000
// • Mobile – Rs. 80,000
// • Headphones – Rs. 5,000
// Requirements:
// • Add to Cart functionality.
// • Cart items LocalStorage mein save hon.
// • Refresh karne par cart empty nahi hona chahiye.
// • Total price calculate honi chahiye.
// • Remove from Cart functionality bhi honi chahiye.


// var products = [
//     {
//         name: "laptop",
//         price: 1500000,
//         color: "black",
//         img:''
//     },
//     {
//         name: "mobile",
//         price: 25000,
//         color: "red",
//         imge:''
//     },
//     {
//         name: "HeadPhones",
//         price: 1500,
//         color: "white",
//         imge: ''
//     }
// ]
// var cardParent =  document.getElementById('cardContainer');
// function renderOnUi() {
//     for(var i =0; i <products.length; i++){
//         var uiCard =`
//          <div class="mycard">
//         <h1>Product: ${products[i].name}</h1>
//         <h1>Product: ${products[i].price}</h1>
//         <h1>product: ${products[i].color}</h1>
//         <button onclick='addToCard(${i})'>Add to Card</button>
//         </div>`
//         cardParent.innerHTML += uiCard
//     }
    
// }
// renderOnUi()


// var showAddToCard = document.getElementById('showAddToCard')
// function addToCard(indexNumber) {
//     var getObj = JSON.parse(localStorage.getItem('carts'))
//     if(getObj == null){
//        getObj = []
//     }
//         getObj.push(products[indexNumber])
//         localStorage.setItem('carts', JSON.stringify(getObj))
//         // var uiCard =`
//         // <div class="mycard">
//         // <h1>Product: ${products[indexNumber].name}</h1>
//         // <h1>Product: ${products[indexNumber].price}</h1>
//         // <h1>product: ${products[indexNumber].color}</h1>
//         // <button onclick='removeCart(${indexNumber})'>remove Card</button></div>`
//         // showAddToCard.innerHTML += uiCard
//     renderCart()
// }

// function removeCart(indexNumber){
//     var getCart = JSON.parse(localStorage.getItem('carts'))
//     getCart.splice(indexNumber, 1);
//     localStorage.setItem('carts', JSON.stringify(getCart));
//     renderCart()
// };



// function renderCart() {
//     var getCart = JSON.parse(localStorage.getItem('carts'));
//     showAddToCard.innerHTML= '';
//     if(getCart == null){
//         getCart =[]
//     }
//     var total = 0;
//     for(var i =0; i<getCart.length; i++){
//         total += getCart[i].price
//         var uiCard =`
//         <div class="mycard">
//         <h1>Product: ${getCart[i].name}</h1>
//         <h1>Product: ${getCart[i].price}</h1>
//         <h1>product: ${getCart[i].color}</h1>
//         <button onclick='removeCart(${i})'>remove Card</button></div>`
//         showAddToCard.innerHTML += uiCard;

//     }
//     document.getElementById('cards').innerHTML =`<h3>Total: Rs. ${total}</h3>`
// }










// renderCart()