function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    const Studentname = "Gunaharsha";   
    const Studentpass = "1234";       
    
    if (user === Studentname && pass === Studentpass) {
        localStorage.setItem("isLoggedIn", "true");
        alert("Login successful!");
       
    } else {
        alert("Invalid username or password!");
        
    }
}