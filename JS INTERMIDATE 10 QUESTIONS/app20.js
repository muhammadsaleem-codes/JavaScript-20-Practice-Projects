// // Q20. E-Commerce Recently Viewed Products
// // Ek product listing application banao.
// // Requirements:
// // • User jis product ko click kare woh Recently Viewed mein add ho.
// // • Recently Viewed products LocalStorage mein save hon.
// // • Same product baar baar add nahi hona chahiye.
// // • Latest viewed product sabse pehle show hona chahiye.
// // • Maximum 5 recently viewed products display hon
// var products = [
//     { name: "iPhone", price: 150000 },
//     { name: "Samsung", price: 100000 },
//     { name: "Laptop", price: 200000 },
//     { name: "Mouse", price: 1500 },
//     { name: "Keyboard", price: 3000 },
//     { name: "Headphones", price: 5000 }
// ];

// var productContainer = document.getElementById('productContainer');
// var recentContainer = document.getElementById('recentContainer');


// function productContainers() {
//     productContainer.innerHTML = "";
//     for (let i = 0; i < products.length; i++){
//         var uiCard =`
//     <div class="card">
//         <h1>${products[i].name}</h1>
//         <h1>Price: Rs ${products[i].price}</h1>
//         <button onclick="addToRecentlyViewed(${i})">
//             View Product
//         </button>
//     </div>
// `;

// productContainer.innerHTML += uiCard;
//     }
// }
// productContainers()


// function addToRecentlyViewed(index) {
    
//     var recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed'));

//     if (recentlyViewed == null) {
//         recentlyViewed = [];
//     }
// var found = false;

// for (var i = 0; i < recentlyViewed.length; i++) {
//     if (recentlyViewed[i].name == products[index].name) {
//         found = true;
//         break;
//     }
// }

// if (found) {
//     recentlyViewed.splice(i, 1);
// }

// recentlyViewed.unshift(products[index]);

// if (recentlyViewed.length > 5) {
//     recentlyViewed.pop();
// }

// localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
// renderRecentlyViewed();
// }
// function renderRecentlyViewed() {

//     var recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed'));

//     recentContainer.innerHTML = "";

//     if (recentlyViewed !== null) {

//         for (var i = 0; i < recentlyViewed.length; i++) {

//             var uiCard = `
//                 <div class="card">
//                     <h1>${recentlyViewed[i].name}</h1>
//                     <h1>Price: Rs ${recentlyViewed[i].price}</h1>
//                 </div>
//             `;

//             recentContainer.innerHTML += uiCard;
//         }
//     }
// }








        




// renderRecentlyViewed()