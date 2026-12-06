const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  createGoal,
  getGoals,
  updateGoalProgress,
  deleteGoal,
} = require(
  "../controllers/goalController"
);


// =========================================================
// CREATE GOAL
// =========================================================

router.post(
  "/",
  authMiddleware,
  createGoal
);


// =========================================================
// GET ALL GOALS
// =========================================================

router.get(
  "/",
  authMiddleware,
  getGoals
);


// =========================================================
// UPDATE GOAL PROGRESS
// =========================================================

router.put(
  "/:id",
  authMiddleware,
  updateGoalProgress
);


// =========================================================
// DELETE GOAL
// =========================================================

router.delete(
  "/:id",
  authMiddleware,
  deleteGoal
);


module.exports = router;