import { useEffect, useState } from 'react'
import { getSongs } from '../api/songs'
import SearchBar from '../components/SearchBar'
import SongCard from '../components/SongCard'
import SongForm from '../components/SongForm'
import '../styles/Library.css'

function Library() {
  const [songs, setSongs] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    let active = true

    Promise.resolve(getSongs()).then((allSongs) => {
      if (active) {
        setSongs(allSongs)
      }
    })

    return () => {
      active = false
    }
  }, [])

  const handleAddSong = (newSong) => {
    setSongs((prevSongs) => [
      { id: Date.now(), ...newSong, popular: false },
      ...prevSongs,
    ])
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredSongs = songs.filter((song) => {
    if (!normalizedQuery) return true
    return (
      song.title.toLowerCase().includes(normalizedQuery) ||
      song.genre.toLowerCase().includes(normalizedQuery)
    )
  })

  return (
    <section className="library">
      <div className="library__header">
        <div className="library__heading">
          <h1 className="library__title">Biblioteca de Música</h1>
          <p className="library__subtitle">
            Todas las canciones disponibles para explorar y escuchar al instante.
          </p>
        </div>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <SongForm onAddSong={handleAddSong} />

      <div className="library__section-header">
        <h2 className="library__section-title">Todas las canciones</h2>
        <span className="library__count">{filteredSongs.length} canciones</span>
      </div>

      {filteredSongs.length > 0 ? (
        <div className="library__grid">
          {filteredSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      ) : (
        <p className="library__empty">
          No se encontraron canciones que coincidan con "{searchQuery}".
        </p>
      )}
    </section>
  )
}

export default Library
