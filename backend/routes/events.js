const express = require("express");

const router = express.Router();

const db = require("../db");

/*
GET EVENTS
*/

router.get("/", (req, res) => {

    const college = req.query.college || "";

    const location = req.query.location || "";

    const sql = `
        SELECT * FROM events
        WHERE college LIKE ?
        AND location LIKE ?
    `;

    db.query(
        sql,
        [`%${college}%`, `%${location}%`],
        (err, result) => {

            if (err) {

                res.status(500).json(err);

            } else {

                res.json(result);

            }

        }
    );

});

/*
CREATE EVENT
*/

router.post("/create-event", (req, res) => {

    const {
        title,
        description,
        college,
        location,
        category,
        event_date
    } = req.body;

    const sql = `
        INSERT INTO events
        (title, description, college, location, category, event_date)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title,
            description,
            college,
            location,
            category,
            event_date
        ],
        (err, result) => {

            if (err) {

                res.status(500).json(err);

            } else {

                res.json({
                    message: "Event Created Successfully"
                });

            }

        }
    );

});

module.exports = router;