const express = require("express");

const {
  createEquipment,
  getEquipment,
  getEquipmentById,
  updateEquipment,
  deleteEquipment,
} = require("../controllers/equipmentController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getEquipment).post(protect, createEquipment);

router
  .route("/:id")
  .get(getEquipmentById)
  .put(protect, updateEquipment)
  .delete(protect, deleteEquipment);

module.exports = router;