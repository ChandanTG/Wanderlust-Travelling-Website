const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

async function test() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
    console.log("Connected");

    const testData = {
        title: "Test Listing",
        description: "Test Description",
        price: 100,
        location: "Test Location",
        country: "Test Country",
        image: { url: "" } // Empty URL as if from form
    };

    const newListing = new Listing(testData);
    console.log("New Listing before save:", newListing.image);

    // Also test with omitted image
    const testData2 = {
        title: "Test Listing 2",
        description: "Test Description 2",
        price: 200,
        location: "Test Location 2",
        country: "Test Country 2"
    };
    const newListing2 = new Listing(testData2);
    console.log("New Listing 2 (omitted image) before save:", newListing2.image);

    await mongoose.disconnect();
}

test();
