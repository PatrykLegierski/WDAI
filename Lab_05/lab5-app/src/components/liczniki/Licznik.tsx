import { useState } from 'react';

function Licznik() {
    const [licznik, setLicznik] = useState<number>(0);

    const dodaj = () => {
        setLicznik(licznik + 1);
    };

    return (
        <div>
            <h3>Licznik (Zadanie 2.1)</h3>
            <div>{licznik}</div>
            <button onClick={dodaj}>Dodaj</button>
        </div>
    );
}

export default Licznik;