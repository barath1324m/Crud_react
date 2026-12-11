import React, { useState } from "react";
import axios from "axios";

function StudentForm() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    college: "",
    city: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:8088/api/students",
        student
      );

      alert("Student Registered Successfully!");

      setStudent({
        name: "",
        email: "",
        phone: "",
        course: "",
        college: "",
        city: ""
      });

    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="container">
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>

        <input name="name" placeholder="Student Name"
          value={student.name} onChange={handleChange} required />

        <input name="email" type="email" placeholder="Email"
          value={student.email} onChange={handleChange} required />

        <input name="phone" placeholder="Phone Number"
          value={student.phone} onChange={handleChange} required />

        <select name="course" value={student.course}
          onChange={handleChange} required>
          <option value="">Select Course</option>
          <option>Java Full Stack</option>
          <option>Python Full Stack</option>
          <option>Data Analytics</option>
          <option>Software Testing</option>
        </select>

        <input name="college" placeholder="College Name"
          value={student.college} onChange={handleChange} required />

        <input name="city" placeholder="City"
          value={student.city} onChange={handleChange} required />

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default StudentForm;