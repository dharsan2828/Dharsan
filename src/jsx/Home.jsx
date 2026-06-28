import "../css/Home.css"
import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <h1>Student Attendance Management System</h1>
      <p>Manage student attendance easily using MERN Stack.</p>
      <button className="hero-btn" onClick={() => navigate('/add')}>
        Get Started
      </button>
    </div>
  );
}

export default Home;