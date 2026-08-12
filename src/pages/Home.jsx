import { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import SongCard from "../components/SongCard";
import Player from "../components/Player";
import Tilt3D from "../components/Tilt3D";
import ProfileModal from "../components/ProfileModal";
import { triggerRipple } from "../utils/ripple";
import { IconBack, IconForward, IconPlay } from "../components/Icons";
import ThreeBackground from "../components/landing/ThreeBackground";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function Home({
  songs,
  currentSong,
  setCurrentSong,
  audioRef,
  currentSongIndex,
  setCurrentSongIndex,
  isShuffle,
  setIsShuffle,
  repeatMode,
  setRepeatMode,
  likedSongIds,
  toggleLike,
  deleteCustomSong,
  openAddSong,
  currentUser,
  logOut,
  theme,
  toggleTheme,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const quickAccessSongs = songs.slice(0, 6);
  const displayName = currentUser ? currentUser.name : "there";
  const threeRef = useRef(null);

  const playSong = (song, index) => {
    setCurrentSong(song);
    setCurrentSongIndex(index);
    threeRef.current?.burst();
  };

  return (
    <>
      <div className="home-three-canvas">
        <ThreeBackground ref={threeRef} accentColor="#1db954" />
      </div>

      <div className="container">
        <Sidebar
          theme={theme}
          toggleTheme={toggleTheme}
          openAddSong={openAddSong}
          currentUser={currentUser}
          logOut={logOut}
          onOpenProfile={() => setShowProfile(true)}
        />

        <div className="main has-3d-bg">
          <div className="topbar">
            <div className="topbar-nav">
              <button title="Back">
                <IconBack />
              </button>
              <button title="Forward">
                <IconForward />
              </button>
            </div>

            <input
              type="text"
              placeholder="What do you want to play?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button
              className="profile"
              title={`${displayName} — open profile`}
              style={currentUser ? { background: currentUser.avatarColor } : undefined}
              onClick={() => setShowProfile(true)}
            >
              {displayName.charAt(0).toUpperCase()}
            </button>
          </div>

          <h1 className="greeting">{getGreeting()}</h1>
          <p className="subgreeting">Made for {displayName} 🎧</p>

          {quickAccessSongs.length > 0 && (
            <div className="quick-grid">
              {quickAccessSongs.map((song, index) => (
                <Tilt3D
                  key={song.id}
                  className="quick-card"
                  maxTilt={6}
                  onClick={() => playSong(song, index)}
                >
                  <img src={song.image} alt={song.title} />
                  <span>{song.title}</span>
                  <button
                    className="play-btn ripple-container"
                    title="Play"
                    onClick={(e) => triggerRipple(e)}
                  >
                    <IconPlay />
                  </button>
                </Tilt3D>
              ))}
            </div>
          )}

          <h2 className="section-heading">Made For You</h2>

          <div className="songs-grid">
            {songs
              .filter((song) =>
                song.title.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((song) => {
                const realIndex = songs.findIndex((s) => s.id === song.id);
                return (
                  <SongCard
                    key={song.id}
                    song={song}
                    likedSongIds={likedSongIds}
                    toggleLike={toggleLike}
                    deleteCustomSong={deleteCustomSong}
                    setCurrentSong={(selectedSong) => {
                      setCurrentSong(selectedSong);
                      setCurrentSongIndex(realIndex);
                      threeRef.current?.burst();
                    }}
                  />
                );
              })}
          </div>
        </div>
      </div>

      <Player
        songs={songs}
        currentSong={currentSong}
        audioRef={audioRef}
        currentSongIndex={currentSongIndex}
        setCurrentSongIndex={setCurrentSongIndex}
        setCurrentSong={setCurrentSong}
        isShuffle={isShuffle}
        setIsShuffle={setIsShuffle}
        repeatMode={repeatMode}
        setRepeatMode={setRepeatMode}
        likedSongIds={likedSongIds}
        toggleLike={toggleLike}
      />

      <ProfileModal
        open={showProfile}
        onClose={() => setShowProfile(false)}
        currentUser={currentUser}
        logOut={logOut}
        stats={{
          liked: likedSongIds.length,
          total: songs.length,
          added: songs.filter((s) => s.isCustom).length,
        }}
      />
    </>
  );
}

export default Home;
