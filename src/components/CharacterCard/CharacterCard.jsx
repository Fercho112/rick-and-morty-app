import { useAppContext } from "../../context/AppContext";

export default function CharacterCard({ character }) {
    const { isFavorite, addFavorite, removeFavorite, setSelectedCharacter } = useAppContext();
    const favorite = isFavorite(character.id);

    const handleFavorite = (event) => {
        event.stopPropagation();
        favorite ? removeFavorite(character.id) : addFavorite(character);
    }

    return (
        <div
            onClick={() => setSelectedCharacter(character)}
            className="bg-gray-300 rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-4 w-full cursor-pointer">
            <div className="w-full aspect-square relative">
                <img
                    src={character.image}
                    alt={character.name}
                    className="object-cover rounded-xl w-full h-full"
                />
            </div>
            <div className="w-full flex flex-row items-center justify-between px-1 pb-1 gap-2">
                <span className="text-xl font-bold text-gray-900 truncate">
                    {character.name}
                </span>
                <button
                    onClick={handleFavorite}
                    className="shrink-0 bg-slate-100 hover:bg-slate-200 transition-colors p-2.5 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-5 h-5 ${favorite ? "text-yellow-400" : "text-[#2B5B84]"}`}>
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    )
}