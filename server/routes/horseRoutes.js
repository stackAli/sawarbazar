const express = require("express");

const {
  createHorse,
  getHorses,
  getHorseById,
  updateHorse,
  deleteHorse,
} = require("../controllers/horseController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/")
  .get(getHorses)
  .post(protect, createHorse);

router.route("/:id")
  .get(getHorseById)
  .put(protect, updateHorse)
  .delete(protect, deleteHorse);

module.exports = router;