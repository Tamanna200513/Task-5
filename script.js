//Select elements
const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const courseInput = document.getElementById("course");
const marksInput = document.getElementById("marks");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");

// Load data from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Display data
function displayStudents() {
tableBody.innerHTML = "";
students.forEach((student, index) => {
    const row = `
    <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.course}</td>
        <td>${student.marks}</td>
        <td>
        <button class="action-btn" onclick="editStudent(${index})">Edit</button>
        <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
    </tr>`;
    tableBody.innerHTML += row;
});
}

// Add student
addBtn.addEventListener("click", () => {
const name = nameInput.value.trim();
const roll = rollInput.value.trim();
const course = courseInput.value.trim();
const marks = marksInput.value.trim();

if (!name || !roll || !course || !marks) {
    alert("Please fill out all fields!");
    return;
}

const student = { name, roll, course, marks };
students.push(student);
localStorage.setItem("students", JSON.stringify(students));
displayStudents();

  // Reset fields
nameInput.value = rollInput.value = courseInput.value = marksInput.value = "";
});

// Edit student
function editStudent(index) {
const s = students[index];
nameInput.value = s.name;
rollInput.value = s.roll;
courseInput.value = s.course;
marksInput.value = s.marks;
students.splice(index, 1);
localStorage.setItem("students", JSON.stringify(students));
displayStudents();
}

// Delete student
function deleteStudent(index) {
if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}
}

// Initial load
displayStudents();