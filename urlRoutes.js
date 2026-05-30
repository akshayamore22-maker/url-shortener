const express = require("express");
const shortid = require("shortid");
const Url = require("../models/Url");

const router = express.Router();

router.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  const shortCode = shortid.generate();

  const newUrl = new Url({
    originalUrl,
    shortCode,
  });

  await newUrl.save();

  res.json({
    shortUrl: `http://localhost:5000/${shortCode}`,
  });
});

router.get("/:code", async (req, res) => {
  const url = await Url.findOne({
    shortCode: req.params.code,
  });

  if (url) {
    return res.redirect(url.originalUrl);
  }

  res.status(404).json({
    message: "URL not found",
  });
});

module.exports = router;
