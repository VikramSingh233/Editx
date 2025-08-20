import mongoose from "mongoose";

const userworkSchema = new mongoose.Schema({
user:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
},

    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    budget: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    category:{
        type: String,
        required: true,
    }
});

export default mongoose.model("UserWork", userworkSchema);