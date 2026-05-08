const express = require("express");

const {
  createSupply,
  getSupplies,
  getSupplyById,
  updateSupply,
  deleteSupply,
} = require("../controllers/supplyController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getSupplies).post(protect, createSupply);

router
  .route("/:id")
  .get(getSupplyById)
  .put(protect, updateSupply)
  .delete(protect, deleteSupply);

module.exports = router;