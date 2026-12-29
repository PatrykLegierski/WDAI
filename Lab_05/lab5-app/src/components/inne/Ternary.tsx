function Ternary() {
    const a: boolean = true;
    const b: boolean = false;

    return (
        <div>
            <h3>Ternary (Zadanie 4.1)</h3>
            <div>
                {a ? 'Stwierdzenie a jest prawdziwe' : 'Stwierdzenie a jest fałszywe'}
            </div>
            <div>
                {b ? 'Stwierdzenie b jest prawdziwe' : 'Stwierdzenie b jest fałszywe'}
            </div>
        </div>
    );
}

export default Ternary;