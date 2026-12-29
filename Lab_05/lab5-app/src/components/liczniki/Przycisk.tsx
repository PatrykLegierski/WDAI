interface PrzyciskProps {
    dodaj: () => void;
}

function Przycisk({ dodaj }: PrzyciskProps) {
    return (
        <button onClick={dodaj}>Dodaj</button>
    );
}

export default Przycisk;