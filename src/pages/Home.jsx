import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h2>Welcome to Home Page</h2>
      <Link to="/login" className="home-link">
        Go to Login
      </Link>
    </div>
  );
}

export default Home;
