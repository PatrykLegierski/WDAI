import { useState } from 'react';
import type { Student } from './Studenci';

interface DodawanieProps {
    dodajStudenta: (nowyStudent: Student) => void;
}

function Dodawanie({ dodajStudenta }: DodawanieProps) {
    const [imie, setImie] = useState<string>('');
    const [nazwisko, setNazwisko] = useState<string>('');
    const [rocznik, setRocznik] = useState<string>('');
    const [blad, setBlad] = useState<string>('');

    const obsluzSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!imie.trim() || !nazwisko.trim() || !rocznik.trim()) {
            setBlad('Wszystkie pola muszą być wypełnione.');
            return;
        }

        const rocznikLiczba = Number(rocznik);
        if (isNaN(rocznikLiczba) || !Number.isInteger(rocznikLiczba) || rocznikLiczba <= 0) {
            setBlad('Rocznik musi być poprawną liczbą całkowitą.');
            return;
        }

        dodajStudenta({
            imie: imie.trim(),
            nazwisko: nazwisko.trim(),
            rocznik: rocznikLiczba
        });

        setImie('');
        setNazwisko('');
        setRocznik('');
        setBlad('');
    };

    return (
        <form onSubmit={obsluzSubmit} style={{ marginTop: '12px' }}>
            <h4>Dodaj studenta</h4>
            <div>
                <input
                    type="text"
                    placeholder="Imię"
                    value={imie}
                    onChange={(e) => setImie(e.target.value)}
                />
            </div>
            <div>
                <input
                    type="text"
                    placeholder="Nazwisko"
                    value={nazwisko}
                    onChange={(e) => setNazwisko(e.target.value)}
                />
            </div>
            <div>
                <input
                    type="text"
                    placeholder="Rocznik"
                    value={rocznik}
                    onChange={(e) => setRocznik(e.target.value)}
                />
            </div>
            {blad && <div style={{ color: 'red' }}>{blad}</div>}
            <button type="submit">Dodaj</button>
        </form>
    );
}

export default Dodawanie;