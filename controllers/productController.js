let products = require("../data/product");
const categories = require('../data/categories');

// Get all products
const getAllProducts = (req, res) => {
    res.status(200).send({ products, success: true });
};

// Get product by ID
const getProductById = (req, res) => {
    const ID = parseInt(req.params.id); // match lowercase :id
    const product = products.find((p) => p.id == ID);

    if (!product) {
        return res.status(400).send({ msg: "Product not Found", success: false });
    }
    res.status(200).send({ product, success: true });
};

// Create a new product
const createProduct = (req, res) => {
    const cat = categories.find(c => c.id == req.body.categoryID);

    if (!cat) {
        return res.status(400).send({ msg: "Category not found", success: false });
    }

    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        stock: req.body.quantity,
        categoryID: cat.id
    };

    products.push(newProduct);
    res.status(201).send({ msg: "Product created successfully",  success: true });
};

// Update Product
const updateProduct = (req, res) => {
    const ID = parseInt(req.params.id);
    const index = products.findIndex((p) => p.id == ID);

    if (index === -1) {
        return res.status(400).send({ msg: "Product not Found", success: false });
    }

    // update product
    products[index] = {
        ...products[index],
        name: req.body.name || products[index].name,
        description: req.body.description || products[index].description,
        
    };

    res.status(200).send({ msg: "Product updated successfully", success: true });
};

// Delete Product
const deleteProduct = (req, res) => {
    const ID = parseInt(req.params.id);
    const index = products.findIndex((p) => p.id == ID);

    if (index == -1) {
        return res.status(400).send({ msg: "Product not Found", success: false });
    }

    const deletedProduct = products.splice(index, 1);
    res.status(200).send({ msg: "Product deleted successfully",  success: true });
};


module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
