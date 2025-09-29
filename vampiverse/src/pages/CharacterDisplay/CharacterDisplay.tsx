import './CharacterDisplay.css'
import { useState, useEffect } from "react"
import { supabase } from "../../services/supabase"
import { useParams, useNavigate } from "react-router-dom"
import type { Character } from "../../services/types"

const CharacterDisplay = () => {
  const { id } = useParams()

  const [character, setCharacter] = useState<Character | null>(null)

  const navigate = useNavigate()
  useEffect(() => {
    const fetchCharacter = async () => {
      const { data, error } = await supabase.from('characters').select('*').eq('id', id).single()
      if (error) {
        console.error(error)
      }
      setCharacter(data)
    }
    
    fetchCharacter()
  }, [id])

  return (
    <div className="character-display-container">
      <div className="back-button">
        <button onClick={() => navigate('/')}>Volver</button>
      </div>
      <div className="good-relationship">
        <p className="relationship-title">Relaciones buenas</p>
      </div>

      <div className="character-display">
        <div className="character-display-content">
          <h1>{character?.name}</h1>
          <p>"{character?.alias}"</p>
        </div>
        <div className="character-display-image">
          {character?.image ? (
            <img src={character?.image} alt={character?.name} />
          ) : (
            <img src="https://placehold.co/300x400" alt="No image" />
          )}
        </div>
      </div>

      <div className="bad-relationship">
        <p className="relationship-title">Relaciones malas</p>
      </div>
    </div>
  )
}

export default CharacterDisplay