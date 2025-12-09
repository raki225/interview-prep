// backend/routes/questionRoutes.js
const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const { protect } = require("../middleware/authMiddleware");

// GET /api/questions  (list with filters)
router.get("/", async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;

    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    if (search) {
      // case-insensitive title search
      filter.title = { $regex: search, $options: "i" };
    }

    const questions = await Question.find(filter)
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    return res.json(questions);
  } catch (error) {
    console.error("GET /api/questions error:", error);
    return res.status(500).json({ message: "Server error" });
  }
});

// POST /api/questions (create)
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, category, difficulty, tags } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title & description are required" });
    }

    const question = await Question.create({
      title,
      description,
      category,
      difficulty,
      tags,
      createdBy: req.user._id,
    });

    return res.status(201).json(question);
  } catch (error) {
    console.error("POST /api/questions error:", error);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET /api/questions/:id
router.get("/:id", async (req, res) => {
  try {
    const question = await Question.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }
    return res.json(question);
  } catch (error) {
    console.error("GET /api/questions/:id error:", error);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
