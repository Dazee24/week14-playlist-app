// SongForm.jsx
// This component contains a form that adds a new song.
// When submitted, it calls addSong() passed down from App.

import { useState } from "react";

export default function SongForm({ addSong }) {
  // Controlled inputs for the form
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  // Handles form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Build a new song object
    const newSong = {
      id: Date.now(), // simple unique ID
      title,
      artist,
    };

    // Add song to main playlist in App
    addSong(newSong);

    // Clear the form
    setTitle("");
    setArtist("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a New Song</h2>

      <input
        type="text"
        placeholder="Song title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Artist"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
        required
      />

      <button type="submit">Add Song</button>
    </form>
  );
}

