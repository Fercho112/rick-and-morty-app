
const API_RICK_AND_MORTY = "https://rickandmortyapi.com/api/character";

export const fetchCharacters = async (page = 1, signal) => {


    const response = await fetch(`${API_RICK_AND_MORTY}?page=${page}`, { signal });
    if (!response.ok) {
        throw new Error("Error al obtener los personajes")
    }
    const data = await response.json()
    return data;


}
