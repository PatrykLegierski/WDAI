const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3002;
const BOOKS_SERVICE_URL = 'http://localhost:3001/api/books';
const JWT_SECRET = 'super_tajny_klucz_jwt_lab4'; //todo To nie powinno byc w kodzie (W folderze Lab4 zrob env.)

app.use(express.json());

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './orders.sqlite',
    logging: false
});

const Order = sequelize.define('Order', {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    bookId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'orders'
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


const checkBookExists = async (bookId) => {
    const response = await fetch(`${BOOKS_SERVICE_URL}/${bookId}`);
    return response.ok;
};

app.get('/api/orders/:userId', async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.params.userId }
        });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas pobierania zamówień' });
    }
});

app.post('/api/orders', authenticateToken, async (req, res) => {
    try {
        const { userId, bookId, quantity } = req.body;

        if (!userId || !bookId || !quantity || quantity <= 0) {
            return res.status(400).json({ error: 'Podaj poprawne userId, bookId oraz quantity (> 0)' });
        }

        if (Number(userId) !== req.user.userId) {
            return res.status(403).json({error: 'Nie mozna utworzyc zamowien dla innego uzytkownika'})
        }

        let bookExists;
        try {
            bookExists = await checkBookExists(bookId);
        } catch (fetchError) {
            return res.status(503).json({ error: 'Serwis książek (port 3001) jest niedostępny' });
        }

        if (!bookExists) {
            return res.status(404).json({ error: `Książka o ID ${bookId} nie istnieje` });
        }

        const newOrder = await Order.create({ userId, bookId, quantity });
        res.status(201).json({ id: newOrder.id });
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas tworzenia zamówienia' });
    }
});

app.delete('/api/orders/:orderId', authenticateToken, async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.orderId);
        if (!order) {
            return res.status(404).json({ error: 'Zamówienie nie zostało znalezione' });
        }

        await order.destroy();
        res.status(200).json({ message: 'Zamówienie zostało usunięte' });
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas usuwania zamówienia' });
    }
});

app.patch('/api/orders/:orderId', authenticateToken, async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.orderId);
        if (!order) {
            return res.status(404).json({ error: 'Zamówienie nie zostało znalezione' });
        }

        const { quantity, bookId } = req.body;

        if (quantity !== undefined) {
            if (quantity <= 0) {
                return res.status(400).json({ error: 'Ilość (quantity) musi być większa od 0' });
            }
            order.quantity = quantity;
        }

        if (bookId !== undefined) {
            let bookExists;
            try {
                bookExists = await checkBookExists(bookId);
            } catch (fetchError) {
                return res.status(503).json({ error: 'Serwis książek (port 3001) jest niedostępny' });
            }

            if (!bookExists) {
                return res.status(404).json({ error: `Książka o ID ${bookId} nie istnieje` });
            }
            order.bookId = bookId;
        }

        await order.save();
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ error: 'Błąd podczas aktualizacji zamówienia' });
    }
});

sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Orders service działa na porcie ${PORT}`);
    });
});