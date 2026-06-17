const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");

const router = express.Router();

router.post("/login", async (req, res) => {

    try {

        const { username, password } = req.body;

        console.log("Username:", username);

        const admin =
        await Admin.findOne({ username });

        console.log("Admin Found:", admin);

        if (!admin) {

            return res.status(400).json({
                msg: "Admin Not Found"
            });

        }

        const match =
        await bcrypt.compare(
            password,
            admin.password
        );

        console.log(
            "Password Match:",
            match
        );

        if (!match) {

            return res.status(400).json({
                msg: "Wrong Password"
            });

        }

        const token = jwt.sign(
            {
                id: admin._id
            },
            "secretkey"
        );

        res.json({
            token
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            msg: "Server Error"
        });

    }

});

module.exports = router;