import CharacterCard from "../CharacterCard/CharacterCard";

export default function CharacterGrid({ characters }) {
    if (characters.length === 0) {
        return (
            <div className="w-full h-max flex flex-col items-center justify-center gap-10 ">
                <span className="text-3xl font-bold text-green-500">No se encontraron personajes</span>
                <img src="/squanchy.webp" alt="squanchy" className="w-56 h-56 object-contain mt-4" />
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {characters.map((character) => (
                <CharacterCard
                    key={character.id}
                    character={character}
                />
            ))}
        </div>
    )
}