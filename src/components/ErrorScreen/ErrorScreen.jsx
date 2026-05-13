export default function ErrorScreen({ error }) {

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <span className='text-2xl font-bold text-red-500 animate-pulse'>Oh no, algo salió mal</span>
            <span className='text-xl font-bold text-red-500 animate-pulse'>{error.message}</span>
            <img src="/evil_morty.webp" alt="evil morty" className="w-96 h-96 object-fit mt-4" />


            <button
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer transition-colors"
                onClick={() => window.location.reload()}>
                Reiniciar juego
            </button>
        </div>
    )
}