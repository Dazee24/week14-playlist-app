// SongList.jsx
// This component receives the songs array as a prop
// and maps over it to display one SongItem per song.

import SongItem from "./SongItem";

export default function SongList({ songs, deleteSong, updateSong }) {
  return (
    <div>
      <h2>Playlist</h2>

      <ul>
        {songs.map((song) => (
          <SongItem
            key={song.id}
            song={song}
            deleteSong={deleteSong}
            updateSong={updateSong}
          />
        ))}
      </ul>
    </div>
  );
}
