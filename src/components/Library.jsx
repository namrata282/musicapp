import React from 'react'

function Library({ favSongs, setFavSongs }) {

  const songs = [
    "Bairan",
  "Naina Da Kya Kasoor",
  "I Think They Call This Love",
  "Dooron Dooron",
  "Cruel Summer",
  "Love Story",
  "Fakira",
  "Premalo",
  "O Mere Dil Ke Chain",
  "Until I Found You",
  "Tum Hi Ho",
  "Chaleya",
  "Raataan Lambiyan",
  "Apna Bana Le",
  "Tere Pyaar Mein",
  "Ghungroo",
  "Dil Diyan Gallan",
  "Bekhayali",
  "Kaise Hua"
  ]

  const addToFav = (song) => {
    if (!favSongs.includes(song)) {
      setFavSongs([...favSongs, song])
    }
  }

  return (
    <div>
      <h2>Library</h2>

      {songs.map((song, index) => (
        <div key={index}>
          {song}
          <button onClick={() => addToFav(song)} style={{ backgroundColor: "white", border: "none" }}>❤️</button>
        </div>
      ))}
    </div>
  )
}

export default Library