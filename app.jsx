
import React, { useState } from "react";
import "./App.css";

function StudentForm({ addStudent, updateStudent, editingStudent, cancelEdit }) {
  const [form, setForm] = useState({
    name: "",
    roll: "",
    email: "",
    phone: "",
    course: "B.Tech",
    branch: "CSE"
  });

  React.useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    } else {
      setForm({
        name: "",
        roll: "",
        email: "",
        phone: "",
        course: "B.Tech",
        branch: "CSE"
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.roll.trim() ||
        !form.email.trim() || !form.phone.trim()) {
      alert("Please fill all required fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Enter a valid email address");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Phone number must be 10 digits");
      return;
    }

    if (editingStudent) {
      updateStudent(form);
    } else {
      addStudent(form);
    }

    setForm({
      name: "",
      roll: "",
      email: "",
      phone: "",
      course: "B.Tech",
      branch: "CSE"
    });
  };

  return (
    <div className="form-card">
      <h2>{editingStudent ? "Edit Student" : "Register New Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Student Name"
          value={form.name} onChange={handleChange} />

        <input name="roll" placeholder="Roll Number"
          value={form.roll} onChange={handleChange} />

        <input name="email" type="email" placeholder="Email Address"
          value={form.email} onChange={handleChange} />

        <input name="phone" placeholder="10 Digit Phone Number"
          value={form.phone} onChange={handleChange} />

        <select name="course" value={form.course} onChange={handleChange}>
          <option>B.Tech</option>
          <option>BCA</option>
          <option>MCA</option>
          <option>BBA</option>
        </select>

        <select name="branch" value={form.branch} onChange={handleChange}>
          <option>CSE</option>
          <option>IT</option>
          <option>AI & ML</option>
          <option>ECE</option>
          <option>Mechanical</option>
        </select>

        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

        {editingStudent && (
          <button type="button" className="cancel-btn" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

function StudentList({ students, search, setSearch, editStudent, deleteStudent }) {
  const filtered = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.roll.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="table-card">
      <h2>Student Records</h2>

      <input
        className="search"
        placeholder="Search by name, roll number or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No.</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Branch</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.roll}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.course}</td>
                <td>{student.branch}</td>
                <td>
                  <button className="edit-btn"
                    onClick={() => editStudent(student)}>Edit</button>

                  <button className="delete-btn"
                    onClick={() => deleteStudent(student.id)}>Delete</button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="7">No students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  const addStudent = (student) => {
    if (students.some(s => s.roll.toLowerCase() === student.roll.toLowerCase())) {
      alert("Roll number already exists!");
      return;
    }

    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const updateStudent = (updated) => {
    if (students.some(s =>
      s.id !== editingStudent.id &&
      s.roll.toLowerCase() === updated.roll.toLowerCase()
    )) {
      alert("Roll number already exists!");
      return;
    }

    setStudents(students.map(s =>
      s.id === editingStudent.id ? { ...updated, id: s.id } : s
    ));
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Student Management System</h1>
        <p>Register and manage student records easily</p>
      </header>

      <div className="stats">
        <h3>Total Students: {students.length}</h3>
      </div>

      <main>
        <StudentForm
          addStudent={addStudent}
          updateStudent={updateStudent}
          editingStudent={editingStudent}
          cancelEdit={() => setEditingStudent(null)}
        />

        <StudentList
          students={students}
          search={search}
          setSearch={setSearch}
          editStudent={setEditingStudent}
          deleteStudent={deleteStudent}
        />
      </main>

      <footer>Student Management System | React.js Project</footer>
    </div>
  );
}

export default App;
