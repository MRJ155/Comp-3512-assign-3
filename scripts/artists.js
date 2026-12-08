
const express = require("express");
const { artists } = require("./dataProvider");
const { sendResults, parseYearRange, equalsIgnoreCase, toInteger } = require("./respond");

const router = express.Router();

const fromCountry = country => artist => equalsIgnoreCase(artist.Nationality, country);

router.get("/artists", (req, res) => {
    res.json(artists);
});


router.get("/artists/year/:a/:b/:c", (req, res) => {
    const { a, b, c } = req.params;


    const countryFirst = toInteger(a) === null;
    const [country, minParam, maxParam] = countryFirst ? [a, b, c] : [c, a, b];

    const range = parseYearRange(res, minParam, maxParam);
    if (!range) return;


    const matches = artists
        .filter(fromCountry(country))
        .filter(artist => {
            const born = Number(artist.YearOfBirth);
            return born >= range.min && born <= range.max;
        });

    sendResults(
        res,
        matches,
        `No artists from "${country}" born between ${range.min} and ${range.max}`
    );
});

router.get("/artists/:country", (req, res) => {
    const matches = artists.filter(fromCountry(req.params.country));
    sendResults(res, matches, `No artists found from country "${req.params.country}"`);
});

module.exports = router;
