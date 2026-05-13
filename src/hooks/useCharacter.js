import { useState, useEffect } from "react";
import { fetchCharacters } from "../api/rickAndMorty";

export const useCharacter = (page, name = "") => {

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
                    const data = await fetchCharacters(page, name, controller.signal);
                    setCharacters(data.results);
                    setInfo(data.info);
                } catch (error) {
                    if (controller.signal.aborted) return;
                    if (error instanceof TypeError && error.message === "Failed to fetch") return;
                    setError(error);
                } finally {
                    setLoading(false);
                }
            };
            loadCharacters();
        }, 800)

        return () => {
            clearTimeout(timer);
            controller.abort();
        }
    }, [page, name]);

    return {
        characters,
        info,
        loading,
        error
    }

}