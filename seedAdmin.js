const mongoose = require("mongoose");
const User = require("./models/User.js");

mongoose.connect("mongodb://127.0.0.1:27017/wanderlust").then(async () => {
    try {
        let admin = await User.findOne({ email: "chandantg01@gmail.com" });
        if (!admin) {
            const newUser = new User({ email: "chandantg01@gmail.com", username: "admin", role: "admin" });
            await User.register(newUser, "1234512345");
            console.log("Admin account created successfully!");
        } else {
            admin.role = "admin";
            // Also update password using passport if needed, but if the user just created we can try setPassword.
            await admin.setPassword('1234512345');
            await admin.save();
            console.log("Admin account updated successfully!");
        }
    } catch (e) {
        console.log("Error seeding admin: ", e);
    }
    process.exit();
});
