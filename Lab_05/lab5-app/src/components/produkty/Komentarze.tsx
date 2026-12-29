import { useState, useEffect } from 'react';
import Komentarz from './Komentarz';
import type { KomentarzProps } from './Komentarz';

interface CommentsResponse {
    comments: KomentarzProps[];
    total: number;
    skip: number;
    limit: number;
}

function Komentarze() {
    const [komentarze, setKomentarze] = useState<KomentarzProps[]>([]);
    const [ladowanie, setLadowanie] = useState<boolean>(true);
    const [blad, setBlad] = useState<string>('');

    useEffect(() => {
        fetch('https://dummyjson.com/comments')
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`Błąd HTTP: ${res.status}`);
                }
                return res.json() as Promise<CommentsResponse>;
            })
            .then((data) => {
                setKomentarze(data.comments);
            })
            .catch((err: unknown) => {
                const komunikat = err instanceof Error ? err.message : 'Nieznany błąd pobierania';
                setBlad(komunikat);
            })
            .finally(() => {
                setLadowanie(false);
            });
    }, []);

    return (
        <div>
            <h3>Komentarze (Zadanie 7.1 i 7.2)</h3>
            {ladowanie && <div>Ładowanie komentarzy...</div>}
            {blad && <div style={{ color: 'red' }}>Nie udało się pobrać komentarzy: {blad}</div>}
            {komentarze.map((komentarz) => (
                <Komentarz
                    key={komentarz.id}
                    id={komentarz.id}
                    body={komentarz.body}
                    postId={komentarz.postId}
                    likes={komentarz.likes}
                    user={komentarz.user}
                />
            ))}
        </div>
    );
}

export default Komentarze;