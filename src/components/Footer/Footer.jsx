export default function Footer({ handlePrev, handleNext, page, pages }) {
    return (
        <footer className="w-full flex flex-shrink-0 items-center justify-center p-6 bg-white border-t border-gray-200">
            <div className="flex flex-row items-center gap-3">
                {/* Botón Anterior */}
                <button
                    onClick={handlePrev}
                    disabled={page === 1}
                    className={`flex items-center justify-center w-12 h-12 rounded-xl transition-colors ${
                        page === 1 
                        ? 'bg-slate-300 text-white cursor-not-allowed' 
                        : 'bg-white border border-gray-200 text-gray-400 hover:bg-gray-50'
                    }`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>

                {/* Página Actual (Resaltada) */}
                <button className="flex items-center justify-center w-12 h-12 rounded-xl bg-white border-2 border-[#4A3AFF] text-[#4A3AFF] font-bold text-xl">
                    {page}
                </button>

                {/* Página Siguiente (si existe) */}
                {page < pages && (
                    <button onClick={handleNext} className="flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-gray-200 text-slate-800 font-bold text-xl hover:bg-gray-50 transition-colors">
                        {page + 1}
                    </button>
                )}

                {/* Puntos suspensivos (si estamos lejos del final) */}
                {page < pages - 2 && (
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-gray-200 text-slate-800 font-bold text-xl">
                        ...
                    </div>
                )}

                {/* Última página (solo si no es la siguiente) */}
                {page < pages - 1 && (
                    <button className="flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-gray-200 text-slate-800 font-bold text-xl hover:bg-gray-50 transition-colors">
                        {pages}
                    </button>
                )}

                {/* Botón Siguiente */}
                <button
                    onClick={handleNext}
                    disabled={page === pages}
                    className={`flex items-center justify-center w-12 h-12 rounded-xl transition-colors ${
                        page === pages 
                        ? 'bg-slate-300 text-white cursor-not-allowed' 
                        : 'bg-white border border-gray-200 text-gray-400 hover:bg-gray-50'
                    }`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>
            </div>
        </footer>
    )
}