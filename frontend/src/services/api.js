const API_BASE = "http://localhost:5000/api";

const buildAuthHeaders = () => {
  const savedUser = JSON.parse(localStorage.getItem("campusUser"));
  if (!savedUser) return {};
  return {
    "x-username": savedUser.username,
    "x-user-role": savedUser.role,
  };
};

export const loginUser = async (username, password) => {
  const response = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Login failed");
  return data;
};

export const getClubs = async () => {
  const response = await fetch(`${API_BASE}/clubs`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Failed to load clubs");
  return data;
};

export const createClub = async (clubPayload) => {
  const response = await fetch(`${API_BASE}/clubs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...buildAuthHeaders(),
    },
    body: JSON.stringify(clubPayload),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Failed to create club");
  return data;
};

export const getEventsByClub = async (clubId) => {
  const response = await fetch(`${API_BASE}/events/${clubId}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Failed to load events");
  return data;
};

export const createEvent = async (eventPayload) => {
  const response = await fetch(`${API_BASE}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...buildAuthHeaders(),
    },
    body: JSON.stringify(eventPayload),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Failed to create event");
  return data;
};
