const addBtn = document.getElementById("addBtn");
const studentTable = document.getElementById("studentTable").querySelector("tbody");
const searchInput = document.getElementById("searchInput");

let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents(list = students) {
  studentTable.innerHTML = "";
  list.forEach((student, index) => {
    const row = 
      <tr>
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.field}</td>
        <td>${student.average}</td>
        <td><button class="delete" onclick="deleteStudent(${index})">Supprimer</button></td>
      </tr>;
    studentTable.innerHTML += row;
  });
}

addBtn.addEventListener("click", () => {
  const name = document.getElementById("studentName").value.trim();
  const age = document.getElementById("studentAge").value.trim();
  const field = document.getElementById("studentField").value.trim();
  const average = document.getElementById("studentAverage").value.trim();

  if (!name  !age  !field || !average) return alert("Veuillez remplir tous les champs !");
  const student = { name, age, field, average };
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
  document.querySelectorAll(".form-container input").forEach(i => i.value = "");
});

function deleteStudent(index) {
  if (!confirm("Supprimer cet étudiant ?")) return;
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(value) ||
    s.field.toLowerCase().includes(value)
  );
  displayStudents(filtered);
});

displayStudents();
