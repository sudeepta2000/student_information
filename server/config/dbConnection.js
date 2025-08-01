const mongoose = require('mongoose');
require('dotenv').config();

async function main() {
    await mongoose.connect(process.env.MONGO_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
}

main()
    .then(() => {
        console.log("MongoDB connection successful");
    })
    .catch(err => console.log("MongoDB connection error:", err));

exports.main = main;
