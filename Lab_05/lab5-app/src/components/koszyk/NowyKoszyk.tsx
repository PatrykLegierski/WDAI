import Produkt from './Produkt';

function NowyKoszyk() {
    const Produkty: string[] = ['Jabłko', 'Gruszka', 'Banan', 'Pomarańcza', 'Winogrono'];

    return (
        <div>
            <h3>Nowy Koszyk (Zadanie 1.2)</h3>
            {Produkty.map((produkt, index) => (
                <Produkt key={index} nazwa={produkt} />
            ))}
        </div>
    );
}

export default NowyKoszyk;