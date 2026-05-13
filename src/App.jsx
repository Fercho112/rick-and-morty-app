import './index.css'
import { useState } from 'react'
import { useCharacter } from './hooks/useCharacter'
import Header from './components/Header/Header'
import CharacterGrid from './components/CharacterGrid/CharacterGrid'
import FavoritesList from './components/FavoriteList/FavoriteList'
import Footer from './components/Footer/Footer'
import LoadingScreen from './components/LoadingScreen/LoadingScreen'
import ErrorScreen from './components/ErrorScreen/ErrorScreen'

function App() {

  const [showFavorites, setShowFavorites] = useState(false);
  const [page, setPage] = useState(1);
  const { characters, loading, error, info } = useCharacter(page);

  if (loading) {
    return <LoadingScreen />
  }

  if (error) {
    return (
      <>
        <ErrorScreen error={error} />
      </>
    )
  }

  const handleNext = () => {
    if (page < info.pages) {
      setPage(page + 1);

    }
  }

  const handlePrev = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  return (
    <>
      <div className="w-full h-screen flex flex-col overflow-hidden">
        <Header
          onToggleFavorites={() => setShowFavorites(prev => !prev)}
          isFavorites={showFavorites}
        />

        <main className="flex-1 overflow-y-auto pb-8">
          {showFavorites
            ? <FavoritesList />
            : <CharacterGrid characters={characters} />
          }
        </main>

        {!showFavorites && (
          <Footer
            handlePrev={handlePrev}
            handleNext={handleNext}
            page={page}
            pages={info?.pages}
          />
        )}
      </div>
    </>
  )
}

export default App
