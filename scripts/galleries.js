
const express = require("express");
const { galleries } = require("./dataProvider");
const { sendResults, equalsIgnoreCase } = require("./respond");

const router = express.Router();

router.get("/galleries", (req, res) => {
    res.json(galleries);
});

router.get("/galleries/:country", (req, res) => {
    const matches = galleries.filter(g => equalsIgnoreCase(g.GalleryCountry, req.params.country));
    sendResults(res, matches, `No galleries found in country "${req.params.country}"`);
});

module.exports = router;
