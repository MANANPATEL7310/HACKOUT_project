const express = require('express');
const router = express.Router();
const Location = require('../models/Location');

// POST endpoint to fetch filtered locations
router.post('/filter', async (req, res) => {
    try {
        const filters = req.body; // e.g., { type: 'plant', status: 'active' }

        // Build query dynamically
        let query = {};
        if (filters.type) query.type = filters.type;
        if (filters.status) query.status = filters.status;

        const locations = await Location.find(query);

        if (locations.length === 0) {
            return res.status(404).json({ message: 'No data found' });
        }

        res.json(locations);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
