// controllers/chargerController.js
import { Charger } from "../model/model.js";
import Joi from "joi";

// -------------------- Validation Schema --------------------
const chargerSchema = Joi.object({
  stationId: Joi.number().integer().required(),
  model: Joi.string().max(100).required(),
  capacityKw: Joi.number().positive().required(),
  connectors: Joi.array()
    .items(Joi.string().valid("CCS", "Type2", "CHAdeMO"))
    .default([]),
  location: Joi.string().max(255).allow(null, ""),
  firmwareVersion: Joi.string().max(50).allow(null, ""),
  operator: Joi.string().max(100).allow(null, ""),
  status: Joi.string()
    .valid("available", "in_use", "faulted", "maintenance")
    .default("available"),
});

// -------------------- Add Charger --------------------
export const addChargerDetails = async (req, res) => {
  try {
    const { error, value } = chargerSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        status: "fail",
        message: "Validation error",
        details: error.details.map((d) => d.message),
      });
    }

    // Optional: check if same model & station exists
    const existing = await Charger.findOne({
      where: { stationId: value.stationId, model: value.model },
    });
    if (existing) {
      return res.status(409).json({
        status: "fail",
        message: "Charger with this model already exists at this station",
      });
    }

    const charger = await Charger.create(value);
    return res.status(201).json({
      status: "success",
      message: "Charger registered successfully",
      data: { charger },
    });
  } catch (err) {
    console.error("Error in addChargerDetails:", err);
    return res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

// -------------------- List Chargers --------------------
export const getChargersList = async (req, res) => {
  try {
    const { stationId, status } = req.query;
    const where = {};
    if (stationId) where.stationId = stationId;
    if (status) where.status = status;

    const chargers = await Charger.findAll({ where });
    return res.json({ status: "success", data: chargers });
  } catch (err) {
    console.error("Error in getChargersList:", err);
    return res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

// -------------------- Get Charger by ID --------------------
export const getChargerById = async (req, res) => {
  try {
    const charger = await Charger.findByPk(req.params.id);
    if (!charger) {
      return res.status(404).json({ status: "fail", message: "Charger not found" });
    }
    return res.json({ status: "success", data: charger });
  } catch (err) {
    console.error("Error in getChargerById:", err);
    return res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

// -------------------- Update Charger --------------------
export const updateChargerById = async (req, res) => {
  try {
    const charger = await Charger.findByPk(req.params.id);
    if (!charger) {
      return res.status(404).json({ status: "fail", message: "Charger not found" });
    }

    const { error, value } = chargerSchema.validate(req.body, { abortEarly: false, allowUnknown: true });
    if (error) {
      return res.status(400).json({
        status: "fail",
        message: "Validation error",
        details: error.details.map((d) => d.message),
      });
    }

    await charger.update(value);
    return res.json({ status: "success", message: "Charger updated successfully", data: charger });
  } catch (err) {
    console.error("Error in updateChargerById:", err);
    return res.status(500).json({ status: "error", message: "Internal server error" });
  }
};

// -------------------- Delete Charger (Soft Delete) --------------------
export const deleteChargerById = async (req, res) => {
  try {
    const charger = await Charger.findByPk(req.params.id);
    if (!charger) {
      return res.status(404).json({ status: "fail", message: "Charger not found" });
    }

    await charger.destroy(); // Soft delete due to paranoid: true
    return res.json({ status: "success", message: "Charger deleted successfully (soft delete)" });
  } catch (err) {
    console.error("Error in deleteChargerById:", err);
    return res.status(500).json({ status: "error", message: "Internal server error" });
  }
};
