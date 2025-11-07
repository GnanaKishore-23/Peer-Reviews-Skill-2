import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (role === "student") {
      nav("/student/dashboard", { state: { email, role } });
    } else {
      nav("/teacher/dashboard", { state: { email, role } });
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <form className="formBox" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        <button>Register</button>
      </form>
    </div>
  );
}
