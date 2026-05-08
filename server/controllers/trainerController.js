const Trainer = require("../models/Trainer");

// @desc    Create trainer profile
// @route   POST /api/trainers
// @access  Private
const createTrainer = async (req, res) => {
  try {
    const {
      name,
      specialization,
      experienceYears,
      location,
      availability,
      contact,
      description,
      imageUrl,
    } = req.body;

    if (
      !name ||
      !specialization ||
      experienceYears === undefined ||
      !location ||
      !availability ||
      !contact ||
      !description
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const trainer = await Trainer.create({
      name,
      specialization,
      experienceYears,
      location,
      availability,
      contact,
      description,
      imageUrl,
      user: req.user._id,
    });

    return res.status(201).json(trainer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create trainer profile",
      error: error.message,
    });
  }
};

// @desc    Get all trainers with search and filters
// @route   GET /api/trainers
// @access  Public
const getTrainers = async (req, res) => {
  try {
    const { search, specialization, availability, location, minExperience } =
      req.query;

    const query = {};

    if (search && search.trim() !== "") {
      query.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { specialization: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (specialization && specialization.trim() !== "") {
      query.specialization = specialization.trim();
    }

    if (availability && availability.trim() !== "") {
      query.availability = availability.trim();
    }

    if (location && location.trim() !== "") {
      query.location = { $regex: location.trim(), $options: "i" };
    }

    if (minExperience) {
      query.experienceYears = { $gte: Number(minExperience) };
    }

    const trainers = await Trainer.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(trainers);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch trainers",
      error: error.message,
    });
  }
};

// @desc    Get single trainer
// @route   GET /api/trainers/:id
// @access  Public
const getTrainerById = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!trainer) {
      return res.status(404).json({
        message: "Trainer profile not found",
      });
    }

    return res.status(200).json(trainer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch trainer profile",
      error: error.message,
    });
  }
};

// @desc    Update trainer
// @route   PUT /api/trainers/:id
// @access  Private
const updateTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);

    if (!trainer) {
      return res.status(404).json({
        message: "Trainer profile not found",
      });
    }

    if (
      trainer.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to update this trainer profile",
      });
    }

    const updatedTrainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json(updatedTrainer);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update trainer profile",
      error: error.message,
    });
  }
};

// @desc    Delete trainer
// @route   DELETE /api/trainers/:id
// @access  Private
const deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);

    if (!trainer) {
      return res.status(404).json({
        message: "Trainer profile not found",
      });
    }

    if (
      trainer.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to delete this trainer profile",
      });
    }

    await trainer.deleteOne();

    return res.status(200).json({
      message: "Trainer profile deleted successfully",
      id: req.params.id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete trainer profile",
      error: error.message,
    });
  }
};

module.exports = {
  createTrainer,
  getTrainers,
  getTrainerById,
  updateTrainer,
  deleteTrainer,
};