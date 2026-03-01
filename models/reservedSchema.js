const { default: mongoose } = require("mongoose");

const ReservedStock = new mongoose.Schema({
    reserverData:{},
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    address_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
});

module.exports = mongoose.model('Reserved',ReservedStock)