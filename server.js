
const express = require("express");

const paintingRoutes = require("./scripts/paintings");
const artistRoutes = require("./scripts/artists");
const galleryRoutes = require("./scripts/galleries");
const { sendError } = require("./scripts/respond");

const app = express();
const PORT = process.env.PORT || 8080;


app.use((req, res, next) => {
    if (req.query.pretty !== undefined && req.query.pretty !== "false") {
        res.json = body => res.type("json").send(JSON.stringify(body, null, 2));
    }
    next();
});

app.get("/", (req, res) => {
    res.json({
        message: "COMP 3512 Art API",
        endpoints: [
            "/api/paintings",
            "/api/painting/:id",
            "/api/painting/gallery/:id",
            "/api/painting/artist/:id",
            "/api/painting/year/:min/:max",
            "/api/painting/title/:text",
            "/api/artists",
            "/api/artists/:country",
            "/api/artists/year/:country/:min/:max",
            "/api/galleries",
            "/api/galleries/:country"
        ]
    });
});

app.use("/api", paintingRoutes);
app.use("/api", artistRoutes);
app.use("/api", galleryRoutes);


app.use((req, res) => {
    sendError(res, 404, `Route ${req.originalUrl} does not exist`);
});


app.use((err, req, res, next) => {
    console.error(err);
    sendError(res, 500, "Internal server error");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
