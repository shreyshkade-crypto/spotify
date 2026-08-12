import { Link, useLocation } from "react-router-dom";
import { IconHome, IconSearch, IconLibrary, IconHeart } from "./Icons";
import { triggerRipple } from "../utils/ripple";

function Sidebar({ theme, toggleTheme, openAddSong, currentUser, logOut, onOpenProfile }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.6.6 0 0 1-.83.2c-2.27-1.39-5.13-1.7-8.5-.93a.62.62 0 1 1-.28-1.2c3.68-.84 6.84-.48 9.4 1.1.3.18.4.55.21.83Zm1.22-2.72a.75.75 0 0 1-1.03.25c-2.6-1.6-6.56-2.06-9.64-1.13a.75.75 0 1 1-.44-1.44c3.52-1.07 7.89-.55 10.86 1.28.36.22.47.7.25 1.04Zm.1-2.84C15.3 9 8.9 8.79 5.7 9.76a.9.9 0 1 1-.52-1.72c3.68-1.12 10.66-.87 14.13 1.19a.9.9 0 0 1-.92 1.55Z" />
        </svg>
        <span>Spotify</span>
      </div>

      <ul className="menu">
        <li>
          <Link to="/" className={isActive("/") ? "nav-active" : ""}>
            <IconHome filled={isActive("/")} />
            <span>Home</span>
          </Link>
        </li>

        <li>
          <Link to="/search" className={isActive("/search") ? "nav-active" : ""}>
            <IconSearch />
            <span>Search</span>
          </Link>
        </li>

        <li>
          <Link to="/library" className={isActive("/library") ? "nav-active" : ""}>
            <IconLibrary />
            <span>Your Library</span>
          </Link>
        </li>
      </ul>

      <div className="sidebar-divider" />

      <div className="playlist-section">
        <h4>PLAYLISTS</h4>

        <ul>
          <li>🎵 Chill Hits</li>
          <li>💪 Workout Mix</li>
          <li>📖 Study Beats</li>
          <li>🎉 Party Songs</li>
        </ul>

        <Link to="/library" className="liked-songs-link" style={{ marginTop: "10px" }}>
          <div className="liked-icon-tile">
            <IconHeart filled />
          </div>
          <span>Liked Songs</span>
        </Link>

        {openAddSong && (
          <button className="add-song-btn ripple-container" onClick={(e) => { triggerRipple(e); openAddSong(); }}>
            <div className="add-song-icon">+</div>
            <span>Add Song</span>
          </button>
        )}
      </div>

      {currentUser && (
        <button
          className="sidebar-profile ripple-container"
          onClick={(e) => {
            triggerRipple(e);
            if (onOpenProfile) onOpenProfile();
          }}
          title={`${currentUser.name} — open profile`}
        >
          <div
            className="sidebar-profile-avatar"
            style={{ background: currentUser.avatarColor }}
          >
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div className="sidebar-profile-info">
            <span className="sidebar-profile-name">{currentUser.name}</span>
            <span className="sidebar-profile-email">{currentUser.email}</span>
          </div>
          {logOut && (
            <span
              className="sidebar-logout-btn ripple-container"
              onClick={(e) => {
                e.stopPropagation();
                triggerRipple(e);
                logOut();
              }}
              title="Log out"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  logOut();
                }
              }}
            >
              ⏻
            </span>
          )}
        </button>
      )}

      {toggleTheme && (
        <button className="theme-toggle ripple-container" onClick={(e) => { triggerRipple(e); toggleTheme(); }}>
          <span>{theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}</span>
        </button>
      )}
    </div>
  );
}

export default Sidebar;
