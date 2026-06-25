import mongoose from "mongoose";

const busSchema = new mongoose.Schema(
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

const Bus = mongoose.model("Bus", busSchema);

export default Bus;