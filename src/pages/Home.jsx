import { useEffect, useState } from 'react'
import { getSongs } from '../api/songs'
import SearchBar from '../components/SearchBar'
import SongCard from '../components/SongCard'
import '../styles/Home.css'

function Home() {
  const [popularSongs, setPopularSongs] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    let active = true

    Promise.resolve(getSongs()).then((songs) => {
      if (active) {
        setPopularSongs(songs.filter((song) => song.popular))
      }
    })

    return () => {
      active = false
    }
  }, [])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredSongs = popularSongs.filter((song) => {
    if (!normalizedQuery) return true
    return (
      song.title.toLowerCase().includes(normalizedQuery) ||
      song.genre.toLowerCase().includes(normalizedQuery)
    )
  })

  return (
    <section className="home">
      <div className="home__header">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <h1 className="home__title">Música popular</h1>
      </div>

      {filteredSongs.length > 0 ? (
        <div className="songs-grid">
          {filteredSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      ) : (
        <p className="home__empty">
          No se encontraron canciones que coincidan con "{searchQuery}".
        </p>
      )}
    </section>
  )
}

export default Home
