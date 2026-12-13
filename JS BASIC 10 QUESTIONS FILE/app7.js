
// Q7. Show/Hide Password Preference
// Ek password input aur Show/Hide button banao.
// •  User ki Show/Hide preference LocalStorage mein save karo.
// •  Refresh ke baad bhi same preference restore honi chahiye.
// var password = document.getElementById('passowrd')
// var btnShowPassword = document.getElementById('btn')
// function setPassowrd() {
//     if(password.type == 'password'){
//         password.type = 'text'
//         btnShowPassword.innerHTML= "Hide password"
//     }
//     else{
//         password.type = 'password';
//         btnShowPassword.innerHTML = 'Show Password'
//     }
//     localStorage.setItem('password', password.value)
// }
// function getPassword(){
//      var getPassword =localStorage.getItem('password')    
//      if(getPassword !==  null){
//         password.value = getPassword
//      }
// }
// getPassword()