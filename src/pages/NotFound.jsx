
import { Link } from "react-router-dom";
import { FiArrowLeft, FiCompass } from "react-icons/fi";
import "../styles/NotFound.css";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">
          <FiCompass />
        </div>

        <span className="not-found-code">404</span>

        <h1>Oops! You've Lost Your Way</h1>

        <p>
          The page you're looking for doesn't exist or may
          have been moved. Let's get you back on track.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home-btn">
            <FiArrowLeft /> Back to Home
          </Link>

          <Link to="/destinations" className="not-found-explore-btn">
            Explore Destinations
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
