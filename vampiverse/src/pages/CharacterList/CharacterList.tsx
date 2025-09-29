import './CharacterList.css'
import { useEffect, useState } from 'react'
import { supabase } from '../../services/supabase'
import CharacterCard from '../../components/CharacterCard/CharacterCard'
import { useNavigate } from 'react-router-dom'
import type { Character } from '../../services/types'

const CharacterList = () => {
  const [characters, setCharacters] = useState<Character[]>([])
  const [search, setSearch] = useState<string>('')
  const navigate = useNavigate()

  const fetchCharacters = async () => {
  
    const { data, error } = await supabase.from('characters').select('*')

    if (error) {
      console.error(error)
    }

    setCharacters(data as Character[])
  }
  
  useEffect(() => {
    fetchCharacters()
  }, [])
  
  return (
    <>
      <input type="text" placeholder="Buscar personaje" className="search-input" value={search} onChange={(e) => setSearch(e.target.value)}/>
      <div className="character-list">
        {characters.filter((character) => character.name.toLowerCase().includes(search.toLowerCase())).map((character) => (
          <CharacterCard key={character.id} {...character} onClick={() => navigate(`/character/${character.id}`)}/>
        ))}
      </div>
    </>
  )
}

export default CharacterList