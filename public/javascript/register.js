
let emailPattern=/[a-zA-z0-9]+[@][a-z]+\.[a-z]+/
let upperCasePattern=/[A-Z]/
let lowerCasePattern=/[a-z]/
let numberPattern=/[0-9]/
let specialCharacters= /[^a-zA-Z0-9]/
let passwordPattern = /[a-zA-Z0-9^a-zA-Z0-9]/



let userName=document.getElementById("username")
let email=document.getElementById("email")
let password=document.getElementById("password")
let cpassword=document.getElementById("cpassword")
let button=document.querySelector(".btn-create")
let message=document.getElementById("msg")

button.addEventListener("click",function(e){
    e.preventDefault()
    if(userName.value=="" || email.value=="" || password.value=="" || cpassword.value==""){
        message.innerText="please fill all fields"
         
    }else if (userName.value.length > 8){
        message.innerText= "your username should be more than 4 characters"
    }
    else if(userName.value.length <4){
        message.innerText="Your username should be les than 8 characters"
    }else if (password.value.length >12){
        message.innerText= "your password should be more than 4 characters"
    }
    else if (password.value.length <4){
        message.innerHTML=" your password should be less than 12 characters"
    }
    else if(emailPattern.test(email.value)&& upperCasePattern.test(password.value)&&lowerCasePattern.test(password.value)&&numberPattern.test(password.value)&&specialCharacters.test(password.value)&& passwordPattern.test(password.value)&& password.value==cpassword.value){
        // message.innerText="Your registeration was succefull"
        window.location.href = "/admin/dashboard"

    }
    else{
        message.innerText="Registeration failed invalid inputs"


    }

   
 



})


