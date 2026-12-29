import { useState } from 'react';

function Haslo() {
    const [haslo, setHaslo] = useState<string>('');
    const [powtorzHaslo, setPowtorzHaslo] = useState<string>('');

    const pobierzWiadomosc = (): string => {
        if (!haslo && !powtorzHaslo) {
            return 'Proszę wprowadzić hasło';
        }
        if (haslo !== powtorzHaslo) {
            return 'Hasła nie są zgodne';
        }
        return '';
    };

    return (
        <div>
            <h3>Hasło (Zadanie 3.2)</h3>
            <div>
                <label>
                    Hasło:{' '}
                    <input
                        type="text"
                        value={haslo}
                        onChange={(e) => setHaslo(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label>
                    Powtórz Hasło:{' '}
                    <input
                        type="text"
                        value={powtorzHaslo}
                        onChange={(e) => setPowtorzHaslo(e.target.value)}
                    />
                </label>
            </div>
            <div>{pobierzWiadomosc()}</div>
        </div>
    );
}

export default Haslo;