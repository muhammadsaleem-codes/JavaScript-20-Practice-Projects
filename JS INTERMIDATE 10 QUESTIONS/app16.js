// // Q16. Product Wishlist
// // Ek e-commerce wishlist banao.
// // Products:
// // • iPhone
// // • Samsung
// // • MacBook
// // • AirPods
// // Requirements:
// // • User products wishlist mein add kar sake.
// // • Wishlist LocalStorage mein save ho.
// // • Duplicate product add nahi hona chahiye.
// // • User wishlist se product remove kar sake


// var products = [
//     { name: "iPhone" },
//     { name: "Samsung" },
//     { name: "MacBook" },
//     { name: "AirPods" }
// ];

// var productContainer = document.getElementById('productContainer');


// function renderProducts() {
//     productContainer.innerHTML = "";

//     for(var i = 0; i < products.length; i++) {
//         var uiCard = `
//             <div>
//                 <h3>${products[i].name}</h3>
//                 <button onclick="addToWishlist(${i})">
//                     Add to Wishlist
//                 </button>
//             </div>
//         `;

//         productContainer.innerHTML += uiCard;
//     }
//     localStorage.setItem('products', JSON.stringify(products))
// }

// renderProducts()


// var wishlistContainer = document.getElementById('wishlistContainer')


// function addToWishlist(index){
//     var getWishList = JSON.parse(localStorage.getItem('wishlist'));

//      if(getWishList == null){
//             getWishList = [];
//         }
//  var found = false;

// for (var i = 0; i < getWishList.length; i++) {
//     if (getWishList[i].name == products[index].name) {
//         found = true;
//         break;
//     }
// }

// if (found == false) {
//     getWishList.push(products[index]);
// }
// localStorage.setItem("wishlist", JSON.stringify(getWishList));
// renderWishlist();
// }


// function renderWishlist() {
//     var getWishList = JSON.parse(localStorage.getItem('wishlist'));
//     if (getWishList == null) {
//         getWishList = [];
//     }
//     wishlistContainer.innerHTML = "";
//     for (var i = 0; i < getWishList.length; i++) {
//         var uiCard = `
//             <div>
//                 <h3>${getWishList[i].name}</h3>
//                 <button onclick="removeFromWishlist(${i})">
//                     Remove
//                 </button>
//             </div>
//         `;

//         wishlistContainer.innerHTML += uiCard;
//     }
// }

// function removeFromWishlist(index) {
//     var getWishList = JSON.parse(localStorage.getItem('wishlist'));
//     getWishList.splice(index, 1);
//     localStorage.setItem('wishlist', JSON.stringify(getWishList));
//     renderWishlist();
// }



// renderWishlist();