import { createContext, useState, useContext } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
    const [favorites, setFavorites] = useState([]);
    const [selectedCharacter, setSelectedCharacter] = useState(null);

    const addFavorite = (character) => {
        setFavorites(prev => [...prev, character]);
    };

    const removeFavorite = (characterId) => {
        setFavorites(prev => prev.filter(character => character.id !== characterId));
    };

    const isFavorite = (characterId) => {
        return favorites.some(character => character.id === characterId);
    };

    return (
        <AppContext.Provider value={{
            favorites,
            selectedCharacter,
            setSelectedCharacter,
            addFavorite,
            removeFavorite,
            isFavorite,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export const useAppContext = () => useContext(AppContext);