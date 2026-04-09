const mongoose = require("mongoose");
const User = require("./models/User.js");

mongoose.connect("mongodb://127.0.0.1:27017/wanderlust").then(async () => {
    try {
        // Find existing admin we made
        let admin = await User.findOne({ role: "admin", email: "chandantg01@gmail.com" });
        if (admin) {
            // Delete the old one to avoid passport mismatch
            await User.deleteOne({ _id: admin._id });
        }

        // Recreate with username as the email so passport allows login with the email directly
        const newUser = new User({
            email: "chandantg01@gmail.com",
            username: "chandantg01@gmail.com",
            role: "admin"
        });
        await User.register(newUser, "1234512345");
        console.log("Admin account fixed up to use Email as Username!");
    } catch (e) {
        console.log("Error seeding admin: ", e);
    }
    process.exit();
});
