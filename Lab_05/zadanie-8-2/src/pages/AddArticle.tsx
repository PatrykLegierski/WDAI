import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addArticle } from '../utils/storage';

function AddArticle() {
    const [title, setTitle] = useState<string>('');
    const [content, setContent] = useState<string>('');
    const [error, setError] = useState<string>('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            setError('Wypełnij zarówno tytuł, jak i treść artykułu.');
            return;
        }

        addArticle(title, content);
        navigate('/blog');
    };

    return (
        <section className="card form-card">
            <h1>Dodaj nowy artykuł</h1>
            <p className="muted">Wpis zostanie zapisany w localStorage i pojawi się na liście bloga.</p>

            <form onSubmit={handleSubmit} className="article-form">
                <div className="form-group">
                    <label htmlFor="title">Tytuł artykułu</label>
                    <input
                        id="title"
                        type="text"
                        placeholder="np. Wprowadzenie do hooków w React"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="content">Treść</label>
                    <textarea
                        id="content"
                        rows={7}
                        placeholder="Napisz treść swojego artykułu..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>

                {error && <div className="form-error">{error}</div>}

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        DODAJ
                    </button>
                </div>
            </form>
        </section>
    );
}

export default AddArticle;