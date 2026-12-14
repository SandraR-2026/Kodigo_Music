import '../styles/SongCard.css'

function SongCard({ song }) {
  return (
    <article className="song-card">
      <img
        className="song-card__cover"
        src={song.cover}
        alt={song.title}
        loading="lazy"
      />
      <div className="song-card__info">
        <h3 className="song-card__title">{song.title}</h3>
        <p className="song-card__artist">{song.artist}</p>
      </div>
    </article>
  )
}

export default SongCard
