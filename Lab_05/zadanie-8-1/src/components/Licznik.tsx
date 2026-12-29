import { useState, useEffect } from 'react';

const STORAGE_KEY = 'licznik_zadanie_8_1';

function Licznik() {
    const [licznik, setLicznik] = useState<number>(() => {
        const zapisany = localStorage.getItem(STORAGE_KEY);
        if (zapisany !== null) {
            const liczba = Number(zapisany);
            if (!isNaN(liczba)) {
                return liczba;
            }
        }
        return 0;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, String(licznik));
    }, [licznik]);

    const dodaj = () => {
        setLicznik((prev) => prev + 1);
    };

    return (
        <div>
            <h3>Licznik z localStorage (Zadanie 8.1)</h3>
            <div>{licznik}</div>
            <button onClick={dodaj}>Dodaj</button>
        </div>
    );
}

export default Licznik;