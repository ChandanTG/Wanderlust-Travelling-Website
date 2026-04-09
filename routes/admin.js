const express = require("express");
const router = express.Router();
const Booking = require("../models/booking.js");
const Listing = require("../models/listing.js");
const User = require("../models/User.js");

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        return next();
    }
    return res.redirect("/");
};

router.get("/dashboard", isAdmin, async (req, res) => {
    try {
        const totalListings = await Listing.countDocuments();
        const totalBookings = await Booking.countDocuments();
        const totalUsers = await User.countDocuments();

        // Count how many people stayed by counting distinct users in bookings
        const bookings = await Booking.find().populate('user');

        res.render("admin/dashboard.ejs", { totalListings, totalBookings, totalUsers });
    } catch (e) {
        console.log(e);
        res.redirect("/");
    }
});

module.exports = router;
