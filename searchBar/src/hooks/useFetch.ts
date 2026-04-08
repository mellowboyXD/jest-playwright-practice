import { useEffect, useState } from "react";

export default function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;
        setLoading(true);

        if (url) {
            fetch(url)
                .then(res => {
                    if (!res.ok)
                        throw new Error(`Could not fetch from ${url}`)
                    return res.json();
                })
                .then(data => {
                    if (!ignore)
                        setData(data);
                })
                .catch(err => {
                    setData(null);
                    if (err instanceof Error)
                        setError(`Error: ${err.message}`);
                })
                .finally(() => setLoading(false));
        }

        return () => {
            ignore = true;
        };
    }, [url])

    return { data, loading, error };
}
