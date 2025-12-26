 function login() {
        var username = document.getElementById('username').value;
        var password = document.getElementById('password').value;

       
        if(username === "admin" && password === "adm123") {
            alert("Login successful!");
            window.location.href = "admin.html"; 
        } else {
            alert("Invalid credentials. Please try again.");
            window.location.href = "adminlogin.html";
        }
    }
    function harsha(color) {
        document.getElementById('prabu').style.backgroundColor = color;
    }