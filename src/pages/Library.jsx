import { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import SongCard from "../components/SongCard";
import Player from "../components/Player";
import ProfileModal from "../components/ProfileModal";
import ThreeBackground from "../components/landing/ThreeBackground";

function Library({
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
  likedSongIds = [],
  toggleLike,
  deleteCustomSong,
  openAddSong,
  currentUser,
  logOut,
  theme,
  toggleTheme,
}) {
  const [showProfile, setShowProfile] = useState(false);
  const threeRef = useRef(null);
  const likedSongs = songs.filter((song) => likedSongIds.includes(song.id));
  const customSongs = songs.filter((song) => song.isCustom);

  return (
    <>
      <div className="home-three-canvas">
        <ThreeBackground ref={threeRef} accentColor="#a855f7" />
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
          <h1 className="page-title">Your Library</h1>

          {customSongs.length > 0 && (
            <>
              <h2 className="section-heading" style={{ marginTop: "24px" }}>
                🎧 Your Uploads
              </h2>
              <div className="songs-grid">
                {customSongs.map((song) => {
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
                        threeRef.current?.burst("#a855f7");
                      }}
                    />
                  );
                })}
              </div>
            </>
          )}

          {likedSongs.length === 0 ? (
            <p className="empty-state" style={{ marginTop: "16px" }}>
              Songs you like will appear here. Tap the ♡ on any song to save it.
            </p>
          ) : (
            <>
              <h2 className="section-heading" style={{ marginTop: "24px" }}>
                ❤️ Liked Songs
              </h2>
              <div className="songs-grid">
                {likedSongs.map((song) => {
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
                        threeRef.current?.burst("#a855f7");
                      }}
                    />
                  );
                })}
              </div>
            </>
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

export default Library;
