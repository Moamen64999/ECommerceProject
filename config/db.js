const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ نجحنا! تم الاتصال بـ MongoDB");
    } catch (err) {
    console.error("❌ تفاصيل الخطأ:", err);
    process.exit(1);
}
    };

module.exports = connectDB;