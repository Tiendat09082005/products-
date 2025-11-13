const productsRouters = require("./products.route");
const HomeRouters = require("./home.route");

module.exports = (app) =>{
    app.use("/",HomeRouters)
    app.use("/product",productsRouters)
}