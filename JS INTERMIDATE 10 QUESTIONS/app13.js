// var food = document.getElementById('food');
// var transport = document.getElementById('transport');
// var shopping = document.getElementById('shopping');
// var bills = document.getElementById('bills');
// var expenseItem = document.getElementById('expenseItem');
// var expenseAmount = document.getElementById('expenseAmount');
// var category = "";

// function sumbitExpenceList() {
//     var getExpense = JSON.parse(localStorage.getItem('expenceList'));
//     if(getExpense == null){
//     getExpense = [];
//             }

//     if(food.checked){
//         category = food.value
//     }
//     else if(transport.checked ==  true){
//         category = transport.value
        
//     }
//     else if(shopping.checked){
//         category = shopping.value
//     }
//     else if(bills.checked){
//         category = bills.value
//     }
//     else {
//         console.log("Please select category");
//         return;
//     }
    
//     if(expenseItem.value == ""){
//         console.log("Please enter item");
//         return;
//     }
    
//     if(expenseAmount.value == "" || expenseAmount.value <= 0){
//         console.log("Please enter valid amount");
//         return;

//     }
//     getExpense.push({
//         category: category,
//         item: expenseItem.value,
//         amount: Number(expenseAmount.value)  
//     });

//     localStorage.setItem('expenceList' , JSON.stringify(getExpense) )
//     renderExpense()
//     // console.log(expensArray);
//  expenseItem.value = "";
// expenseAmount.value = "";
    
// };

// var expenseContainer = document.getElementById('expenseContainer')
// var totalCard = document.getElementById('total')
// function renderExpense() {
//     var getExpense = JSON.parse(localStorage.getItem('expenceList'))
//     var total = 0;
//     expenseContainer.innerHTML = ''
//     if(getExpense !== null){
//         for(var i =0; i<getExpense.length; i++){
//             total += getExpense[i].amount
//           expenseContainer.innerHTML += `
//           <div class="card">
//             <h4> category :${getExpense[i].category}</h4>
//             <h4> item : ${getExpense[i].item}</h4>
//             <h4> amount : ${getExpense[i].amount}</h4> 
//             </div>
//             `
//         }
//     }
//     totalCard.innerHTML = `<h3>Total Expenses: Rs. ${total}</h3>`;
    
// }

// renderExpense()