import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="hero">
            <span className="badge">Lab 5 · React Router + LocalStorage</span>
            <h1>Witaj na DevBlogu</h1>
            <p className="hero-subtitle">
                Prosta, szybka przestrzeń do publikowania i czytania artykułów technicznych.
                Wszystkie wpisy zapisywane są lokalnie w Twojej przeglądarce.
            </p>
            <div className="hero-actions">
                <Link to="/blog" className="btn btn-primary">
                    Przejdź do bloga →
                </Link>
                <Link to="/dodaj" className="btn btn-secondary">
                    Napisz artykuł
                </Link>
            </div>
        </section>
    );
}

export default Home;