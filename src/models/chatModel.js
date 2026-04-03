const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    userId:{
        type:String,
        required:true
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    reply: {
      type: String,
      required: true,
      trim: true,
    },
    intent: {
      type: String,
      enum: ["order_status", "refund", "unknown"],
      default: "unknown",
    },
  },
  { timestamps: true },
);
const chatModel = mongoose.model("Chat", chatSchema);

module.exports = chatModel;
