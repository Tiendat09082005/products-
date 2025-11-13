const Product = require("../../models/products.models");

// [GET] /products 
module.exports.index = async (req, res) => {
  try {
    const products = await Product.find({
      status : "active",
      deleted: false
    }).sort({position : "desc"});

    const newProducts = products.map(item =>{
      item.priceNew = (item.price*(100-item.discountPercentage)/100).toFixed(0);
      return item;
    })

    res.render("client/pages/products/index", {
      pageTitle: "Danh sách sản phẩm",
      products : newProducts
    });
  } catch (error) {
    console.error("Lỗi khi lấy dữ liệu từ MongoDB:", error);
    res.status(500).send("Lỗi máy chủ nội bộ.");
  }
};

//[GET] /product/:slug
module.exports.detail = async (req,res) =>{
    try {
        const find = { 
        deleted : false,
        slug : req.params.slug,
        status : "active"
    }
        const product = await Product.findOne(find);// hàm find trả về mảng  , finOne trả về 2 object
        res.render("client/pages/products/detail", {
            pageTitle: product.title,
            product : product
        });
    } catch (error) {
        // them dòng thông báo lỗi
        res.redirect(`/products`);
    }
}
