import { useState } from 'react';
import Przycisk from './Przycisk';

function NowyLicznik() {
    const [licznik, setLicznik] = useState<number>(0);

    const dodaj = () => {
        setLicznik(licznik + 1);
    };

    return (
        <div>
            <h3>Nowy Licznik (Zadanie 2.2)</h3>
            <div>{licznik}</div>
            <Przycisk dodaj={dodaj} />
        </div>
    );
}

export default NowyLicznik;