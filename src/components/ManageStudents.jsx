import React, { useState } from "react";

const ManageStudents = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", course: "React Basics" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", course: "Advanced JavaScript" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", course: "Node.js Fundamentals" },
  ]);

  const [newStudent, setNewStudent] = useState({ name: "", email: "", course: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email || !newStudent.course) {
      alert("Please fill all fields");
      return;
    }
    const newId = students.length ? students[students.length - 1].id + 1 : 1;
    setStudents([...students, { id: newId, ...newStudent }]);
    setNewStudent({ name: "", email: "", course: "" });
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div>
      <h1>Manage Students</h1>

      <h3>Add New Student</h3>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={newStudent.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button onClick={handleAddStudent}>Add</button>
      </div>

      <h3>Student List</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageStudents;
