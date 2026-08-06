const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5005;

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Media Vault API is running",
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});