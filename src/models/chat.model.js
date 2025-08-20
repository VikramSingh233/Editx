import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    receiverstatus: {
        type: String,
        enum: ["online", "offline"],
        default: "offline",
    },
    senderstatus: {
        type: String,
        enum: ["online", "offline"],
        default: "offline",
    },
    messages: [
        {
          sender: {
            type: String,
            required: true,
          },
          receiver: {
            type: String,
            required: true,
          },
          text: {
            type: String,
            required: true,
          },
          timestamp: {
            type: Date,
            default: Date.now,
          },
          seen: {
            type: Boolean,
            default: false,
          },
        },
      ],
    createdAt: {
        type: Date,
        default: Date.now,
    },
})