const { Schema, model } = require("mongoose");

const mediaItemSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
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
      enum: ["movie", "show", "book", "game"],
      required: [true, "Media type is required"],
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
    },

    externalSource: {
      type: String,
      enum: ["tmdb", "google-books", "rawg", "manual"],
      default: "manual",
    },
  },
  {
    timestamps: true,
  }
);

const MediaItem = model("MediaItem", mediaItemSchema);

module.exports = MediaItem;