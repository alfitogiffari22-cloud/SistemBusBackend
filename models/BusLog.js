import mongoose from "mongoose";

const busLogSchema = new mongoose.Schema(
  {
    namaBus: {
      type: String,
      required: true,
    },

    tujuan: {
      type: String,
      required: true,
    },

    jam: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const BusLog = mongoose.model(
  "BusLog",
  busLogSchema
);

export default BusLog;