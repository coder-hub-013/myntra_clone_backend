const { default: mongoose } = require("mongoose");

const PaymentSchema = new mongoose.Schema({
    order_id:{
        type:String,
        required:true,
    },
    user_id:{
        type:String,
        required:true,
    },
    payment_method:{
        type:String,
        enum:['Credit_Card','Debit_Card','UPI','Cash_On_Delivery'],
        required:true,
    },
    payment_status:{
        type:String,
        enum:['success','failed'],
        required:true,
    },
    amount:{
        type:Number,
        required:true,
    },
    transaction_id:{
        type:String,
        required:true,
    }
},{timestamps:true});

module.exports = mongoose.model('Payment',PaymentSchema)