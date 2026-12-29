import Produkt from './Produkt';

function Koszyk() {
    return (
        <div>
            <h3>Koszyk (Zadanie 1.1)</h3>
            <Produkt nazwa="Jabłko" />
            <Produkt nazwa="Gruszka" />
            <Produkt nazwa="Banan" />
            <Produkt nazwa="Pomarańcza" />
            <Produkt nazwa="Winogrono" />
        </div>
    );
}

export default Koszyk;