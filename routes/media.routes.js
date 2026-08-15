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

// GET ONE MEDIA ITEM
router.get("/:mediaId", async (req, res, next) => {
  try {
    const { mediaId } = req.params;

    const mediaItem = await MediaItem.findById(mediaId);

    if (!mediaItem) {
      return res.status(404).json({
        message: "Media item not found",
      });
    }

    res.status(200).json(mediaItem);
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

// UPDATE A MEDIA ITEM
router.put("/:mediaId", isAuthenticated, async (req, res, next) => {
  try {
    const { mediaId } = req.params;

    const updatedMediaItem = await MediaItem.findByIdAndUpdate(
      mediaId,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedMediaItem) {
      return res.status(404).json({
        message: "Media item not found",
      });
    }

    res.status(200).json(updatedMediaItem);
  } catch (error) {
    next(error);
  }
});

// DELETE A MEDIA ITEM
router.delete("/:mediaId", isAuthenticated, async (req, res, next) => {
  try {
    const { mediaId } = req.params;

    const deletedMediaItem = await MediaItem.findByIdAndDelete(mediaId);

    if (!deletedMediaItem) {
      return res.status(404).json({
        message: "Media item not found",
      });
    }

    res.status(200).json({
      message: "Media item deleted successfully",
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;