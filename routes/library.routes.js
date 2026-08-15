const express = require("express");

const LibraryEntry = require("../models/LibraryEntry.model");
const isAuthenticated = require("../middleware/isAuthenticated");

const router = express.Router();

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
    const { mediaItem, status, rating, favorite, notes } = req.body;

    if (!mediaItem) {
      return res.status(400).json({
        message: "Media item is required",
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

    const updatedEntry = await LibraryEntry.findOneAndUpdate(
      {
        _id: entryId,
        user: req.user._id,
      },
      req.body,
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