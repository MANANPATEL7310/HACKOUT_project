const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
    name: String,
    type: String,       // e.g., type of asset
    status: String,     // optional filter
    coordinates: {      // latitude & longitude
        lat: Number,
        lng: Number
    }
});

module.exports = mongoose.model('Location', LocationSchema);
