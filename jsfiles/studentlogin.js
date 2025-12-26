 function login() {
        var username = document.getElementById('username').value;
        var password = document.getElementById('password').value;

       
        if(username === "student" && password === "stu123") {
            alert("Login successful!");
            window.location.href = "studentpage.html"; 
        } else {
            alert("Invalid credentials. Please try again.");
            window.location.href = "studentlogin.html";
        }
    }
    function harsha(color) {
        document.getElementById('prabu').style.backgroundColor = color;
    }