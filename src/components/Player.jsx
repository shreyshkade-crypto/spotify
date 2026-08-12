import { useState, useEffect } from "react";
import {
  IconHeart,
  IconPlay,
  IconPause,
  IconPrev,
  IconNext,
  IconShuffle,
  IconRepeat,
  IconVolume,
} from "./Icons";
import { triggerRipple } from "../utils/ripple";

function getRandomIndex(excludeIndex, length) {
  if (length <= 1) return excludeIndex;
  let index;
  do {
    index = Math.floor(Math.random() * length);
  } while (index === excludeIndex);
  return index;
}

function Player({
  songs,
  currentSong,
  audioRef,
  currentSongIndex,
  setCurrentSongIndex,
  setCurrentSong,
  isShuffle,
  setIsShuffle,
  repeatMode,
  setRepeatMode,
  likedSongIds = [],
  toggleLike,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [showPlayPop, setShowPlayPop] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!currentSong) return;

    const audio = audioRef.current;
    audio.src = currentSong.audio;
    audio.load();

    // Selecting a song (from a song card, quick-access grid, etc.) should
    // start playback immediately instead of just loading it silently.
    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [currentSong, audioRef]);

  const handlePlayPause = () => {
    if (!currentSong) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
      setShowPlayPop(true);
      setTimeout(() => setShowPlayPop(false), 600);
    }
  };

  const playAt = (index) => {
    setCurrentSongIndex(index);
    setCurrentSong(songs[index]);
    // Actual audio.src / load() / play() is handled by the effect above,
    // which reacts to currentSong changing — avoids loading the track twice.
  };

  const handleNext = () => {
    if (!songs.length) return;

    const nextIndex = isShuffle
      ? getRandomIndex(currentSongIndex, songs.length)
      : (currentSongIndex + 1) % songs.length;

    playAt(nextIndex);
  };

  const handlePrev = () => {
    if (!songs.length) return;

    const prevIndex = isShuffle
      ? getRandomIndex(currentSongIndex, songs.length)
      : currentSongIndex === 0
      ? songs.length - 1
      : currentSongIndex - 1;

    playAt(prevIndex);
  };

  const handleShuffleToggle = () => setIsShuffle((prev) => !prev);

  const handleRepeatToggle = () => {
    setRepeatMode((prev) => {
      if (prev === "off") return "all";
      if (prev === "all") return "one";
      return "off";
    });
  };

  const applyVolume = (newVolume) => {
    const clamped = Math.min(1, Math.max(0, newVolume));
    setVolume(clamped);
    audioRef.current.volume = clamped;
  };

  const handleVolumeChange = (e) => {
    applyVolume(parseFloat(e.target.value));
  };

  const handleVolumeUp = () => applyVolume(volume + 0.1);
  const handleVolumeDown = () => applyVolume(volume - 0.1);

  const handleSeek = (e) => {
    const seekValue = e.target.value;
    setProgress(seekValue);

    if (audioRef.current.duration) {
      audioRef.current.currentTime =
        (seekValue / 100) * audioRef.current.duration;
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  useEffect(() => {
    const audio = audioRef.current;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(audio.currentTime);
        setDuration(audio.duration);
      }
    };

    const handleSongEnd = () => {
      if (!songs.length) return;

      if (repeatMode === "one") {
        audio.currentTime = 0;
        audio.play();
        setIsPlaying(true);
        return;
      }

      const isLastSong = currentSongIndex === songs.length - 1;

      if (!isShuffle && repeatMode === "off" && isLastSong) {
        setIsPlaying(false);
        return;
      }

      const nextIndex = isShuffle
        ? getRandomIndex(currentSongIndex, songs.length)
        : (currentSongIndex + 1) % songs.length;

      setCurrentSongIndex(nextIndex);
      setCurrentSong(songs[nextIndex]);

      audio.src = songs[nextIndex].audio;
      audio.load();
      audio.play();

      setIsPlaying(true);
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", updateProgress);
    audio.addEventListener("ended", handleSongEnd);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", updateProgress);
      audio.removeEventListener("ended", handleSongEnd);
    };
  }, [
    audioRef,
    songs,
    currentSongIndex,
    setCurrentSong,
    setCurrentSongIndex,
    isShuffle,
    repeatMode,
  ]);

  const isLiked = currentSong ? likedSongIds.includes(currentSong.id) : false;

  return (
    <div className="player">
      <div className="song-info">
        {currentSong && (
          <img
            src={currentSong.image}
            alt={currentSong.title}
            className="player-cover"
          />
        )}

        <div>
          <h4>{currentSong ? currentSong.title : "Select a Song"}</h4>
          <p>{currentSong ? currentSong.artist : "No Song Playing"}</p>
        </div>

        {currentSong && toggleLike && (
          <button
            className={`player-like-btn ${isLiked ? "liked" : ""}`}
            onClick={() => toggleLike(currentSong.id)}
            title={isLiked ? "Remove from Liked Songs" : "Add to Liked Songs"}
          >
            <IconHeart filled={isLiked} />
          </button>
        )}
      </div>

      <div className="player-center">
        <div className="controls">
          <button
            className={`mode-btn ripple-container ${isShuffle ? "active" : ""}`}
            onClick={(e) => {
              triggerRipple(e);
              handleShuffleToggle();
            }}
            title="Shuffle"
          >
            <IconShuffle />
          </button>

          <button
            className="ripple-container"
            onClick={(e) => {
              triggerRipple(e);
              handlePrev();
            }}
            title="Previous"
          >
            <IconPrev />
          </button>

          <button
            className={`play-pause-btn ripple-container ${showPlayPop ? "play-pop" : ""}`}
            onClick={(e) => {
              triggerRipple(e);
              handlePlayPause();
            }}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <IconPause /> : <IconPlay />}
          </button>

          <button
            className="ripple-container"
            onClick={(e) => {
              triggerRipple(e);
              handleNext();
            }}
            title="Next"
          >
            <IconNext />
          </button>

          <button
            className={`mode-btn ripple-container ${repeatMode !== "off" ? "active" : ""}`}
            onClick={(e) => {
              triggerRipple(e);
              handleRepeatToggle();
            }}
            title="Repeat"
          >
            <IconRepeat />
            {repeatMode === "one" && <span className="repeat-one-badge">1</span>}
          </button>
        </div>

        <div className="progress-row">
          <div className="time-display">
            <span>{formatTime(currentTime)}</span>
          </div>

          <div className="progress-container">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={handleSeek}
            />
          </div>

          <div className="time-display">
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      <div className="volume-control">
        <button
          className="volume-btn"
          onClick={handleVolumeDown}
          title="Decrease volume"
        >
          −
        </button>

        <IconVolume />

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
        />

        <button
          className="volume-btn"
          onClick={handleVolumeUp}
          title="Increase volume"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default Player;
