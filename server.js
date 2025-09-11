const express = require('express');
require('dotenv').config();

const productRoutes = require('./router/productRoutes');
const categoryRoutes = require('./router/categoryRoutes');


const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());

app.get('/', (req, res) => res.send('Hello World! 🚀'));

// Routes
app.use('/api/product', productRoutes);
app.use('/api/category', categoryRoutes);

// Start server
app.listen(port, () => console.log(`Server Started on port ${port}!`));


// http://localhost:7000/api/category/getAllCategories
// htp://localhost:7000/api/product/getAllProducts