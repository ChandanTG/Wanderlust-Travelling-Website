const Joi = require('joi');

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        price: Joi.number().required().min(0),
        location: Joi.string().required(),
        country: Joi.string().required(),
        image: Joi.object({
            url: Joi.string().allow("", null)
        }).allow(null, ""),
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required()
});

module.exports.bookingSchema = Joi.object({
    booking: Joi.object({
        checkIn: Joi.date().iso().min("now").required().messages({
            "date.min": "Check-in date must be today or in the future.",
        }),
        checkOut: Joi.date().iso().greater(Joi.ref("checkIn")).required().messages({
            "date.greater": "Check-out date must be after check-in date.",
        }),
        guests: Joi.number().integer().min(1).max(20).required(),
        phone: Joi.string()
            .pattern(/^[0-9+\-\s()]{7,15}$/)
            .required()
            .messages({ "string.pattern.base": "Please enter a valid phone number." }),
        specialRequests: Joi.string().allow("", null).max(500),
    }).required()
});
