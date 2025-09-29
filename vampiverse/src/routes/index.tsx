import { Routes, Route } from 'react-router-dom'
import CharacterList from '../pages/CharacterList/CharacterList'
import CharacterDisplay from '../pages/CharacterDisplay/CharacterDisplay'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<CharacterList />} />
      <Route path="/character/:id" element={<CharacterDisplay />} />
    </Routes>
  )
}

export default AppRoutes