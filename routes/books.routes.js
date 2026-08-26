const express = require("express");
const axios = require("axios");

const router = express.Router();

// SEARCH OPEN LIBRARY BOOKS
router.get("/", async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        message: "Search query is required",
      });
    }

    const response = await axios.get(
      "https://openlibrary.org/search.json",
      {
        params: {
          q: query,
          limit: 20,
        },
      }
    );

    res.status(200).json(response.data.docs || []);
  } catch (error) {
    console.log("OPEN LIBRARY ERROR:");
    console.log(error.response?.data || error.message);

    if (error.response) {
      return res.status(error.response.status).json({
        message: "Open Library request failed",
        openLibraryError: error.response.data,
      });
    }

    next(error);
  }
});

// TRENDING BOOKS
router.get("/trending", async (req, res, next) => {
  try {
    const response = await axios.get(
      "https://openlibrary.org/trending/daily.json",
      {
        params: {
          limit: 20,
        },
      }
    );

    res.status(200).json(response.data.works || []);
  } catch (error) {
    console.log("OPEN LIBRARY TRENDING ERROR:");
    console.log(error.response?.data || error.message);

    if (error.response) {
      return res.status(error.response.status).json({
        message: "Open Library request failed",
        openLibraryError: error.response.data,
      });
    }

    next(error);
  }
});

module.exports = router;