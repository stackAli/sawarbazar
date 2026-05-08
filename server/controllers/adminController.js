const User = require("../models/User");
const Horse = require("../models/Horse");
const Equipment = require("../models/Equipment");
const Trainer = require("../models/Trainer");
const Veterinary = require("../models/Veterinary");
const Supply = require("../models/Supply");
const Medicine = require("../models/Medicine");

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalHorses,
      totalEquipment,
      totalTrainers,
      totalVets,
      totalSupplies,
      totalMedicines,
      recentHorses,
      recentEquipment,
      recentTrainers,
      recentVets,
      recentSupplies,
      recentMedicines,
    ] = await Promise.all([
      User.countDocuments(),
      Horse.countDocuments(),
      Equipment.countDocuments(),
      Trainer.countDocuments(),
      Veterinary.countDocuments(),
      Supply.countDocuments(),
      Medicine.countDocuments(),

      Horse.find().sort({ createdAt: -1 }).limit(3).select("title createdAt"),
      Equipment.find().sort({ createdAt: -1 }).limit(3).select("name createdAt"),
      Trainer.find().sort({ createdAt: -1 }).limit(3).select("name createdAt"),
      Veterinary.find().sort({ createdAt: -1 }).limit(3).select("name createdAt"),
      Supply.find().sort({ createdAt: -1 }).limit(3).select("productName createdAt"),
      Medicine.find().sort({ createdAt: -1 }).limit(3).select("name createdAt"),
    ]);

    const totalListings =
      totalHorses +
      totalEquipment +
      totalTrainers +
      totalVets +
      totalSupplies +
      totalMedicines;

    const recentActivity = [
      ...recentHorses.map((item) => ({
        type: "Horse",
        title: item.title,
        createdAt: item.createdAt,
      })),

      ...recentEquipment.map((item) => ({
        type: "Equipment",
        title: item.name,
        createdAt: item.createdAt,
      })),

      ...recentTrainers.map((item) => ({
        type: "Trainer",
        title: item.name,
        createdAt: item.createdAt,
      })),

      ...recentVets.map((item) => ({
        type: "Veterinary",
        title: item.name,
        createdAt: item.createdAt,
      })),

      ...recentSupplies.map((item) => ({
        type: "Supply",
        title: item.productName,
        createdAt: item.createdAt,
      })),

      ...recentMedicines.map((item) => ({
        type: "Medicine",
        title: item.name,
        createdAt: item.createdAt,
      })),
    ]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);

    return res.status(200).json({
      totalUsers,
      totalListings,
      modules: {
        horses: totalHorses,
        equipment: totalEquipment,
        trainers: totalTrainers,
        vets: totalVets,
        supplies: totalSupplies,
        medicines: totalMedicines,
      },
      recentActivity,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch admin dashboard stats",
      error: error.message,
    });
  }
};

module.exports = {
  getAdminStats,
};