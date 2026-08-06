const express = require("express");

const app = express();

const PORT = 5005;

app.get("/", (req, res) => {
  res.json({
    message: "Media Vault API is running",
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});