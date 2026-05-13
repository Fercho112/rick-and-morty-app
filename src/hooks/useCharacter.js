import { useState, useEffect } from "react";
import { fetchCharacters } from "../api/rickAndMorty";

export const useCharacter = (page) => {

    const [characters, setCharacters] = useState([]);
    const [info, setInfo] = useState(null)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const timer = setTimeout(() => {
            const loadCharacters = async () => {
                setLoading(true);
                setError(null);
                try {
                    const data = await fetchCharacters(page, controller.signal);
                    setCharacters(data.results);
                    setInfo(data.info);
                } catch (error) {
                    if (error.name === 'AbortError') {
                        setError(error);
                    }
                } finally {
                    setLoading(false);
                }
            };
            loadCharacters();
        }, 500)

        return () => {
            clearTimeout(timer);
            controller.abort();
        }
    }, [page]);

    return {
        characters,
        info,
        loading,
        error
    }

}