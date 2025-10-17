const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');

// Dummy user credentials
const users = {
    "user1@gmail.com": "password1",
    "user2@gmail.com": "password2",
};

// Enriched user data (with detail)
const user = [
    {
        id: 0,
        name: "Prabowo Subianto",
        age: 25,
        email: "presidenr1@gmail.com",
        address: "Jl. Sindang Sari No. 3, Tangerang",
        createdAt: "27-Sept-2023"
    },
    {
        id: 1,
        name: "Raka Buming Gonjang Ganjing",
        age: 30,
        email: "rakabgg@gmail.com",
        address: "Jl. Sudirman No.2, Tangerang",
        createdAt: "28-Apr-2023"
    }
];

// Enriched product data (with detail)
const product = [
    {
        id: 0,
        name: "Baju Bahlil Scammer",
        brand: "Tshirt",
        price: 98000,
        stock: 10,
        description: "Baju Bahlil dengan desain keren dan bahan berkualitas tinggi",
        createdAt: "04-Nov-2021"
    },
    {
        id: 1,
        name: "Jacket Republik Kandang Babi",
        brand: "Biimzxz",
        price: 150000,
        stock: 50,
        description: "Jacket Republik Kandang Babi dengan desain stylish dan bahan berkualitas tinggi",
        createdAt: "05-Jun-2023"
    }
];

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Login endpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const userPassword = users[email];

    if (userPassword === password) {
        return res.status(200).json({
            token: generateSecureRandomString(100),
            user,
            product
        });
    }

    res.status(401).json({ message: "Email atau password anda salah" });
});

// Get user detail by ID (index)
app.get('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id < 0 || id >= user.length) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user[id]);
});

// Get product detail by ID (index)
app.get('/product/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id < 0 || id >= product.length) {
        return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product[id]);
});

// Start server
app.listen(port, () => {
    console.log(`Express app listening at http://localhost:${port}`);
});

// Token generator
function generateSecureRandomString(length) {
    return crypto.randomBytes(Math.ceil(length / 2))
        .toString('hex')
        .slice(0, length);
}
