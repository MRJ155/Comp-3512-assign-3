
const express = require("express");
const { paintings } = require("./dataProvider");
const { sendError, sendResults, toInteger, parseYearRange } = require("./respond");

const router = express.Router();

function filterByNumericId(getField, label, singleResult = false) {
    return (req, res) => {
        const id = toInteger(req.params.id);
        if (id === null) {
            return sendError(res, 400, `${label} id must be a number (received "${req.params.id}")`);
        }
        const matchesId = p => getField(p) === id;
        const data = singleResult ? paintings.find(matchesId) : paintings.filter(matchesId);
        sendResults(res, data, `No painting found for ${label.toLowerCase()} id ${id}`);
    };
}

router.get("/paintings", (req, res) => {
    res.json(paintings);
});


router.get("/painting/gallery/:id", filterByNumericId(p => p.gallery.galleryID, "Gallery"));

router.get("/painting/artist/:id", filterByNumericId(p => p.artist.artistID, "Artist"));

router.get("/painting/year/:min/:max", (req, res) => {
    const range = parseYearRange(res, req.params.min, req.params.max);
    if (!range) return;

    const matches = paintings.filter(
        p => p.yearOfWork >= range.min && p.yearOfWork <= range.max
    );
    sendResults(res, matches, `No paintings found between ${range.min} and ${range.max}`);
});

router.get("/painting/title/:text", (req, res) => {
    const search = req.params.text.toLowerCase();
    const matches = paintings.filter(p => p.title.toLowerCase().includes(search));
    sendResults(res, matches, `No painting titles contain "${req.params.text}"`);
});

router.get("/painting/:id", filterByNumericId(p => p.paintingID, "Painting", true));

module.exports = router;
