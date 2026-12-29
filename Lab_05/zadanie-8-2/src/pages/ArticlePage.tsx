import { Link, useParams } from 'react-router-dom';
import { getArticleById } from '../utils/storage';

function ArticlePage() {
    const { id } = useParams<{ id: string }>();
    const article = id ? getArticleById(Number(id)) : undefined;

    if (!article) {
        return (
            <section className="card empty-state">
                <h1>Nie znaleziono artykułu</h1>
                <p className="muted">Artykuł o podanym identyfikatorze nie istnieje.</p>
                <Link to="/blog" className="btn btn-primary">
                    ← Wróć do listy artykułów
                </Link>
            </section>
        );
    }

    return (
        <article className="card article-full">
            <Link to="/blog" className="back-link">
                ← Wróć do bloga
            </Link>
            <div className="article-meta">
                <span>Artykuł #{article.id}</span>
                <span>Dodano: {article.createdAt}</span>
            </div>
            <h1>{article.title}</h1>
            <div className="article-content">{article.content}</div>
        </article>
    );
}

export default ArticlePage;