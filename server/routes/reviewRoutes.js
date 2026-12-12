
const express = require("express");
const Review = require("../models/Review");
console.log("✅ Review routes loaded");
const router = express.Router();

// GET reviews for a destination
router.get("/:destination", async (req, res) => {
    console.log("✅ GET review route hit:", req.params.destination);
  try {
    const destination = req.params.destination;

    const escapedName = destination.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const reviews = await Review.find({
      destination: {
        $regex: `^${escapedName}$`,
        $options: "i",
      },
    }).sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    console.error("Load reviews error:", error);
    res.status(500).json({
      message: "Could not load reviews.",
    });
  }
});

// POST a new review
router.post("/", async (req, res) => {
  try {
    const { destination, userName, rating, comment } = req.body;

    if (
      typeof destination !== "string" || !destination.trim() ||
      typeof userName !== "string" || !userName.trim() ||
      typeof comment !== "string" || !comment.trim() ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({
        message: "Please enter valid review details.",
      });
    }

    const newReview = await Review.create({
      destination: destination.trim(),
      userName: userName.trim(),
      rating: Number(rating),
      comment: comment.trim(),
    });

    res.status(201).json(newReview);
  } catch (error) {
    console.error("Submit review error:", error);
    res.status(500).json({
      message: "Failed to submit review.",
    });
  }
});

module.exports = router;
