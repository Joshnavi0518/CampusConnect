import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClub, createEvent, getClubs, getEventsByClub } from "../services/api";
import AppHeader from "../components/AppHeader";

function AdminDashboard() {
  const navigate = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [allEvents, setAllEvents] = useState([]);
  const [message, setMessage] = useState("");

  const [clubForm, setClubForm] = useState({
    name: "",
    category: "Tech",
    description: "",
  });

  const [eventForm, setEventForm] = useState({
    title: "",
    date: "",
    description: "",
    clubId: "",
  });

  const loadData = async () => {
    const clubList = await getClubs();
    setClubs(clubList);

    // Build a flat event list by loading each club's events.
    const eventGroups = await Promise.all(
      clubList.map(async (club) => {
        const clubEvents = await getEventsByClub(club._id);
        return clubEvents.map((event) => ({ ...event, clubName: club.name }));
      })
    );

    setAllEvents(eventGroups.flat());
  };

  useEffect(() => {
    loadData().catch(() => setMessage("Could not load dashboard data."));
  }, []);

  const handleClubSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await createClub(clubForm);
      setClubForm({ name: "", category: "Tech", description: "" });
      await loadData();
      setMessage("Club added successfully.");
    } catch (apiError) {
      setMessage(apiError.message);
    }
  };

  const handleEventSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await createEvent(eventForm);
      setEventForm({ title: "", date: "", description: "", clubId: "" });
      await loadData();
      setMessage("Event added successfully.");
    } catch (apiError) {
      setMessage(apiError.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("campusUser");
    navigate("/");
  };

  return (
    <div className="container">
      <AppHeader
        title="Admin Dashboard"
        subtitle="Manage clubs and events"
        onLogout={logout}
      />

      {message && <p className="status-msg">{message}</p>}

      <div className="grid-2">
        <form className="card" onSubmit={handleClubSubmit}>
          <h2>Add Club</h2>

          <label htmlFor="club-name">Club Name</label>
          <input
            id="club-name"
            value={clubForm.name}
            onChange={(e) => setClubForm({ ...clubForm, name: e.target.value })}
            required
          />

          <label htmlFor="club-category">Category</label>
          <select
            id="club-category"
            value={clubForm.category}
            onChange={(e) => setClubForm({ ...clubForm, category: e.target.value })}
          >
            <option value="Tech">Tech</option>
            <option value="Non-Tech">Non-Tech</option>
          </select>

          <label htmlFor="club-description">Description</label>
          <textarea
            id="club-description"
            value={clubForm.description}
            onChange={(e) =>
              setClubForm({ ...clubForm, description: e.target.value })
            }
            required
          />

          <button type="submit">Add Club</button>
        </form>

        <form className="card" onSubmit={handleEventSubmit}>
          <h2>Add Event</h2>

          <label htmlFor="event-title">Event Title</label>
          <input
            id="event-title"
            value={eventForm.title}
            onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
            required
          />

          <label htmlFor="event-date">Date</label>
          <input
            id="event-date"
            type="date"
            value={eventForm.date}
            onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
            required
          />

          <label htmlFor="event-description">Description</label>
          <textarea
            id="event-description"
            value={eventForm.description}
            onChange={(e) =>
              setEventForm({ ...eventForm, description: e.target.value })
            }
            required
          />

          <label htmlFor="event-club">Associated Club</label>
          <select
            id="event-club"
            value={eventForm.clubId}
            onChange={(e) => setEventForm({ ...eventForm, clubId: e.target.value })}
            required
          >
            <option value="">Select Club</option>
            {clubs.map((club) => (
              <option key={club._id} value={club._id}>
                {club.name}
              </option>
            ))}
          </select>

          <button type="submit">Add Event</button>
        </form>
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>All Clubs</h2>
          {clubs.length === 0 && <p>No clubs yet.</p>}
          {clubs.map((club) => (
            <div key={club._id} className="item">
              <h3>{club.name}</h3>
              <p>
                <strong>Category:</strong> {club.category}
              </p>
              <p>{club.description}</p>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>All Events</h2>
          {allEvents.length === 0 && <p>No events yet.</p>}
          {allEvents.map((event) => (
            <div key={event._id} className="item">
              <h3>{event.title}</h3>
              <p>
                <strong>Club:</strong> {event.clubName}
              </p>
              <p>
                <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
              </p>
              <p>{event.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
