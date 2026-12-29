import { useState, useEffect } from 'react';

function Odliczanie() {
    const [licznik, setLicznik] = useState<number>(15);
    const [czyDziala, setCzyDziala] = useState<boolean>(false);

    const czyZakonczone = licznik <= 0;

    useEffect(() => {
        if (!czyDziala || czyZakonczone) {
            return;
        }

        const interval = setInterval(() => {
            setLicznik((prev) => {
                const nastepna = Number((prev - 0.1).toFixed(1));
                if (nastepna <= 0) {
                    setCzyDziala(false);
                    return 0;
                }
                return nastepna;
            });
        }, 100);

        return () => clearInterval(interval);
    }, [czyDziala, czyZakonczone]);

    const przelaczOdliczanie = () => {
        setCzyDziala((prev) => !prev);
    };

    const tekstPrzycisku = czyZakonczone
        ? 'Odliczanie zakończone'
        : czyDziala
            ? 'STOP'
            : 'START';

    return (
        <div>
            <h3>Odliczanie (Zadanie 6.3)</h3>
            <div>{licznik.toFixed(1)} sek</div>
            <button onClick={przelaczOdliczanie} disabled={czyZakonczone}>
                {tekstPrzycisku}
            </button>
        </div>
    );
}

export default Odliczanie;