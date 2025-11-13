const express = require('express');
require('dotenv').config();
const methodOverride = require('method-override');
const bodyParser = require('body-parser');
const flash = require("express-flash");
const cookieParser = require('cookie-parser');
const session = require('express-session');
const multer  = require('multer');

const database = require("./config/database.js");
database.connect();

const routeClient = require("./routes/client/index.route.js");
const routeAdmin = require("./routes/admin/index.route.js");
const systemConfig = require("./config/system.js")
const app = express()
const port = process.env.PORT;

app.use(methodOverride('_method'));

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({extended : false }));

// const port = 3000;
app.use(express.static(`${__dirname}/public`)); // lấy được các file tĩnh

app.set('views', `${__dirname}/views`); // lấy ra cái file trong thư mục views
app.set('view engine', 'pug');

// App locals 
app.locals.prefixAdmin = systemConfig.prefixAdmin; // đây lf biến toàn cục 
// có thể sử dụng trong tất cả file pug
// nếu muốn từ file js mà nhúng vào file pug phải làm cách này

// in ra thông báo 
app.use(cookieParser('dsadasd'));
app.use(session({ cookie: { maxAge: 60000 }}));
app.use(flash());
// end in ra thông bá<o></o>

// Routes
routeClient(app);
routeAdmin(app);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
