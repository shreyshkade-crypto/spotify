import { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import SongCard from "../components/SongCard";
import Player from "../components/Player";
import ProfileModal from "../components/ProfileModal";
import ThreeBackground from "../components/landing/ThreeBackground";

function Search({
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
  const threeRef = useRef(null);

  const filteredSongs = songs.filter((song) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      song.title.toLowerCase().includes(term) ||
      song.artist.toLowerCase().includes(term)
    );
  });

  return (
    <>
      <div className="home-three-canvas">
        <ThreeBackground ref={threeRef} accentColor="#3b82f6" />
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
          <h1 className="page-title">Search</h1>

          <input
            type="text"
            className="search-input"
            placeholder="Songs, artists..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />

          {searchTerm && filteredSongs.length === 0 ? (
            <p className="empty-state">No results found for "{searchTerm}"</p>
          ) : (
            <div className="songs-grid">
              {filteredSongs.map((song) => {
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
                      threeRef.current?.burst("#3b82f6");
                    }}
                  />
                );
              })}
            </div>
          )}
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

export default Search;
