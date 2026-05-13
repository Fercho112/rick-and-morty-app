

export default function Header({ onToggleFavorites, isFavorites }) {
    return (
        <section className="w-full h-fit  flex flex-col items-center justify-between gap-6 py-5">

            <div className='w-full h-fit flex flex-col justify-between items-center gap-2'>
                <span className='text-3xl font-bold'>
                    Wubba lubba dub dub!
                </span>
                {isFavorites ?
                    <>
                        <span className='text-xl font-bold'>
                            Mis favoritos
                        </span>
                    </>
                    :
                    <>
                        <span className='text-xl font-bold'>
                            Base de datos de personajes de Rick y Morty
                        </span>
                    </>
                }

            </div>

            <div className='w-full h-fit flex flex-row justify-between items-center'>
                <div className="flex items-center bg-gray-300 rounded-xl px-4 py-2 w-72">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-gray-400 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Buscar..."
                        className="bg-transparent outline-none w-full text-gray-700 placeholder-gray-500"
                    />
                </div>
                <div
                    onClick={() => onToggleFavorites()}
                    className={`flex items-center rounded-xl pl-4 pr-1 py-1 gap-3 cursor-pointer transition-colors
                        ${isFavorites ? "bg-red-100 hover:bg-red-200" : "bg-blue-100 hover:bg-blue-200"}`}
                >
                    <span className="text-gray-800 text-lg font-medium">{isFavorites ? 'Todos los personajes' : 'Mis favoritos'}</span>
                    <div className="bg-indigo-500 p-2 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>
            </div>

        </section>
    )
}