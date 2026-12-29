import { useState, useEffect } from 'react';

function Tytul() {
    const [tytul, setTytul] = useState<string>('');

    useEffect(() => {
        document.title = tytul || 'Lab 5 - React';
    }, [tytul]);

    return (
        <div>
            <h3>Tytuł strony (Zadanie 6.2)</h3>
            <input
                type="text"
                value={tytul}
                onChange={(e) => setTytul(e.target.value)}
                placeholder="Wpisz nowy tytuł karty..."
            />
        </div>
    );
}

export default Tytul;