export interface Article {
    id: number;
    title: string;
    content: string;
    createdAt: string;
}

const STORAGE_KEY = 'blog_articles_lab5';

const STARTER_ARTICLES: Article[] = [
    {
        id: 1,
        title: 'Dlaczego React i TypeScript to świetne połączenie?',
        content:
            'TypeScript wykrywa literówki w nazwach propsów i błędne typy danych jeszcze zanim uruchomisz aplikację w przeglądarce.\n\nW połączeniu z komponentowym podejściem Reacta pozwala budować czytelny kod, który łatwo rozwijać i debugować nawet w większych projektach.',
        createdAt: '29.12.2026'
    },
    {
        id: 2,
        title: 'Jak działa localStorage w przeglądarce?',
        content:
            'localStorage przechowuje dane w formacie klucz–wartość wyłącznie jako napisy (string).\n\nAby zapisać w nim tablicę obiektów, zamieniamy ją na tekst za pomocą JSON.stringify(), a przy odczycie parsujemy z powrotem na tablicę przez JSON.parse().',
        createdAt: '29.12.2026'
    }
];

export function getArticles(): Article[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(STARTER_ARTICLES));
        return STARTER_ARTICLES;
    }

    try {
        return JSON.parse(raw) as Article[];
    } catch {
        return [];
    }
}

export function getArticleById(id: number): Article | undefined {
    return getArticles().find((article) => article.id === id);
}

export function addArticle(title: string, content: string): Article {
    const articles = getArticles();
    const nextId = articles.length > 0 ? Math.max(...articles.map((a) => a.id)) + 1 : 1;

    const newArticle: Article = {
        id: nextId,
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toLocaleDateString('pl-PL')
    };

    const updated = [newArticle, ...articles];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newArticle;
}