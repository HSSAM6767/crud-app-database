const form = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const studentId = document.getElementById('studentId');

async function loadStudents() {
    try {
        const response = await fetch('/students');
        const students = await response.json();

        studentList.innerHTML = '';

        students.forEach(student => {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.department}</td>
                <td>
                    <button class="edit-btn"
                    onclick="editStudent(${student.id}, '${encodeURIComponent(student.name)}', '${encodeURIComponent(student.email)}', '${encodeURIComponent(student.department)}')">Edit</button>

                    <button class="delete-btn"
                    onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            `;

            studentList.appendChild(row);
        });
    } catch (error) {
        alert('Unable to load students');
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = studentId.value;

    const student = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        department: document.getElementById('department').value
    };

    const url = id ? `/students/${id}` : '/students';
    const method = id ? 'PUT' : 'POST';

    const response = await fetch(url, {
        method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
    });

    if (response.ok) {
        alert(id ? 'Student updated!' : 'Student added!');
        form.reset();
        studentId.value = '';
        document.getElementById('submitBtn').textContent = 'Add Student';
        loadStudents();
    } else {
        alert('Operation failed');
    }
});

function editStudent(id, name, email, department) {
    studentId.value = id;
    document.getElementById('name').value = decodeURIComponent(name);
    document.getElementById('email').value = decodeURIComponent(email);
    document.getElementById('department').value = decodeURIComponent(department);
    document.getElementById('submitBtn').textContent = 'Update Student';
}

async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    const response = await fetch(`/students/${id}`, {
        method: 'DELETE'
    });

    if (response.ok) {
        alert('Student deleted!');
        loadStudents();
    } else {
        alert('Delete failed');
    }
}

loadStudents();
