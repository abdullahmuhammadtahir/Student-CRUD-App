
// Get HTML elements
const studentForm = document.getElementById("student-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const studentIdInput = document.getElementById("student-id");

const studentList = document.getElementById("student-list");
const emptyMessage = document.getElementById("empty-message");

const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");

// Get saved students from LocalStorage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Display students when page loads
displayStudents();


// CREATE AND UPDATE
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const course = courseInput.value.trim();

    const studentId = studentIdInput.value;

    if (studentId === "") {

        // CREATE new student
        const newStudent = {
            id: Date.now(),
            name: name,
            email: email,
            course: course
        };

        students.push(newStudent);

    } else {

        // UPDATE existing student
        students = students.map(function(student) {

            if (student.id === Number(studentId)) {

                return {
                    id: student.id,
                    name: name,
                    email: email,
                    course: course
                };

            }

            return student;

        });

    }

    saveStudents();
    displayStudents();
    resetForm();

});


// READ - Display students
function displayStudents() {

    studentList.innerHTML = "";

    if (students.length === 0) {
        emptyMessage.hidden = false;
    } else {
        emptyMessage.hidden = true;
    }

    students.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${student.id})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);

    });

}


// UPDATE - Edit student
function editStudent(id) {

    const student = students.find(function(student) {
        return student.id === id;
    });

    if (student) {

        studentIdInput.value = student.id;
        nameInput.value = student.name;
        emailInput.value = student.email;
        courseInput.value = student.course;

        formTitle.textContent = "Edit Student";
        submitBtn.textContent = "Update Student";
        cancelBtn.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


// DELETE - Remove student
function deleteStudent(id) {

    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {

        students = students.filter(function(student) {
            return student.id !== id;
        });

        saveStudents();
        displayStudents();
        resetForm();

    }

}


// Save data in LocalStorage
function saveStudents() {

    localStorage.setItem("students", JSON.stringify(students));

}


// Reset form
function resetForm() {

    studentForm.reset();

    studentIdInput.value = "";

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";

    cancelBtn.hidden = true;

}


// Cancel editing
cancelBtn.addEventListener("click", function() {

    resetForm();

});
