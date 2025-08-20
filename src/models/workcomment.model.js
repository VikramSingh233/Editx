import mongoose from "mongoose";

const workCommentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    work: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Work",
    },

    sender:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    comment: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },

    like:{
        type: Number,
        default: 0
    },
    dislike:{
        type: Number,
        default: 0
    }
});

export default mongoose.model("WorkComment", workCommentSchema);