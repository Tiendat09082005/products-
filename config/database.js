const mongoose = require("mongoose");

module.exports.connect = async () => {
    try {
        await mongoose.connect(process.env.MONG_URL);
        console.log("connect thành công");
    } catch (error) {
        console.log("Connect error");
    }
}