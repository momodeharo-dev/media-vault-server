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

    const response = await axios.get(
      "https://api.themoviedb.org/3/search/movie",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.error(
      "TMDB movie error:",
      error.response?.data || error.message
    );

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

    const response = await axios.get(
      "https://api.themoviedb.org/3/search/tv",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.error(
      "TMDB TV error:",
      error.response?.data || error.message
    );

    if (error.response) {
      return res.status(error.response.status).json({
        message: "TMDB request failed",
        tmdbError: error.response.data,
      });
    }

    next(error);
  }
});

// POPULAR MOVIES
router.get("/popular/movies", async (req, res, next) => {
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/popular",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.error(
      "TMDB popular movies error:",
      error.response?.data || error.message
    );

    if (error.response) {
      return res.status(error.response.status).json({
        message: "TMDB request failed",
        tmdbError: error.response.data,
      });
    }

    next(error);
  }
});

// POPULAR TV SHOWS
router.get("/popular/shows", async (req, res, next) => {
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/tv/popular",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.error(
      "TMDB popular TV error:",
      error.response?.data || error.message
    );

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