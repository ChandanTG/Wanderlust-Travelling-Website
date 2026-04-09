const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default
    || require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: "user"
    },
    name: {
        type: String
    },
    phone: {
        type: String
    },
    profession: {
        type: String
    },
    state: {
        type: String
    },
    country: {
        type: String
    },
    idProof: {
        type: String
    }
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);