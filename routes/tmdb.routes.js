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
        headers: {
          Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
          accept: "application/json",
        },
        params: {
          query: query,
        },
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.log("TMDB ERROR:");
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