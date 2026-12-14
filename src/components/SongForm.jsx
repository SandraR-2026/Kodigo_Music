import { useState } from 'react'
import '../styles/SongForm.css'

const INITIAL_FORM = {
  title: '',
  artist: '',
  genre: '',
  cover: '',
}

const FIELDS = [
  {
    name: 'title',
    label: 'Título',
    type: 'text',
    placeholder: 'Ej. Noches de Neón',
    errorMessage: 'El título es obligatorio.',
  },
  {
    name: 'artist',
    label: 'Artista',
    type: 'text',
    placeholder: 'Ej. Valeria Solís',
    errorMessage: 'El artista es obligatorio.',
  },
  {
    name: 'genre',
    label: 'Género',
    type: 'text',
    placeholder: 'Ej. Pop, Rock, Electrónica',
    errorMessage: 'El género es obligatorio.',
  },
  {
    name: 'cover',
    label: 'URL del póster',
    type: 'url',
    placeholder: 'https://ejemplo.com/poster.jpg',
    errorMessage: 'La URL del póster es obligatoria.',
  },
]

function SongForm({ onAddSong }) {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name] && value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}

    FIELDS.forEach(({ name, errorMessage }) => {
      if (!formData[name].trim()) {
        nextErrors[name] = errorMessage
      }
    })

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    onAddSong?.({
      title: formData.title.trim(),
      artist: formData.artist.trim(),
      genre: formData.genre.trim(),
      cover: formData.cover.trim(),
    })

    setFormData(INITIAL_FORM)
    setErrors({})
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM)
    setErrors({})
  }

  return (
    <form className="song-form" onSubmit={handleSubmit} noValidate>
      <div className="song-form__header">
        <h2 className="song-form__title">Agregar nueva canción</h2>
        <p className="song-form__subtitle">
          Completa los datos básicos para publicar una canción en Kodigo Music.
        </p>
      </div>

      <div className="song-form__fields">
        {FIELDS.map(({ name, label, type, placeholder }) => {
          const error = errors[name]

          return (
            <div className="song-form__field" key={name}>
              <label className="song-form__label" htmlFor={`song-${name}`}>
                {label}
              </label>
              <input
                id={`song-${name}`}
                name={name}
                type={type}
                className={`song-form__input${error ? ' song-form__input--error' : ''}`}
                placeholder={placeholder}
                value={formData[name]}
                onChange={handleChange}
              />
              {error && <span className="song-form__error">{error}</span>}
            </div>
          )
        })}
      </div>

      <div className="song-form__actions">
        <button
          type="button"
          className="song-form__reset"
          onClick={handleReset}
        >
          Limpiar
        </button>
        <button type="submit">Guardar canción</button>
      </div>
    </form>
  )
}

export default SongForm
