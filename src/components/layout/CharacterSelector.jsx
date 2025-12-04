import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import api from '../../services/api'
import '../../styles/layout/CharacterSelector.css'

function CharacterSelector({ isOpen, onClose, onCharacterSelect }) {
  const { user } = useAuth()
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCharacterId, setSelectedCharacterId] = useState(null)

  useEffect(() => {
    if (isOpen) {
      fetchCharacters()
    }
  }, [isOpen])

  const fetchCharacters = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await api.get('/characters/my-characters')
      setCharacters(response.data.data || [])
    } catch (err) {
      console.error('Error al obtener personajes:', err)
      setError('Error al cargar los personajes')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectCharacter = (character) => {
    setSelectedCharacterId(character.id)
    onCharacterSelect(character)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="character-selector-overlay" onClick={onClose}>
      <div className="character-selector-modal" onClick={(e) => e.stopPropagation()}>
        <div className="character-selector-header">
          <h2>Seleccionar Personaje</h2>
          <button className="close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="character-selector-content">
          {loading ? (
            <div className="loading-spinner">
              <i className="fas fa-spinner fa-spin"></i>
              <p>Cargando personajes...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <i className="fas fa-exclamation-circle"></i>
              <p>{error}</p>
              <button onClick={fetchCharacters}>Reintentar</button>
            </div>
          ) : characters.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-user-slash"></i>
              <h3>No tienes personajes</h3>
              <p>Crea tu primer personaje para comenzar</p>
            </div>
          ) : (
            <div className="characters-grid">
              {characters.map((character) => (
                <div 
                  key={character.id} 
                  className={`character-card ${selectedCharacterId === character.id ? 'selected' : ''}`}
                  onClick={() => handleSelectCharacter(character)}
                >
                  <div className="character-avatar">
                    <i className="fas fa-user-circle"></i>
                  </div>
                  <div className="character-info">
                    <h3>{character.characterName} {character.characterLastName}</h3>
                    <div className="character-details">
                      <span className="detail-item">
                        <i className="fas fa-briefcase"></i>
                        {character.occupation}
                      </span>
                      <span className="detail-item">
                        <i className="fas fa-phone"></i>
                        {character.phoneNumber}
                      </span>
                    </div>
                    <span className={`character-status ${character.status.toLowerCase()}`}>
                      {character.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {!loading && !error && characters.length > 0 && (
          <div className="character-selector-footer">
            <p className="footer-info">
              <i className="fas fa-info-circle"></i>
              Tienes {characters.length} {characters.length === 1 ? 'personaje' : 'personajes'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CharacterSelector
