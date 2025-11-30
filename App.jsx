// App.jsx
// This component holds the main state for the playlist and
// passes functions + data down to child components.

import { useState } from "react";
import { songsData } from "./songsData";
import SongList from "./SongList";
import SongForm from "./SongForm";

export default function App() {
  // The main playlist state
  const [songs, setSongs] = useState(songsData);

  // ADD a new song
  const addSong = (newSong) => {
    setSongs([...songs, newSong]);
  };

  // DELETE a song by its id
  const deleteSong = (id) => {
    setSongs(songs.filter((song) => song.id !== id));
  };

  // UPDATE a song in the playlist
  const updateSong = (updatedSong) => {
    setSongs(
      songs.map((song) =>
        song.id === updatedSong.id ? updatedSong : song
      )
    );
  };

  return (
    <div className="app">
      <h1>My Playlist</h1>

      {/* List of all songs */}
      <SongList
        songs={songs}
        deleteSong={deleteSong}
        updateSong={updateSong}
      />

      {/* Form to add a new song */}
      <SongForm addSong={addSong} />
    </div>
  );
}
