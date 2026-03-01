const { default: mongoose } = require("mongoose");

const AddressSchema = new mongoose.Schema({
    user_id : {
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
    },
    street:{
        type:String,
        required:true,
    },
    city:{
        type:String,
        required:true,
    },
    state:{
        type:String,
        required:true,
    },
    country:{
        type:String,
        required:true,
    },
    zipCode:{
        type:String,
        required:true,
    },
    isDefault:{
        type:Boolean,
        default:false,
    },
    name:{
        type:String,
        required:true,
    },
    mobileNumber:{
        type:Number,
        required:true,
    }
});

module.exports = mongoose.model("Address",AddressSchema);










// const data = [
//     {
//       id: '6794aa98ee718706294ea2de',
//       item: {
//         _id: '6794aa98ee718706294ea2de',
//         title: 'Leather Wallet',
//         description: 'Genuine leather wallet with multiple card slots and a coin pocket.',
//         price: 1499,
//         images: [Array],
//         category: 'Accessories',
//         sub_category: 'Wallet',
//         brand: 'BrandY',
//         stock: 50,
//         variants: [],
//         ratings: [Object],
//         __v: 0,
//         createdAt: '2025-01-25T09:10:48.922Z',
//         updatedAt: '2025-01-25T09:10:48.922Z'
//       },
//       quantity: 1,
//       selectedColor: null,
//       selectedSize: null,
//       isExist: true,
//       countItems: 1
//     },
//     {
//       id: '6794aa98ee718706294ea2d5',
//       item: {
//         _id: '6794aa98ee718706294ea2d5',
//         title: 'Slim Fit T-Shirt',
//         description: 'A comfortable and stylish slim fit t-shirt for casual outings.',
//         price: 799,
//         images: [Array],
//         category: 'Clothing',
//         sub_category: 'T-Shirt',
//         brand: 'BrandX',
//         stock: 10000,
//         variants: [
//           {
//             color: 'Red',
//             sizes: [       
//               { size: 'S', stock: 50, _id: '6794aa98ee718706294ea2d7' },
//               { size: 'M', stock: 30, _id: '6794aa98ee718706294ea2d8' },
//               { size: 'L', stock: 20, _id: '6794aa98ee718706294ea2d9' },
//             ],
//             _id: '6794aa98ee718706294ea2d6'
//           },
//           {
//             color: 'Blue',
//             sizes: [
//               { size: 'S', stock: 50, _id: '6794aa98ee718706294ea2db' },
//               { size: 'M', stock: 30, _id: '6794aa98ee718706294ea2dc' },
//               { size: 'L', stock: 20, _id: '6794aa98ee718706294ea2dd' }
//            ],
//             _id: '6794aa98ee718706294ea2da'
//           },
//         ],
//         ratings: [Object],
//         __v: 0,
//         createdAt: '2025-01-25T09:10:48.920Z',
//         updatedAt: '2025-01-25T09:10:48.920Z'
//       },
//       quantity: 6,
//       selectedColor: 'Red',
//       selectedSize: 'M',
//       isExist: false,
//       countItems: 1
//     },
//     {
//       id: '6794aa98ee718706294ea2e9',
//       item: {
//         _id: '6794aa98ee718706294ea200',
//         title: 'Cotton Shirt',
//         description: 'Comfortable and breathable cotton shirt for casual and office wear.',
//         price: 1299,
//         images: [Array],
//         category: 'Clothing',
//         sub_category: 'Shirt',
//         brand: 'BrandA',
//         stock: 90,
//         variants: [
//           {
//             color: 'White',
//             sizes: [ 
//               { size: 'M', stock: 40, _id: '6794aa98ee718706294ea2eb' },
//               { size: 'L', stock: 30, _id: '6794aa98ee718706294ea2ec' },
//               { size: 'XL', stock: 20, _id: '6794aa98ee718706294ea2ed' },
//             ],
//             _id: '6794aa98ee718706294ea2ea'
//           },
//           {
//             color: 'Black',
//             sizes: [ 
//               { size: 'M', stock: 30, _id: '6794aa98ee718706294ea2ef' },
//               { size: 'L', stock: 40, _id: '6794aa98ee718706294ea2f0' },
//               { size: 'XL', stock: 20, _id: '6794aa98ee718706294ea2f1' },
//             ],
//             _id: '6794aa98ee718706294ea2ee'
//           }
//         ],
//         ratings: [Object],
//         __v: 0,
//         createdAt: '2025-01-25T09:10:48.923Z',
//         updatedAt: '2025-01-25T09:10:48.923Z'
//       },
//       quantity: 6,
//       selectedColor: 'Black',
//       selectedSize: 'L',
//       isExist: false,
//       countItems: 1
//     }
//   ]








    //   async function getAllDetails(data) {
    //       let ids = await data.map(async (a) => {
    //         return await Product.findById(a.item._id)
    //       })
    //       return await Promise.all(ids)
    //           .then(result => {
    //             return result
    //           })
    //   }
  
    //   let getDetails = await getAllDetails(data);
    //   // console.log('i')
    //   // console.log(getDetails);
    //   let idsOfGetDetails = new Map(getDetails.filter(x => x!== null).map(x => [x._id.toString(),x.stock]));
    //   console.log(idsOfGetDetails)
    //   let anyUpdate = false;
  
    //   data.forEach(obj => {
    //       if(obj.item.stock > idsOfGetDetails.get(aId) || !idsOfGetDetails.has(aId)) {
    //         obj.item.stock = idsOfGetDetails.get(aId) || 0;
    //         anyUpdate = true;
    //       }
    //   })