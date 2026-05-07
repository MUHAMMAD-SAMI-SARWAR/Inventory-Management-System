const express = require('express');
const cors = require('cors'); // Naya tool: Connection allow karne ke liye
const app = express();

// Routes ko import kar rahay hain
const productRoutes = require('./routes/productRoutes');

// MIDDLEWARE
app.use(cors()); // Ye line backend ka darwaza frontend ke liye khol degi
app.use(express.json()); // JSON data samajhnay ke liye

// Root Route
app.get('/', (req, res) => {
    res.send("<h1>Inventory API is Running!</h1><p>Go to <b>/products</b> to see the items.</p>");
});

// Main Route Connection
app.use('/products', productRoutes);

// Server Setup
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`🚀 Server successfully connected on port no ${PORT}`);
    console.log(`🔗 Backend Link: http://localhost:4000/products`);
});