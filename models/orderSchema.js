const { default: mongoose } = require("mongoose");

const OrderSchema = new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    address_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Address',
        required:true,
    },
    items:[
        {
            product_id:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true,
            },
            quantity:{
                type:Number,
                required:true,
            },
            price:{type:Number,required:true},
            // image:{type:String,required:true},
            title:{type:String,required:true},
        }
    ],
    total_price:{type:Number,required:true,},
    // status:{
    //     type:String,
    //     enum:["Pending",'Paid','Cancelled'],
    //     default:'Pending',
    // },
},{timestamps:true});

module.exports = mongoose.model('Order',OrderSchema)