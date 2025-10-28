const mongoose = require("mongoose");
const expenseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: user,
    },
    title: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ["food", "travel", "grocery", "investments ", "utility"],
      required: true,
    },
    date: {
      type: Number,
    },
  },
  { timestamps: true }
);

const expenseModel = mongoose.model("expense", expenseSchema);

module.exports = expenseModel;
