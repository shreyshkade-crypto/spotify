import { useState } from "react";
import { triggerRipple } from "../utils/ripple";

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function AddSongModal({ onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [audioFileName, setAudioFileName] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleAudioChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      setError("Please choose an audio file.");
      return;
    }

    // Keep localStorage usage sane - warn on very large files
    if (file.size > 8 * 1024 * 1024) {
      setError("File is large (>8MB) - it may fail to save in the browser.");
    } else {
      setError("");
    }

    setAudioFile(file);
    setAudioFileName(file.name);
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    const dataUrl = await readFileAsDataURL(file);
    setImagePreview(dataUrl);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!audioFile) {
      setError("Please choose an audio file to upload.");
      return;
    }

    setIsSaving(true);

    try {
      const audioDataUrl = await readFileAsDataURL(audioFile);

      onAdd({
        title,
        artist,
        image: imagePreview,
        audio: audioDataUrl,
      });
    } catch {
      setError("Could not read that file. Please try a different one.");
      setIsSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Song</h2>
          <button className="modal-close" onClick={onClose} title="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="field-label">Song title</label>
          <input
            className="field-input"
            type="text"
            placeholder="e.g. My Track"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label className="field-label">Artist</label>
          <input
            className="field-input"
            type="text"
            placeholder="e.g. Unknown Artist"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
          />

          <label className="field-label">Audio file (mp3, wav...)</label>
          <label className="file-drop">
            {audioFileName || "Choose an audio file"}
            <input
              type="file"
              accept="audio/*"
              onChange={handleAudioChange}
              hidden
            />
          </label>

          <label className="field-label">Cover image (optional)</label>
          <label className="file-drop">
            {imagePreview ? (
              <img src={imagePreview} alt="cover preview" className="cover-preview" />
            ) : (
              "Choose a cover image"
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
          </label>

          {error && <p className="modal-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary ripple-container"
              disabled={isSaving}
              onClick={triggerRipple}
            >
              {isSaving ? "Adding..." : "Add Song"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddSongModal;
