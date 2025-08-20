import mongoose from "mongoose";

const paymentdetailsSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    accountNumber: {
        type: String,
        required: true,
    },
    bankName: {
        type: String,
        required: true,
    },
    ifsc: {
        type: String,
        required: true,
    },

    upiId:{
        type: String,
        required: true,
    },
    balance:{
        type: Number,
        required: true,
        default: 0

       }
    ,
   createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model("PaymentDetails", paymentdetailsSchema);
    