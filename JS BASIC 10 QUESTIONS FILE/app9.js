// Q9. Save Multiple Cities
// Ek array banao:
// var cities = ["Karachi", "Lahore", "Islamabad"]
// •  Array LocalStorage mein save karo.
// •  JSON.stringify() use karo.
// •  Data retrieve karke JSON.parse() se original array hasil karo.
// •  Saari cities webpage par show karo.

// var heading =  document.getElementById('heading')
// function setCities() {
//     var cities = ["Karachi", "Lahore", "Islamabad"]
//     localStorage.setItem('cities', JSON.stringify(cities));
//     getCities()
// }
// function getCities(){
//     var getAllCities =JSON.parse(localStorage.getItem('cities'));
//     if(getAllCities !== null){
//         for(var i =0; i<getAllCities.length; i++){
//             heading.innerHTML += getAllCities[i]
//         }
//     }
// }
// getCities()