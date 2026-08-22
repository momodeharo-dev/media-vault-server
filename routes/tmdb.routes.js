const express = require("express");
const axios = require("axios");

const router = express.Router();

// SEARCH TMDB MOVIES
router.get("/movies", async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        message: "Search query is required",
      });
    }

    console.log(
      "TMDB key loaded:",
      !!process.env.TMDB_API_KEY
    );

    const response = await axios.get(
      "https://api.themoviedb.org/3/search/movie",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query: query,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.log("TMDB MOVIE ERROR:");
    console.log(error.response?.data);

    if (error.response) {
      return res.status(error.response.status).json({
        message: "TMDB request failed",
        tmdbError: error.response.data,
      });
    }

    next(error);
  }
});

// SEARCH TMDB TV SHOWS
router.get("/shows", async (req, res, next) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        message: "Search query is required",
      });
    }

    console.log(
      "TMDB key loaded:",
      !!process.env.TMDB_API_KEY
    );

    const response = await axios.get(
      "https://api.themoviedb.org/3/search/tv",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query: query,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.log("TMDB TV ERROR:");
    console.log(error.response?.data);

    if (error.response) {
      return res.status(error.response.status).json({
        message: "TMDB request failed",
        tmdbError: error.response.data,
      });
    }

    next(error);
  }
});

module.exports = router;