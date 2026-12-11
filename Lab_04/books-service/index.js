const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'super_tajny_klucz_jwt_lab4'; //todo Zmienne srodowkiskowe

app.use(express.json());

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './books.sqlite',
    logging: false
});

const Book = sequelize.define('Book', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    author: {
        type: DataTypes.STRING,
        allowNull: false
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'books'
});

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Brak tokenu autoryzacyjnego' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Nieprawidłowy lub wygasły token' });
        }
        req.user = user;
        next();
    });
};

app.get('/api/books', async (req, res) => {
    try {
        const books = await Book.findAll();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas pobierania książek' });
    }
});

app.get('/api/books/:bookId', async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.bookId);
        if (!book) {
            return res.status(404).json({ error: 'Książka nie została znaleziona' });
        }
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas pobierania książki' });
    }
});

app.post('/api/books', authenticateToken, async (req, res) => {
    try {
        const { title, author, year } = req.body;

        if (!title || !author || year === undefined) {
            return res.status(400).json({ error: 'Podaj title, author oraz year' });
        }

        const newBook = await Book.create({ title, author, year });
        res.status(201).json({ id: newBook.id });
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas dodawania książki' });
    }
});

app.delete('/api/books/:bookId', authenticateToken, async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.bookId);
        if (!book) {
            return res.status(404).json({ error: 'Książka nie została znaleziona' });
        }

        await book.destroy();
        res.status(200).json({ message: 'Książka została usunięta' });
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas usuwania książki' });
    }
});

sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Books service działa na porcie ${PORT}`);
    });
});