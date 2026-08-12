import { IconHeart, IconPlay } from "./Icons";
import Tilt3D from "./Tilt3D";
import { triggerRipple } from "../utils/ripple";

function SongCard({
  song,
  setCurrentSong,
  likedSongIds = [],
  toggleLike,
  deleteCustomSong,
}) {
  const isLiked = likedSongIds.includes(song.id);

  const handleLikeClick = (e) => {
    e.stopPropagation();
    if (toggleLike) toggleLike(song.id);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (deleteCustomSong) deleteCustomSong(song.id);
  };

  const handlePlayClick = (e) => {
    triggerRipple(e);
  };

  return (
    <Tilt3D className="song-card" onClick={() => setCurrentSong(song)}>
      <div className="song-image-wrap">
        <img src={song.image} alt={song.title} className="song-image" />

        {toggleLike && (
          <button
            className={`like-btn ripple-container ${isLiked ? "liked" : ""}`}
            onClick={(e) => {
              triggerRipple(e);
              handleLikeClick(e);
            }}
            title={isLiked ? "Remove from Liked Songs" : "Add to Liked Songs"}
          >
            <IconHeart filled={isLiked} />
          </button>
        )}

        {song.isCustom && deleteCustomSong && (
          <button
            className="delete-song-btn ripple-container"
            onClick={(e) => {
              triggerRipple(e);
              handleDeleteClick(e);
            }}
            title="Remove this song"
          >
            ✕
          </button>
        )}

        <button
          className="play-btn ripple-container"
          title="Play"
          onClick={handlePlayClick}
        >
          <IconPlay />
        </button>
      </div>

      <h3>{song.title}</h3>
      <p>{song.artist}</p>
    </Tilt3D>
  );
}

export default SongCard;
