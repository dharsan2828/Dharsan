import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/students")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="dashboard container">

  <h1 className="dashboard-title">
    Dashboard
  </h1>

  <div className="cards">

    <div className="card">
      <h3>Total Students</h3>
      <p>100</p>
    </div>

    <div className="card">
      <h3>Present Today</h3>
      <p>90</p>
    </div>

    <div className="card">
      <h3>Absent Today</h3>
      <p>10</p>
    </div>

  </div>
</div>
  );
}

export default Dashboard;