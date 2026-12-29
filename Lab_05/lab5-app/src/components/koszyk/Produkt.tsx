interface ProduktProps {
    nazwa: string;
}

function Produkt({ nazwa }: ProduktProps) {
    return (
        <div>{nazwa}</div>
    );
}

export default Produkt;