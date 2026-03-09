const express = require("express");
const router = express.Router();

router.get("/", (req, res) => res.json({ msg: "Admin Working" }));

module.exports = router;