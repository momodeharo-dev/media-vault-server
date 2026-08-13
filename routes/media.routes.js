const express = require("express");

const MediaItem = require("../models/MediaItem.model");
const isAuthenticated = require("../middleware/isAuthenticated");

const router = express.Router();

// GET ALL MEDIA ITEMS
router.get("/", async (req, res, next) => {
  try {
    const mediaItems = await MediaItem.find();

    res.status(200).json(mediaItems);
  } catch (error) {
    next(error);
  }
});

// CREATE A MEDIA ITEM
router.post("/", isAuthenticated, async (req, res, next) => {
  try {
    const {
      title,
      description,
      imageUrl,
      mediaType,
      genres,
      releaseYear,
      externalId,
      externalSource,
    } = req.body;

    if (!title || !mediaType) {
      return res.status(400).json({
        message: "Title and media type are required",
      });
    }

    const newMediaItem = await MediaItem.create({
      title,
      description,
      imageUrl,
      mediaType,
      genres,
      releaseYear,
      externalId,
      externalSource,
    });

    res.status(201).json(newMediaItem);
  } catch (error) {
    next(error);
  }
});

module.exports = router;