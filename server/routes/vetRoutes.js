const express = require("express");

const {
  createVet,
  getVets,
  getVetById,
  updateVet,
  deleteVet,
} = require("../controllers/veterinaryController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getVets).post(protect, createVet);

router
  .route("/:id")
  .get(getVetById)
  .put(protect, updateVet)
  .delete(protect, deleteVet);

module.exports = router;