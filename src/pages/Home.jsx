import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container">
      <h2>Welcome to Peer Review System</h2>
      <p>Students collaborate, teachers monitor progress.</p>

      <Link to="/register">
        <button>Get Started</button>
      </Link>
    </div>
  );
}
