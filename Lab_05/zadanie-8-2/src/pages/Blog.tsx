import { Link } from 'react-router-dom';
import { getArticles } from '../utils/storage';

function Blog() {
    const articles = getArticles();

    return (
        <section>
            <div className="page-header">
                <div>
                    <h1>Artykuły na blogu</h1>
                    <p className="muted">Kliknij wybrany tytuł, aby przeczytać pełną treść.</p>
                </div>
                <Link to="/dodaj" className="btn btn-primary">
                    + Nowy wpis
                </Link>
            </div>

            {articles.length === 0 ? (
                <div className="card empty-state">
                    <p>Brak artykułów. Dodaj pierwszy wpis, aby rozpocząć!</p>
                    <Link to="/dodaj" className="btn btn-primary">
                        Dodaj artykuł
                    </Link>
                </div>
            ) : (
                <div className="articles-grid">
                    {articles.map((article) => (
                        <article key={article.id} className="card article-card">
                            <div className="article-meta">
                                <span>#{article.id}</span>
                                <span>{article.createdAt}</span>
                            </div>
                            <h2>
                                <Link to={`/article/${article.id}`} className="article-title-link">
                                    {article.title}
                                </Link>
                            </h2>
                            <p className="article-excerpt">
                                {article.content.length > 130
                                    ? `${article.content.slice(0, 130)}...`
                                    : article.content}
                            </p>
                            <Link to={`/article/${article.id}`} className="read-more">
                                Czytaj artykuł →
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Blog;