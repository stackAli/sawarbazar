const express = require("express");

const {
  createMedicine,
  getMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine,
} = require("../controllers/medicineController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getMedicines).post(protect, createMedicine);

router
  .route("/:id")
  .get(getMedicineById)
  .put(protect, updateMedicine)
  .delete(protect, deleteMedicine);

module.exports = router;