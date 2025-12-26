

function logout() {
    localStorage.clear();
    window.location.href = "studentlogin.html";
}


document.getElementById("submissionForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const content = document.getElementById("assignmentContent").value;

    if (content.trim() === "") {
        alert("Assignment content cannot be empty");
        return;
    }

    const submission = {
        subject: "Math",
        content: content,
        date: new Date().toLocaleString(),
        grade: "Not Graded"
    };

    localStorage.setItem("DTI_Assignment", JSON.stringify(submission));

    document.getElementById("statusMsg").innerText =
        "Assignment submitted successfully!";
    document.getElementById("statusMsg").style.color = "green";

    loadPrevious();
});

// Load previous submission
function loadPrevious() {
    const data = JSON.parse(localStorage.getItem("DTI_Assignment"));

    if (data) {
        document.getElementById("previousSubmissions").innerHTML = `
            <h4>Previous Submission</h4>
            <p><strong>Date:</strong> ${data.date}</p>
            <p><strong>Status:</strong> ${data.grade}</p>
        `;
    }
}

loadPrevious();