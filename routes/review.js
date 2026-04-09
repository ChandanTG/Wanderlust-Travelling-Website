const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const  Review = require("../models/review.js");
const Listing = require('../models/listing.js');



const validateReview = (req,res,next)=>{
     let {error} = reviewSchema.validate(req.body);
     if(error){  
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
     }else{
        next();
     }
};


const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.redirect("/login");
    }
    next();
};

const hasProfile = (req, res, next) => {
    if (!req.user || !req.user.name || !req.user.phone) {
        return res.redirect("/profile");
    }
    next();
};

const isAdmin = (req, res, next) => {
    if (req.isAuthenticated && req.isAuthenticated() && req.user.role === 'admin') {
        return next();
    }
    // redirect normally or give an error. We will just redirect to listings home
    return res.redirect("/");
};

//Reviews
//Post route for reviews

router.post("/", isLoggedIn, hasProfile, validateReview, wrapAsync(async (req,res)=>{
   let listing= await Listing.findById(req.params.id);
   let newReview = new Review(req.body.review);
   if (req.user) {
       newReview.author = req.user._id;
   }
 listing.reviews.push(newReview);
 await newReview.save();
 await listing.save();
res.redirect(`/listings/${listing._id}`);


}));
// Delete route for reviews
router.delete("/:reviewId", isAdmin,
     wrapAsync(async (req, res) => {
  let { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  res.redirect(`/listings/${id}`);  
}));

module.exports = router;
