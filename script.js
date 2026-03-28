// Validation function
function validate(e) {
    e.preventDefault();

    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;
    var age = document.getElementById('age').value;

    var msgBox = document.getElementById('message');
    var message = '';

    if (email === '') {
        message = "Please enter an email.";
        msgBox.style.color = "red";
    } 
    else if (password === '') {
        message = "Please enter a password.";
        msgBox.style.color = "red";
    } 
    else if (age === '') {
        message = "Please enter your age.";
        msgBox.style.color = "red";
    } 
    else {
        message = "Login successful!";
        msgBox.style.color = "green";
    }

    msgBox.innerHTML = message;
}

// Run on form submit
document.getElementById("loginForm").onsubmit = validate;

// Real-time validation
document.getElementById("email").oninput = function () {
    validate({ preventDefault: () => {} });
};

document.getElementById("password").oninput = function () {
    validate({ preventDefault: () => {} });
};

document.getElementById("age").oninput = function () {
    validate({ preventDefault: () => {} });
};