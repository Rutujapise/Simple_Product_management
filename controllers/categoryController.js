const categories = require('../data/categories');

// Get all categories
const getAllCategories = (req, res) => {
    res.status(200).send({ categories, success: true });
};

// Get category by ID
const getCategoryById = (req, res) => {
    const ID = parseInt(req.params.id);
    const index = categories.findIndex((c) => c.id == ID);

    if (index === -1) {
        return res.status(400).send({ msg: "Category not Found", success: false });
    } else {
        const category = categories.find((c) => c.id == ID);
        res.status(200).send({ category: category, success: true });
    }
};


// Create a new category
const createCategory = (req, res) => {
    const newCat = {
        id: categories.length + 1,
        name: req.body.name,
    };

    categories.push(newCat);
    res.status(201).send({ msg: "Category created successfully", success: true });
};

// Update Category
const updateCategory = (req, res) => {
    const ID = parseInt(req.params.id);
    const index = categories.findIndex((c) => c.id == ID);

    if (index == -1) {
        return res.status(400).send({ msg: "Category not Found", success: false });
    }

    categories[index] = {
        ...categories[index],
        name: req.body.name || categories[index].name
    };

    res.status(200).send({ msg: "Category updated successfully",  success: true });
};

// Delete Category
const deleteCategory = (req, res) => {
    const ID = parseInt(req.params.id);
    const index = categories.findIndex((c) => c.id == ID);

    if (index == -1) {
        return res.status(400).send({ msg: "Category not Found", success: false });
    }

    const deletedCategory = categories.splice(index, 1);
    res.status(200).send({ msg: "Category deleted successfully",  success: true });
};


module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
