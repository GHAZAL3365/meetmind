const express = require("express")
console.log("are we reachign here")
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  return res.json({
    status: "ok",
    message: "server is running",
  });
});


module.exports = app;