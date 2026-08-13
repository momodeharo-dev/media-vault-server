const { Schema, model } = require("mongoose");

const libraryEntrySchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    mediaItem: {
      type: Schema.Types.ObjectId,
      ref: "MediaItem",
      required: true,
    },

    status: {
      type: String,
      enum: ["want-to-try", "in-progress", "completed", "dropped"],
      default: "want-to-try",
    },

    rating: {
      type: Number,
      min: 1,
      max: 10,
    },

    favorite: {
      type: Boolean,
      default: false,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const LibraryEntry = model("LibraryEntry", libraryEntrySchema);

module.exports = LibraryEntry;