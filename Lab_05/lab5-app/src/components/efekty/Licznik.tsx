import { useState, useEffect } from 'react';

function Licznik() {
    const [licznik, setLicznik] = useState<number>(0);

    useEffect(() => {
        console.log('Hello world');
    }, []);

    useEffect(() => {
        if (licznik > 0) {
            console.log(`Licznik zwiększył się do ${licznik}`);
        }
    }, [licznik]);

    const dodaj = () => {
        setLicznik((prev) => prev + 1);
    };

    return (
        <div>
            <h3>Licznik z useEffect (Zadanie 6.1)</h3>
            <div>{licznik}</div>
            <button onClick={dodaj}>Dodaj</button>
        </div>
    );
}

export default Licznik;