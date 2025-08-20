import mongoose from "mongoose";

const paymentreceiptsSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    amount: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    status: {
        type: String,
        required: true,
        default: "Pending",
    },
    paymentMethod: {
        type: String,
        required: true,
    },
    transactionId: {
        type: String,
        required: true,
    },
    transactionDate: {
        type: Date,
        required: true,
    },
    transactionTime: {
        type: String,
        required: true,
    },
    transactionStatus: {
        type: String,
        required: true,
    },
    transactionAmount: {
        type: Number,    
        required: true,
    },
    });

export default mongoose.model("PaymentReceipts", paymentreceiptsSchema);