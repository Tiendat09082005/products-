const express = require('express');
const router = express.Router();
const controller = require("../../controllers/admin/product.controller");
const storageMulter = require("../../helpers/storageMulter");
const multer  = require('multer');
const upload = multer({ storage : storageMulter() }) // dest : muốn lưu ảnh vào đâu 
const validate = require("../../validate/admin/products.validate")

router.get("/" , controller.index);
router.patch("/change-status/:status/:id" , controller.changeStatus);
router.patch("/change-multi" , controller.changeMulti);
router.delete("/delete/:id" , controller.deleteItem);
router.get("/create" , controller.create);
router.post(
    "/create" , 
    upload.single('thumbnail'),
    validate.createPost, // middleware 
    controller.createPost);
router.get("/edit/:id" , controller.edit);
router.patch(
    "/edit/:id" , 
    upload.single('thumbnail'),
    controller.editPatch);
router.get("/detail/:id" , controller.detail);
module.exports = router;