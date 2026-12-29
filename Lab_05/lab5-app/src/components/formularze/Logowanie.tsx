import { useState } from 'react';

function Logowanie() {
    const [nazwaUzytkownika, setNazwaUzytkownika] = useState<string>('');
    const [haslo, setHaslo] = useState<string>('');
    const [powtorzHaslo, setPowtorzHaslo] = useState<string>('');

    const czyKtorekolwiekPuste: boolean = !nazwaUzytkownika || !haslo || !powtorzHaslo;

    const obsluzLogowanie = () => {
        if (haslo !== powtorzHaslo) {
            alert('Hasła nie są zgodne');
        } else {
            alert('Zalogowano poprawnie');
        }
    };

    return (
        <div>
            <h3>Logowanie (Zadanie 3.3)</h3>
            <div>
                <label>
                    Nazwa użytkownika:{' '}
                    <input
                        type="text"
                        value={nazwaUzytkownika}
                        onChange={(e) => setNazwaUzytkownika(e.target.value)}
                    />
                </label>
            </div>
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
            <button onClick={obsluzLogowanie} disabled={czyKtorekolwiekPuste}>
                Logowanie
            </button>
        </div>
    );
}

export default Logowanie;