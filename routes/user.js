const express = require("express");
const router = express.Router();
const User = require("../models/User.js");
const passport = require("passport");

const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.redirect("/login");
    }
    next();
};

router.get("/profile/edit", isLoggedIn, (req, res) => {
    res.render("users/profile.ejs");
});

router.put("/profile/edit", isLoggedIn, async (req, res) => {
    try {
        let { name, phone, profession, state, country, idProof } = req.body;
        await User.findByIdAndUpdate(req.user._id, {
            name, phone, profession, state, country, idProof
        });
        res.redirect("/listings");
    } catch (e) {
        console.log(e);
        res.redirect("/profile/edit");
    }
});

router.get("/register", (req, res) => {
    res.render("users/register.ejs");
});

router.post("/register", async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const role = email === "chandantg01@gmail.com" ? "admin" : "user";
        const newUser = new User({ email, username, role });
        const registeredUser = await User.register(newUser, password);
        res.redirect("/login");
    } catch (e) {
        console.log(e);
        res.redirect("/register");
    }
});

router.get("/login", (req, res) => {
    res.render("users/login.ejs");
});

router.post("/login", passport.authenticate("local", {
    failureRedirect: "/login"
}), (req, res) => {
    res.redirect("/profile/edit");
});

router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.session.destroy((err) => {
            if (err) return next(err);
            res.clearCookie('connect.sid'); // Clear the session cookie explicitly
            res.redirect("/login");
        });
    });
});

module.exports = router;
