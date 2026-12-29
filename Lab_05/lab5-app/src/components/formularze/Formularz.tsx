import { useState } from 'react';

function Formularz() {
    const [tekst, setTekst] = useState<string>('');

    return (
        <div>
            <h3>Formularz (Zadanie 3.1)</h3>
            <input
                type="text"
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
                placeholder="Wpisz coś..."
            />
            <div>{tekst}</div>
        </div>
    );
}

export default Formularz;