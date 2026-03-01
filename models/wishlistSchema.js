const { default: mongoose } = require("mongoose");

const WishlistSchema = new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.ObjectId,
        required:true,
        ref:'User',
    },
    products:[
        {
            product_id:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true,
            },
            _id:false

        }
    ]
});

module.exports = mongoose.model('Wishlist',WishlistSchema);