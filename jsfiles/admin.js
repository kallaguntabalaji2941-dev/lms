let students = [];
let faculty = [];

function addStudent() {
    let name = document.getElementById("studentName").value;
    let id = document.getElementById("studentID").value;
    if (name && id) {
        students.push(name + " (" + id + ")");
        document.getElementById("studentName").value = "";
        document.getElementById("studentID").value = "";
        showStudents();
    }
}

function showStudents() {
    let list = document.getElementById("studentList");
    list.innerHTML = "";
    for (let s of students) {
        let li = document.createElement("li");
        li.textContent = s;
        list.appendChild(li);
    }
}

function addFaculty() {
    let name = document.getElementById("facultyName").value;
    let id = document.getElementById("facultyID").value;
    if (name && id) {
        faculty.push(name + " (" + id + ")");
        document.getElementById("facultyName").value = "";
        document.getElementById("facultyID").value = "";
        showFaculty();
    }
}

function showFaculty() {
    let list = document.getElementById("facultyList");
    list.innerHTML = "";
    for (let f of faculty) {
        let li = document.createElement("li");
        li.textContent = f;
        list.appendChild(li);
    }
}