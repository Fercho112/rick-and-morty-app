import { useAppContext } from '../../context/AppContext';

export default function Modal() {
    const { selectedCharacter, setSelectedCharacter } = useAppContext();

    if (!selectedCharacter) return null;

    return (
        <div
            onClick={() => setSelectedCharacter(null)}
            className="fixed bg-gray-500/50 inset-0 z-50 flex items-center justify-center backdrop-blur-sm">

            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full mx-4 flex flex-col gap-8">
                <div className="flex justify-end">
                    <button
                        onClick={() => setSelectedCharacter(null)}
                        className="bg-red-200 hover:bg-red-300 transition-colors p-2.5 rounded-full flex items-center justify-center px-3 font-bold text-red-600"
                    >
                        CERRAR
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>
                <div className="w-full flex flex-col gap-5 items-center">
                    <img className="rounded-2xl border border-slate-100 shadow-sm"
                        src={selectedCharacter.image} alt={selectedCharacter.name} />
                    <h2 className="font-semibold text-2xl">{selectedCharacter.name}</h2>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                    <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                        <span className="font-bold">Estado:</span> {selectedCharacter.status}
                    </span>
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                        <span className="font-bold">Género:</span> {selectedCharacter.gender}
                    </span>
                    <span className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full">
                        <span className="font-bold">Especie:</span> {selectedCharacter.species}
                    </span>
                    <span className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                        <span className="font-bold">Origen:</span> {selectedCharacter.origin.name}
                    </span>
                    <span className="bg-pink-100 text-pink-800 text-sm font-medium px-3 py-1 rounded-full">
                        <span className="font-bold">Ubicación:</span> {selectedCharacter.location.name}
                    </span>
                </div>

            </div>
        </div>
    );
}

