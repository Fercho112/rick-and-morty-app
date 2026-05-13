import CharacterCard from "../CharacterCard/CharacterCard";
import { useAppContext } from "../../context/AppContext";

export default function FavoriteList() {
    const { favorites } = useAppContext();

    if (favorites.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center mt-20 text-center gap-2">
                <span className="text-4xl font-bold text-indigo-900">¡Aww, geez!</span>
                <span className="text-lg font-medium text-indigo-600">Tu lista de favoritos está más vacía que los logros de Jerry.</span>
                <img src="/pepinillo.jpeg" alt="pepinillo" className="w-96 h-96 object-contain mt-4" />
            </div>
        )
    }

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {favorites.map((character) => (

                    <CharacterCard
                        key={character.id}
                        character={character}
                    />
                ))}
            </div>
        </>
    )
}