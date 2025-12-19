const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

app.use(
  express.static(path.join(__dirname, "../frontend/dist"))
);

app.use((req, res) => {
  res.sendFile(
    path.join(__dirname, "../frontend/dist/index.html")
  );
});



app.listen(5000, () => {
  console.log("Server running on port 5000");
});

