const Product = require("../../models/products.models");
const filterStatusHelper = require("../../helpers/filterStatus");
const searchHelper = require("../../helpers/search");
const paginationHelper = require("../../helpers/pagination");
const conFig = require("../../config/system");
// [GET] admin/products 
module.exports.index = async (req, res) => {
    // console.log(req.query.status);


    // Đoạn này đoạn bộ lọc 
    const filterStatus = filterStatusHelper(req.query);
    console.log(filterStatus);

    let find = {
        deleted: false
    };
    if (req.query.status) {
        find.status = req.query.status; // thêm 1 key vào đối tượng find
    }
    // end bộ lọc 


    // tìm kiếm theo tên chính xác
    const objectSearch = searchHelper(req.query);
    // console.log(objectSearch);

    if (objectSearch.regex) {
        find.title = objectSearch.regex;
    }
    // end tìm kiếm theo tên chính xác


    // phần phân trang 
    const countProduct = await Product.countDocuments(find); // đếm số sản phẩm trong database
    let objectPagination = paginationHelper(
        {
            limitItems: 4, // số lượng phần tử mỗi trang
            currentPage: 1 // số trang mặc định
        },
        req.query,
        countProduct
    );
    // end phần phân trang 
    const products = await Product.find(find).sort({ position: "desc" }).limit(objectPagination.limitItems).skip(objectPagination.skip);
    // console.log(products);
    res.render("admin/pages/products/index", {
        pageTitle: "Danh sách sản phẩm",
        products: products,
        filterStatus: filterStatus,
        keyword: objectSearch.keyword,
        pagination: objectPagination // đưa ra ngoài giao diện objectPagination
    });
}

//[PATCH] admin/products /change-status/:status/:id
module.exports.changeStatus = async (req, res) => {
    // console.log(req.params); // object chứa những route động 
    const status = req.params.status;
    const id = req.params.id;

    await Product.updateOne({ _id: id }, { status: status }); // update trạng thái của sản phẩm
    req.flash('thanhcong', 'Cập nhật trạng thái hoạt động sản phẩm thành công');
    res.redirect(req.get("referer")); // tự chuyển hướng về trang /admin/products
}

//[PATCH] admin/products/change-multi
module.exports.changeMulti = async (req, res) => {
    const type = req.body.type;
    const ids = req.body.ids.split(", ");
    switch (type) {
        case "active":
            await Product.updateMany({ _id: { $in: ids } }, { status: "active" });
            req.flash('thanhcong', 'Cập nhật trạng thái hoạt động sản phẩm thành công');
            break;
        case "inactive":
            await Product.updateMany({ _id: { $in: ids } }, { status: "inactive" });
            req.flash('thanhcong', 'Cập nhật trạng thái hoạt động sản phẩm thành công');
            break;
        case "delete-all":
            await Product.updateMany({ _id: { $in: ids } }, { deleted: true }, { deletedAt: new Date() });
            req.flash('thanhcong', 'Đã xóa sản phẩm  thành công ');
            break;
        case "change-position":
            for (const item of ids) {
                let [id, position] = item.split("-");
                position = parseInt(position);
                await Product.updateOne({ _id: id }, { position: position });
            }
            break;
        default:
            break;
    }
    res.redirect(req.get("referer"));
}

//[DELETE] admin/products/delete/:id
// Xóa cứng ( khong back lại đc)
module.exports.deleteItem = async (req, res) => {
    const id = req.params.id;
    await Product.deleteOne({ _id: id });
    req.flash('thanhcong', 'Đã xóa sản phẩm  thành công ');
    res.redirect(req.get("referer"));
}
// end xóa cứng 
// xóa mềm (cập nhật lại cái delete bằng true )
module.exports.deleteItem = async (req, res) => {
    const id = req.params.id;
    await Product.updateOne({ _id: id }, { deleted: true }, { deletedAt: new Date() });
    req.flash('thanhcong', 'Đã xóa sản phẩm  thành công ');
    res.redirect(req.get("referer"));
}   
//end xóa mềm a(tự làm thêm chức năng lấy lại dữ liệu khi xóa mềm bằng cách
// tạo thêm 1 route in ra những sản phẩm deleted : true , rồi thêm nút khôi phục vào)


// [GET] //admin/products/create
// Create products
module.exports.create = async (req,res) =>{
    res.render("admin/pages/products/create", {
        pageTitle: "Thêm mới sản phẩm"
    });
}
// end Create products


// [POST] //admin/products/createPost
module.exports.createPost = async (req,res) =>{
    // console.log(req.body); // lấy được nội dung của thẻ form gửi lên , các thuộc tính 
    req.body.price = parseInt(req.body.price); // ép lại kiểu cho dữ liệu
    req.body.discountPercentage = parseInt(req.body.discountPercentage); // ép lại kiểu cho dữ liệu
    req.body.stock = parseInt(req.body.stock); // ép lại kiểu cho dữ liệu
    if(req.body.position == ""){
        const coutProducts = await Product.countDocuments();
        req.body.position = coutProducts + 1;
        // console.log(req.body.position);
    }else{
        req.body.position = parseInt(req.body.position);
    }
    if(req.file){
        req.body.thumbnail = `/upload/${req.file.filename}`;
    }
    const product = new Product(req.body); // tạo bên model 1 sản phẩm mới với các thuộc tính dã có trong req.body từ form gửi lên
    await product.save(); // lưu vào CSDL 
    res.redirect(`${conFig.prefixAdmin}/products`);
}

// [GET] admin/product/edit/:id 
module.exports.edit = async (req,res) =>{
    try {
        const find = { 
        deleted : false,
        _id : req.params.id
    }
        const product = await Product.findOne(find);// hàm find trả về mảng  , finOne trả về 2 object
        res.render("admin/pages/products/edit", {
            pageTitle: "Chỉnh sửa sản phẩm",
            product : product
        });
    } catch (error) {
        // them dòng thông báo lỗi
        res.redirect(`${conFig.prefixAdmin}/products`);
    }
}

// [PATCH] admin/product/edit/:id 
module.exports.editPatch = async (req,res) =>{
    req.body.price = parseInt(req.body.price); // ép lại kiểu cho dữ liệu
    req.body.discountPercentage = parseInt(req.body.discountPercentage); // ép lại kiểu cho dữ liệu
    req.body.stock = parseInt(req.body.stock); // ép lại kiểu cho dữ liệu
    req.body.position = parseInt(req.body.position);
    if(req.file){
        req.body.thumbnail = `/upload/${req.file.filename}`;
    }
    try {
        await Product.updateOne({_id : req.params.id} , req.body);
        req.flash('thanhcong', 'Đã xóa sản phẩm  thành công ');
    } catch (error) {
        
    }
    res.redirect(`${conFig.prefixAdmin}/products`);
}

// [GET] admin/product/detail/:id 
module.exports.detail = async (req,res) =>{
    try {
        const find = { 
        deleted : false,
        _id : req.params.id
    }
        const product = await Product.findOne(find);// hàm find trả về mảng  , finOne trả về 2 object
        res.render("admin/pages/products/detail", {
            pageTitle: product.title,
            product : product
        });
    } catch (error) {
        // them dòng thông báo lỗi
        res.redirect(`${conFig.prefixAdmin}/products`);
    }
}