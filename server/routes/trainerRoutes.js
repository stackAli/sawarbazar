const express = require("express");

const {
  createTrainer,
  getTrainers,
  getTrainerById,
  updateTrainer,
  deleteTrainer,
} = require("../controllers/trainerController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getTrainers).post(protect, createTrainer);

router
  .route("/:id")
  .get(getTrainerById)
  .put(protect, updateTrainer)
  .delete(protect, deleteTrainer);

module.exports = router;