import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navBar">
      <h3>Peer Review System</h3>

      <div>
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}
