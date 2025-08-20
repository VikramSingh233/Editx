import Razorpay from "razorpay";
import crypto from "crypto"


const razorpay = new Razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET,
})


export async function POST (request){
    try {
        // razoray_order_id , razorpay_payment_id ,razorpay_signature
        // const body  = razoray_order_id + "|" + razorpay_payment_id
        // const expectedsignature = crypto.createHmac("sha256",process.key_secret).update(body.tostring()).digest("hex")

        // const isAuthentic = exprectedsignature === razorpay_signature
         
        // if (!isAuthentic){
        // return }
    } catch (error) {
        
    }
}