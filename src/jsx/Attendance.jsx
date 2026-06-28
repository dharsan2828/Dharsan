import { useEffect, useState } from "react";
import axios from "axios";
import "../css/Attendance.css"

function Attendance() {
  const [students, setStudents] = useState([]);

  async function fetchStudents() {
    const res = await axios.get(
      "http://localhost:8000/api/students"
    );

    setStudents(res.data);
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="container">
      <h2>Attendance List</h2>
       className="attendance-page"
  <div className="table-container"></div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Department</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.rollNo}</td>
              <td>{student.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;