function AppHeader({ title, subtitle, onLogout }) {
  const savedUser = JSON.parse(localStorage.getItem("campusUser") || "{}");
  const username = savedUser.username || "User";
  const role = savedUser.role || "member";
  const avatarChar = username.charAt(0).toUpperCase();

  return (
    <header className="topbar">
      <div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>

      <div className="profile-block">
        <div className="avatar">{avatarChar}</div>
        <div className="profile-text">
          <strong>{username}</strong>
          <span>{role}</span>
        </div>
        {onLogout && (
          <button className="secondary-btn" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}

export default AppHeader;
