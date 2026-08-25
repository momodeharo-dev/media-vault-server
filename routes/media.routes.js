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

    if (!title || title.trim() === "") {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    if (!mediaType) {
      return res.status(400).json({
        message: "Media type is required",
      });
    }

    const allowedMediaTypes = ["movie", "show", "book"];

    if (!allowedMediaTypes.includes(mediaType)) {
      return res.status(400).json({
        message: "Media type must be movie, show, or book",
      });
    }

    if (
      releaseYear !== undefined &&
      (typeof releaseYear !== "number" || releaseYear < 0)
    ) {
      return res.status(400).json({
        message: "Release year must be a valid number",
      });
    }

    const newMediaItem = await MediaItem.create({
      title: title.trim(),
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

    if (req.body.title !== undefined && req.body.title.trim() === "") {
      return res.status(400).json({
        message: "Title cannot be empty",
      });
    }

    if (req.body.mediaType !== undefined) {
      const allowedMediaTypes = ["movie", "show", "book"];

      if (!allowedMediaTypes.includes(req.body.mediaType)) {
        return res.status(400).json({
          message: "Media type must be movie, show, or book",
        });
      }
    }

    if (
      req.body.releaseYear !== undefined &&
      (typeof req.body.releaseYear !== "number" ||
        req.body.releaseYear < 0)
    ) {
      return res.status(400).json({
        message: "Release year must be a valid number",
      });
    }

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