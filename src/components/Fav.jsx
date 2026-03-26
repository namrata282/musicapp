import React from 'react'

function Fav({ favSongs }) {
  return (
    <div>
      <h2>❤️Favorites</h2>

      {favSongs.length === 0 ? (
        <p>No songs yet</p>
      ) : (
        favSongs.map((song, index) => (
          <p key={index}>{song}</p>
        ))
      )}
    </div>
  )
}

export default Fav