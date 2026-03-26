import React, {useState} from 'react'

import Home from './components/Home'
import Navbar from './components/navbar'

import Library from './components/Library'
import Fav from './components/Fav'
import './app.css'


import { BrowserRouter  as Router,Route,Routes} from 'react-router-dom'
function App() {
   const [favSongs, setFavSongs] = useState([])

  return (
    <>
      <Navbar />
      
     
      <Routes>
        <Route path="/" element={<Home />} />

        <Route 
          path="/library" 
          element={<Library favSongs={favSongs} setFavSongs={setFavSongs} />} 
        />

        <Route 
          path="/fav" 
          element={<Fav favSongs={favSongs} />} 
        />
      </Routes>
    </>
  )
}

export default App