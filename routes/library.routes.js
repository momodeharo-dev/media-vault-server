const express = require("express");
const mongoose = require("mongoose");

const LibraryEntry = require("../models/LibraryEntry.model");
const MediaItem = require("../models/MediaItem.model");
const isAuthenticated = require("../middleware/isAuthenticated");

const router = express.Router();

const allowedStatuses = [
  "want-to-try",
  "in-progress",
  "completed",
  "dropped",
];

// GET THE LOGGED-IN USER'S LIBRARY
router.get("/", isAuthenticated, async (req, res, next) => {
  try {
    const libraryEntries = await LibraryEntry.find({
      user: req.user._id,
    }).populate("mediaItem");

    res.status(200).json(libraryEntries);
  } catch (error) {
    next(error);
  }
});

// ADD A MEDIA ITEM TO THE LOGGED-IN USER'S LIBRARY
router.post("/", isAuthenticated, async (req, res, next) => {
  try {
    const {
      mediaItem,
      status,
      rating,
      favorite,
      notes,
    } = req.body;

    if (!mediaItem) {
      return res.status(400).json({
        message: "Media item is required",
      });
    }

    if (!mongoose.isValidObjectId(mediaItem)) {
      return res.status(400).json({
        message: "Invalid media item ID",
      });
    }

    const mediaItemExists = await MediaItem.findById(mediaItem);

    if (!mediaItemExists) {
      return res.status(404).json({
        message: "Media item not found",
      });
    }

    if (
      status !== undefined &&
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        message: "Invalid library status",
      });
    }

    if (
      rating !== undefined &&
      (typeof rating !== "number" ||
        rating < 1 ||
        rating > 10)
    ) {
      return res.status(400).json({
        message: "Rating must be between 1 and 10",
      });
    }

    if (
      favorite !== undefined &&
      typeof favorite !== "boolean"
    ) {
      return res.status(400).json({
        message: "Favorite must be true or false",
      });
    }

    if (
      notes !== undefined &&
      typeof notes !== "string"
    ) {
      return res.status(400).json({
        message: "Notes must be text",
      });
    }

    const existingEntry = await LibraryEntry.findOne({
      user: req.user._id,
      mediaItem,
    });

    if (existingEntry) {
      return res.status(400).json({
        message: "This media item is already in your library",
      });
    }

    const newLibraryEntry = await LibraryEntry.create({
      user: req.user._id,
      mediaItem,
      status,
      rating,
      favorite,
      notes,
    });

    const populatedEntry = await LibraryEntry.findById(
      newLibraryEntry._id
    ).populate("mediaItem");

    res.status(201).json(populatedEntry);
  } catch (error) {
    next(error);
  }
});

// UPDATE A LIBRARY ENTRY
router.put("/:entryId", isAuthenticated, async (req, res, next) => {
  try {
    const { entryId } = req.params;

    const {
      status,
      rating,
      favorite,
      notes,
    } = req.body;

    if (!mongoose.isValidObjectId(entryId)) {
      return res.status(400).json({
        message: "Invalid library entry ID",
      });
    }

    if (
      status !== undefined &&
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        message: "Invalid library status",
      });
    }

    if (
      rating !== undefined &&
      (typeof rating !== "number" ||
        rating < 1 ||
        rating > 10)
    ) {
      return res.status(400).json({
        message: "Rating must be between 1 and 10",
      });
    }

    if (
      favorite !== undefined &&
      typeof favorite !== "boolean"
    ) {
      return res.status(400).json({
        message: "Favorite must be true or false",
      });
    }

    if (
      notes !== undefined &&
      typeof notes !== "string"
    ) {
      return res.status(400).json({
        message: "Notes must be text",
      });
    }

    const updateData = {};

    if (status !== undefined) {
      updateData.status = status;
    }

    if (rating !== undefined) {
      updateData.rating = rating;
    }

    if (favorite !== undefined) {
      updateData.favorite = favorite;
    }

    if (notes !== undefined) {
      updateData.notes = notes;
    }

    const updatedEntry = await LibraryEntry.findOneAndUpdate(
      {
        _id: entryId,
        user: req.user._id,
      },
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).populate("mediaItem");

    if (!updatedEntry) {
      return res.status(404).json({
        message: "Library entry not found",
      });
    }

    res.status(200).json(updatedEntry);
  } catch (error) {
    next(error);
  }
});

// DELETE A LIBRARY ENTRY
router.delete("/:entryId", isAuthenticated, async (req, res, next) => {
  try {
    const { entryId } = req.params;

    if (!mongoose.isValidObjectId(entryId)) {
      return res.status(400).json({
        message: "Invalid library entry ID",
      });
    }

    const deletedEntry = await LibraryEntry.findOneAndDelete({
      _id: entryId,
      user: req.user._id,
    });

    if (!deletedEntry) {
      return res.status(404).json({
        message: "Library entry not found",
      });
    }

    res.status(200).json({
      message: "Library entry removed successfully",
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;