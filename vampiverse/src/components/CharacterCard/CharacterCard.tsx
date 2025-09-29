import './CharacterCard.css'
import type { Character } from "../../services/types"

interface CharacterCardProps extends Character {
  onClick: () => void
}

const CharacterCard = ({ onClick, ...character }: CharacterCardProps) => {

  return (
    <div className="character-card" onClick={onClick}>
      <div className="character-card-content">
        <p className="character-name">{character.name}</p>
        <p className="character-alias">{character.alias}</p>
      </div>
      <div className="character-card-image">
        {character.image ? (
          <img src={character.image} alt={character.name} />
        ) : (
          <img src="https://placehold.co/100" alt="No image" />
        )}
      </div>
    </div>
  )
}

export default CharacterCard