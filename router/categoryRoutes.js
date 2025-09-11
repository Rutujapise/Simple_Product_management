const express=require('express')
const categoryController=require("../controllers/categoryController")

const router =express.Router()


router.get('/getAllCategories',categoryController.getAllCategories)
router.get('/getCategoryById/:id',categoryController.getCategoryById)
router.post('/createCategory',categoryController.createCategory)
router.put('/updateCategory/:id', categoryController.updateCategory);
router.delete('/deleteCategory/:id', categoryController.deleteCategory);




module.exports=router