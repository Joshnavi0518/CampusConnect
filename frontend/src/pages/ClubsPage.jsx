import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getClubs } from "../services/api";
import AppHeader from "../components/AppHeader";

function ClubsPage() {
  const navigate = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getClubs()
      .then((data) => setClubs(data))
      .catch((apiError) => setError(apiError.message));
  }, []);

  const techClubs = useMemo(
    () => clubs.filter((club) => club.category === "Tech"),
    [clubs]
  );
  const nonTechClubs = useMemo(
    () => clubs.filter((club) => club.category === "Non-Tech"),
    [clubs]
  );

  const logout = () => {
    localStorage.removeItem("campusUser");
    navigate("/");
  };

  return (
    <div className="container">
      <AppHeader
        title="Explore Clubs"
        subtitle="Browse all tech and non-tech communities"
        onLogout={logout}
      />

      {error && <p className="error-text">{error}</p>}

      <div className="grid-2">
        <div className="card">
          <h2>Tech Clubs</h2>
          {techClubs.length === 0 && <p>No tech clubs available.</p>}
          {techClubs.map((club) => (
            <div key={club._id} className="item">
              <h3>{club.name}</h3>
              <p>{club.description}</p>
              <Link to={`/clubs/${club._id}`}>View Details</Link>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Non-Tech Clubs</h2>
          {nonTechClubs.length === 0 && <p>No non-tech clubs available.</p>}
          {nonTechClubs.map((club) => (
            <div key={club._id} className="item">
              <h3>{club.name}</h3>
              <p>{club.description}</p>
              <Link to={`/clubs/${club._id}`}>View Details</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ClubsPage;
