const mongoose = require("mongoose");

const mediaItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    imageUrl: {
      type: String,
      default: "",
    },

    mediaType: {
      type: String,
      enum: ["movie", "show", "book"],
      required: true,
    },

    genres: {
      type: [String],
      default: [],
    },

    releaseYear: {
      type: Number,
    },

    externalId: {
      type: String,
      default: "",
    },

    externalSource: {
      type: String,
      enum: ["tmdb", "open-library", "manual"],
      default: "manual",
    },
  },
  {
    timestamps: true,
  }
);

const MediaItem = mongoose.model("MediaItem", mediaItemSchema);

module.exports = MediaItem;