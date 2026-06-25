import BusLog from "../../backend/models/BusLog.js";

// CREATE
export const createLog = async (req, res) => {
  try {
    const data = await BusLog.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ ALL
export const getLogs = async (req, res) => {
  try {
    const data = await BusLog.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ BY ID
export const getLogById = async (req, res) => {
  try {
    const data = await BusLog.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Data tidak ditemukan" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
export const updateLog = async (req, res) => {
  try {
    const data = await BusLog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deleteLog = async (req, res) => {
  try {
    await BusLog.findByIdAndDelete(req.params.id);
    res.json({ message: "Data berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};