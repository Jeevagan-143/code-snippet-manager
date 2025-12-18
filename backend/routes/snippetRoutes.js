const express = require("express");
const Snippet = require("../models/Snippet");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", auth, async (req, res) => {
  const snippet = await Snippet.create({
    ...req.body,
    userId: req.userId
  });
  res.json(snippet);
});

router.get("/", auth, async (req, res) => {
  const snippets = await Snippet.find({ userId: req.userId });
  res.json(snippets);
});

router.delete("/:id", auth, async (req, res) => {
  await Snippet.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
