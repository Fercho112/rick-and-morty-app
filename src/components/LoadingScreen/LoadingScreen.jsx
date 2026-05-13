export default function LoadingScreen() {
    return (
        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <span className='text-2xl font-bold text-green-500 animate-pulse'>Calculando coordenadas de la dimensión C-137</span>
            <img src="/portal.gif" alt="portal" className="w-96 h-96 object-fit mt-4" />
        </div>
    )
}