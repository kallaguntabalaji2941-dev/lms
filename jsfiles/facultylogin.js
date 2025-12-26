 function login() {
        var username = document.getElementById('username').value;
        var password = document.getElementById('password').value;

       
        if(username === "faculty" && password === "fac123") {
            alert("Login successful!");
            window.location.href = "facultypage.html"; 
        } else {
            alert("Invalid credentials. Please try again.");
            window.location.href = "facultylogin.html";
        }
    }
    function harsha(color) {
        document.getElementById('prabu').style.backgroundColor = color;
    }