var nameErr = document.getElementById('error-name');
var phoneErr = document.getElementById('error-phone');
var emailErr = document.getElementById('error-email');
var msgErr = document.getElementById('error-msg');
var submitErr = document.getElementById('error-submit');

function validateName(){
    var name = document.getElementById('contact-name').value;

    if(name.length == 0){
        nameErr.innerHTML = "name cannot be empty";
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
        nameErr.innerHTML = "write a full name"; 
        return false;
    }
         nameErr.innerHTML = '<i class="fas fa-check-circle"></i>';
         return true;  
        
}
function validatePhone(){
    var phone = document.getElementById('contact-phone').value;

    if(phone.length == 0){
        phoneErr.innerHTML = "phone number cannot be empty";
        return false;
    }
    if(phone.length != 10){
        phoneErr.innerHTML = "phone number cannot be empty";
        return false;
    }
    if(!phone.match(/^[0-9]{10}$/)){
        phoneErr.innerHTML = "only numbers are allowed";
        return false;
    }
    phoneErr.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;

}
function validateEmail(){
    var email = document.getElementById('contact-email').value;

    if(email.length == 0){
        emailErr.innerHTML = "email cannot be empty";
        return false;
    }
    if(!email.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)){
        emailErr.innerHTML = "invalid email";
        return false;
    }
    emailErr.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}
function validateMsg(){
    var msg = document.getElementById('contact-msg').value;
    var required = 30;
    var left = required - msg.length;


    if(left > 0){
        msgErr.innerHTML = left + "  characters left";
        return false;
    }
    if(required.length == 0){
        msgErr.Disabled();
    }
    msgErr.innerHTML = '<i class="fas fa-check-circle"></i>';
}
function validateForm(){
    if(!validateEmail() || !validateName() || !validatePhone() || !validateMsg()){
        submitErr.style.display = "block";
        submitErr.innerHTML = "please fill the form correctly";
        setTimeout(() => {
            submitErr.style.display = "none";
        },3000);
        return false;
    }
}