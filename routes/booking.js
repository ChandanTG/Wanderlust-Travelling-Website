const express = require("express");
const router = express.Router({ mergeParams: true });
const Booking = require("../models/booking.js");
const Listing = require("../models/listing.js");

// Make a booking
router.post("/", async (req, res) => {
    try {
        const { id } = req.params;
        const { startDate, endDate, totalPrice } = req.body;

        // Logged in user verification
        if (!req.isAuthenticated || !req.isAuthenticated()) {
            return res.redirect("/login");
        }
        if (!req.user.name || !req.user.phone) {
            return res.redirect("/profile");
        }

        const listing = await Listing.findById(id);
        if (!listing) {
            return res.redirect("/listings");
        }

        const booking = new Booking({
            listing: listing._id,
            user: req.user._id,
            startDate,
            endDate,
            totalPrice
        });

        await booking.save();
        res.redirect(`/listings/${id}`);
    } catch (e) {
        console.log(e);
        res.redirect(`/listings/${req.params.id}`);
    }
});

module.exports = router;
