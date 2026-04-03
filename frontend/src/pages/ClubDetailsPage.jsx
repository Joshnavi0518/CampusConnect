import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getClubs, getEventsByClub } from "../services/api";
import AppHeader from "../components/AppHeader";

function ClubDetailsPage() {
  const { clubId } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadClubAndEvents = async () => {
      try {
        const clubList = await getClubs();
        const selectedClub = clubList.find((item) => item._id === clubId);
        if (!selectedClub) {
          setError("Club not found.");
          return;
        }

        setClub(selectedClub);
        const clubEvents = await getEventsByClub(clubId);
        setEvents(clubEvents);
      } catch (apiError) {
        setError(apiError.message);
      }
    };

    loadClubAndEvents();
  }, [clubId]);

  const logout = () => {
    localStorage.removeItem("campusUser");
    navigate("/");
  };

  if (error) {
    return (
      <div className="container">
        <p className="error-text">{error}</p>
        <Link to="/clubs">Back to Clubs</Link>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="container">
        <p>Loading club details...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <AppHeader
        title="Club Details"
        subtitle="Know more about this club and its events"
        onLogout={logout}
      />
      <Link to="/clubs">Back to Clubs</Link>
      <div className="card">
        <h2>{club.name}</h2>
        <p>
          <strong>Category:</strong> {club.category}
        </p>
        <p>{club.description}</p>
      </div>

      <div className="card">
        <h2>Events for this Club</h2>
        {events.length === 0 && <p>No events available.</p>}
        {events.map((event) => (
          <div key={event._id} className="item">
            <h3>{event.title}</h3>
            <p>
              <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
            </p>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClubDetailsPage;
