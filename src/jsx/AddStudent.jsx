import { useState } from "react";
import axios from "axios";

function AddStudent() {
  const [form, setForm] = useState({ name: "", rollNo: "", department: "" });

  const handleSubmit = () => {
    axios.post("http://localhost:8000/api/students", form)
      .then(() => alert("Student Added!"))
      .catch((err) => console.log(err));
  };

  return (
    <div>
       className="student-form-container"
         <form className="student-form"></form>
      <h2>Add Student</h2>
      <input placeholder="Student Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Roll Number"
        onChange={(e) => setForm({ ...form, rollNo: e.target.value })} />
      <input placeholder="Department"
        onChange={(e) => setForm({ ...form, department: e.target.value })} />
      <button onClick={handleSubmit}>Add Student</button>
    </div>
  );
}

export default AddStudent;