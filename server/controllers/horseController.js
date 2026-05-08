const Horse = require("../models/Horse");

// @desc    Create horse listing
// @route   POST /api/horses
// @access  Private
const createHorse = async (req, res) => {
  try {
    const {
      title,
      breed,
      age,
      gender,
      trainingLevel,
      discipline,
      location,
      price,
      description,
      imageUrl,
    } = req.body;

    if (
      !title ||
      !breed ||
      age === undefined ||
      !gender ||
      !trainingLevel ||
      !discipline ||
      !location ||
      price === undefined ||
      !description
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const horse = await Horse.create({
      title,
      breed,
      age,
      gender,
      trainingLevel,
      discipline,
      location,
      price,
      description,
      imageUrl,
      seller: req.user._id,
    });

    return res.status(201).json(horse);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create horse listing",
      error: error.message,
    });
  }
};

// @desc    Get all horse listings with search and filters
// @route   GET /api/horses
// @access  Public
const getHorses = async (req, res) => {
  try {
    const {
      search,
      breed,
      gender,
      trainingLevel,
      discipline,
      location,
      minPrice,
      maxPrice,
    } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { breed: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { discipline: { $regex: search, $options: "i" } },
      ];
    }

    if (breed) {
      query.breed = { $regex: breed, $options: "i" };
    }

    if (gender) {
      query.gender = gender;
    }

    if (trainingLevel) {
      query.trainingLevel = trainingLevel;
    }

    if (discipline) {
      query.discipline = discipline;
    }

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    if (minPrice || maxPrice) {
      query.price = {};

      if (minPrice) {
        query.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        query.price.$lte = Number(maxPrice);
      }
    }

    const horses = await Horse.find(query)
      .populate("seller", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(horses);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch horse listings",
      error: error.message,
    });
  }
};

// @desc    Get single horse listing
// @route   GET /api/horses/:id
// @access  Public
const getHorseById = async (req, res) => {
  try {
    const horse = await Horse.findById(req.params.id).populate(
      "seller",
      "name email"
    );

    if (!horse) {
      return res.status(404).json({
        message: "Horse listing not found",
      });
    }

    return res.status(200).json(horse);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch horse listing",
      error: error.message,
    });
  }
};

// @desc    Update horse listing
// @route   PUT /api/horses/:id
// @access  Private
const updateHorse = async (req, res) => {
  try {
    const horse = await Horse.findById(req.params.id);

    if (!horse) {
      return res.status(404).json({
        message: "Horse listing not found",
      });
    }

    if (horse.seller.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({
        message: "You are not allowed to update this listing",
      });
    }

    const updatedHorse = await Horse.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json(updatedHorse);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update horse listing",
      error: error.message,
    });
  }
};

// @desc    Delete horse listing
// @route   DELETE /api/horses/:id
// @access  Private
const deleteHorse = async (req, res) => {
  try {
    const horse = await Horse.findById(req.params.id);

    if (!horse) {
      return res.status(404).json({
        message: "Horse listing not found",
      });
    }

    if (horse.seller.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({
        message: "You are not allowed to delete this listing",
      });
    }

    await horse.deleteOne();

    return res.status(200).json({
      message: "Horse listing deleted successfully",
      id: req.params.id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete horse listing",
      error: error.message,
    });
  }
};

module.exports = {
  createHorse,
  getHorses,
  getHorseById,
  updateHorse,
  deleteHorse,
};