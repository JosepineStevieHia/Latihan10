const express = require('express');
const app = express();
const port = 8001;
require('dotenv').config();

// HARUS DI ATAS ROUTES !!!
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const productRoutes = require('./routes/products.routes');

// Routes
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// HARUS SETELAH express.json()
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
