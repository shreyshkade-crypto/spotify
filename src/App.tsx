import { useState, useRef, useEffect, useMemo } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Library from "./pages/Library";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import RequireAuth from "./components/RequireAuth";
import AddSongModal from "./components/AddSongModal";
import builtinSongs from "./data/songs";
import { AuthProvider, useAuth } from "./context/AuthContext";
import type { ComponentType } from "react";

// Home / Search / Library are plain .jsx (untyped) components living
// alongside this typed App.tsx. Typing them as ComponentType<any> here
// (rather than converting them to TSX) keeps this integration focused on
// the new landing page without touching the existing, already-working
// Spotify app pages.
const HomePage = Home as ComponentType<any>;
const SearchPage = Search as ComponentType<any>;
const LibraryPage = Library as ComponentType<any>;

export interface Song {
  id: number;
  title: string;
  artist: string;
  image: string;
  audio: string;
  isCustom?: boolean;
}

type RepeatMode = "off" | "all" | "one";
type Theme = "dark" | "light";

interface NewSongInput {
  title: string;
  artist: string;
  image?: string;
  audio: string;
}

const CUSTOM_SONGS_KEY = "customSongs";

function AppRoutes() {
  const { currentUser, logOut } = useAuth();

  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>("off");

  const [likedSongIds, setLikedSongIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("likedSongIds");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem("theme") as Theme) || "dark";
  });

  const [customSongs, setCustomSongs] = useState<Song[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_SONGS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isAddSongOpen, setIsAddSongOpen] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(new Audio());

  useEffect(() => {
    localStorage.setItem("likedSongIds", JSON.stringify(likedSongIds));
  }, [likedSongIds]);

  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_SONGS_KEY, JSON.stringify(customSongs));
    } catch {
      // storage full or blocked - custom songs just won't persist this session
    }
  }, [customSongs]);

  const songs: Song[] = useMemo(
    () => [...builtinSongs, ...customSongs],
    [customSongs]
  );

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleLike = (songId: number) => {
    setLikedSongIds((prev) =>
      prev.includes(songId)
        ? prev.filter((id) => id !== songId)
        : [...prev, songId]
    );
  };

  const addSong = ({ title, artist, image, audio }: NewSongInput) => {
    const nextId =
      songs.length > 0 ? Math.max(...songs.map((s) => s.id)) + 1 : 1;

    const newSong: Song = {
      id: nextId,
      title: title.trim() || "Untitled",
      artist: artist.trim() || "Unknown Artist",
      image: image || `https://picsum.photos/300?random=${nextId}`,
      audio,
      isCustom: true,
    };

    setCustomSongs((prev) => [...prev, newSong]);
    setIsAddSongOpen(false);
  };

  const deleteCustomSong = (songId: number) => {
    setCustomSongs((prev) => prev.filter((s) => s.id !== songId));
    setLikedSongIds((prev) => prev.filter((id) => id !== songId));
  };

  const playerProps = {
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
    openAddSong: () => setIsAddSongOpen(true),
    currentUser,
    logOut,
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <RequireAuth>
              <HomePage {...playerProps} theme={theme} toggleTheme={toggleTheme} />
            </RequireAuth>
          }
        />

        <Route
          path="/search"
          element={
            <RequireAuth>
              <SearchPage {...playerProps} theme={theme} toggleTheme={toggleTheme} />
            </RequireAuth>
          }
        />

        <Route
          path="/library"
          element={
            <RequireAuth>
              <LibraryPage
                {...playerProps}
                theme={theme}
                toggleTheme={toggleTheme}
              />
            </RequireAuth>
          }
        />

        {/* Public routes - no login required */}
        <Route path="/login" element={<Login />} />

        {/* Cinematic web-design-agency landing page, built separately from
            the Spotify app itself and mounted here as its own route. */}
        <Route path="/landing" element={<Landing />} />
      </Routes>

      {isAddSongOpen && (
        <AddSongModal
          onClose={() => setIsAddSongOpen(false)}
          onAdd={addSong}
        />
      )}
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
