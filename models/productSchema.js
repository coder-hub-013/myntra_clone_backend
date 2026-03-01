const mongoose  = require("mongoose");

const ProductSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description: {
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    images:{
        type:[String],
        required:true,
    },
    category:{
        type:String,
        required:true,
    },
    // category:{
    //     type:[String],
    //     required:true,
    //     validate:{
    //         validator:function(arr) {
    //             return arr.length > 0 && arr.every(item => item.trim() !== '');
    //         },
    //         message:'Category cannot be empty or contain empty strings'
    //     }
    // },
    sub_category:{
        type:String,
        default:null,
    },
    brand:{
        type:String,
        required:true,
    },
    stock:{
        type:Number,
        required:true,
    },
    variants:[
        {
            _id:false,
            color:{
                type:String,
                default:null,
            },
            sizes:{
                type:[
                    {
                        _id:false,
                        size:{
                            type:String,
                            default:null,
                        },
                        stock:{
                            type:Number,
                            default:0,
                        },
                        reservedStock:{
                            type:Number,
                            default:0
                        }
                    }
                ],
                validate:{
                    validator:function(sizes) {
                        if(this.color && (!sizes || sizes.length ===0)) {
                            return false;
                        }
                        return true;
                    },
                    message:"IF COLOR IS PROVIDED AT LEAST ONE STOCk MUST BE INCLUDED"
                }
            }
        },
    ],
    ratings:{
        average:{
            type:Number,
            default:0,
        },
        count:{
            type:Number,
            default:0,
        }
    },
    // tags:{
    //     type:[String],
    //     default:[],
    // }
},{timestamps:true}
);

ProductSchema.pre('save',function(next) {
    if(this.stock < 0) {
        return next(new Error("Stock cannot be negative"))
    }
    // this.stock = this.sizes.reduce((total,size) => total+size.stock,0)
    next();
})

module.exports = mongoose.model("Product", ProductSchema);