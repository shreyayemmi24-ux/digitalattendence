<script src="script.js"></script>

const API = "http://localhost:3000";

// Display students
async function loadStudents() {
    try {
        const response = await fetch(`${API}/students`);
        const students = await response.json();

        console.log("Student Details:", students);

    } catch (error) {
        console.error("Student API Error:", error);
    }
}

loadStudents();



// Display students
async function loadStudents() {
    try {
        const response = await fetch(`${API}/students`);

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        console.log("Student Details:", students);

    } catch (error) {
        console.error("Student API Error:", error);
    }
}

loadStudents();studentList.innerHTML = "";

        students.forEach(student => {
            const row = document.createElement("tr");

            [student.student_id, student.stud_name, student.roll_number]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value ?? "";
                    row.appendChild(cell);
                });

            studentList.appendChild(row);
        });

     (error) 
        console.error("Error:", error);
    


loadStudents();


async function loadStudents() {
    const studentList = document.getElementById("studentList");

    try {
        const response = await fetch(`${API}/students`);

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const students = await response.json();

        studentList.innerHTML = "";

        if (students.length === 0) {
            studentList.innerHTML =
                "<tr><td colspan='3'>No student records found</td></tr>";
            return;
        }

        students.forEach(student => {
            studentList.innerHTML += `
                <tr>
                    <td>${student.student_id}</td>
                    <td>${student.stud_name}</td>
                    <td>${student.roll_number}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Error:", error);
        studentList.innerHTML =
            "<tr><td colspan='3'>Unable to load student records</td></tr>";
    }
}

loadStudents();