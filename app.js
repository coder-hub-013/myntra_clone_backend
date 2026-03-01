const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
app.use(cors())
app.use(cookieParser());
app.use(express.json());

//models
const Product = require('./models/productSchema');
const User = require('./models/userSchema');
const Address = require('./models/addressSchema');
const Reserved = require('./models/reservedSchema');
const Order = require('./models/orderSchema');
const Wishlist = require('./models/wishlistSchema');
const { beautyProducts, fashionProducts, luxuryProducts, menLuxuryProducts, womenLuxuryProducts, products, electronicProducts, luxuryFootwear, luxuryWatches } = require('./info');


//mongodb connection
const uri = 'mongodb://localhost:27017/firstprojectecommerce';
main()
  .then(() => {
    console.log("Connected to mongodb")
  })
  .catch((err) => {
    console.log(err);
  })
async function main() {
  await mongoose.connect(uri)
}


// app.get("/",(req,res) => {
//     res.send("Hello i am root")
// })

app.get('/', async (req, res) => {

  // beautyProducts.map(a => {
  //   await 
  // })

  // console.log(products)

  // let insertData = await Product.insertMany(electronicProducts);
  // luxuryProducts,menLuxuryProducts,womenLuxuryProducts,products ,electronicProducts,luxuryFootwear,luxuryWatches

  return res.json({message:products})

  let data = new Product({
    title:"New Data title",
    description:'New Data women',
    price:120,
    images:['new1','new2'],
    category:"Footwear",
    sub_category:"Men's Shoes",
    brand:"ElegantFeet",
    stock:5,
    variants:[
      {
        color: "Black",
        sizes: [
          { size: "8", stock: 1 },
          { size: "9", stock: 1 },
          { size: "10", stock: 1 },
        ]
      },
      {
        color: "Red",
        sizes: [
          { size: "8", stock: 0 },
          { size: "9", stock: 1 },
          { size: "10", stock: 1 },
        ]
      },
    ],
    ratings:{
      average:5,
      count:2
    }
  })
  // await data.save()
  return res.send(data);


  // console.log(req.query);
  // const query = req.query.q || 'men';
  // const page = parseInt(req.query.page) || 1;

  // const regexQuery = new RegExp(`\\b${query}\\b`, 'i');
  // console.log(regexQuery);

  // let data = await Product.find({
  //   $or: [
  //     { title: { $regex: regexQuery } },
  //     { description: { $regex: regexQuery } },
  //     { category: { $regex: regexQuery } },
  //     { sub_category: { $regex: regexQuery } },
  //   ]
  // })
  //   .limit(10)
  //   .skip((page - 1) * 10)

  // // console.log(data);
  // return res.json('dsklnm')






  // console.log("I am triggered");
  // return res.send("Done / ")
  // const product = await Product.find();
  // console.log(product);

  // try {
  //   const product = await Product.create({
  //     title: "00",
  //     description: "Men White Slim Fit Casual Shirt",
  //     price: 1399,
  //     images: ['Highlander_1.jpg', 'Highlander_2.jpg', 'Highlander_3.jpg', 'Highlander_4.jpg', 'Highlander_5.jpg', 'Highlander_6.jpg', 'Highlander_7.jpg', 'Highlander_8.jpg'],
  //     brand: "HIGLANDER",
  //     category: ['nnn'],
  //     sub_category: 'men0 shirts',
  //     ratings: { average: 5, count: 1 },
  //     variants: [
  //       { color: 'red', sizes: [{ size: '39', stock: 5 }, { size: '40', stock: 5 }, { size: '42' }, { size: '44', stock: 5 }] },
  //       { color: 'blue', sizes: [{ size: '39', stock: 5 }, { size: '40', stock: 5 }, { size: '42' }, { size: '44', stock: 5 }] },
  //       { color: 'black', sizes: [{ size: '39', stock: 5 }, { size: '40', stock: 5 }, { size: '42' }, { size: '44', stock: 5 }] },
  //       { color: 'white', sizes: [{ size: '39', stock: 5 }, { size: '40', stock: 5 }, { size: '42' }, { size: '44', stock: 5 }] },
  //     ],
  //     stock: 60,
  //   });
  //   // await product.save()
  // } catch (error) {
  //   console.log(error.message)
  // }

  // const product = await Product.find({});
  // console.log(product)

  res.json('{data:product}');

  // Product.insertMany(beautyProducts) 
  //     .then((docs) => {
  //         console.log("Inserted products")
  //     })
  //     .catch((err) => {
  //         console.log(err)
  //     })


  // const result = await Product.aggregate([
  //     {
  //       $match: {
  //         category: { $in: ['Electronics', 'Accessories', 'Clothing', 'Makeup', 'Footwear'] }
  //       }
  //     },
  //     {
  //       $group: {
  //         _id: "$category",
  //         products: { $push: "$$ROOT" }
  //       }
  //     },
  //     {
  //       $project: {
  //         _id: 0,
  //         category: "$_id",
  //         products: { $slice: ["$products", 5] }  // Limit to 5 products per category
  //       }
  //     }
  //   ]);
  // console.log(result);
  // res.send(result);
});

// const getProductByTitle = async (title) => {
//   try {
//     const product = await Product.findOne({ title: title });
//     if (!product) {
//       console.log("No product found with that title");
//       return null;
//     }
//     return product;
//   } catch (err) {
//     console.error("Error fetching product:", err);
//   }
// };
// getProductByTitle("Luxury Leather Handbag").then(product => console.log(product));




const addImageToProduct = async (title, imageUrl) => {
  try {
    // find product by title
    const product = await Product.findOne({ title: title });

    if (!product) {
      console.log("❌ Product not found");
      return null;
    }

    // push new image to images array
    product.images.push(imageUrl);

    // save the updated product
    await product.save();

    console.log("✅ Image added successfully");
    return product;
  } catch (err) {
    console.error("Error updating product:", err);
  }
};

// Example usage  //LuxuryLeatherHandbag_image1
// addImageToProduct("Men's Designer Leather Boots", "MensDesignerLeatherBoots_image");









app.get('/getDetails', async (req, res) => {
  console.log('getDetails')
  const detail = await Product.findOne({ title: "HIGLANDER" });
  // console.log("detail");
  res.json(detail);
});

app.get('/getProductList', async (req, res) => {
  const { data } = req.query;
  const getData = await Product.find({
    $or: [
      { category: { $regex: /footwear/i } },  // Search in category
      { sub_category: { $regex: /footwear/i } }  // Search in subcategory
    ]
  });
  // console.log("getData");
  res.json(getData);
});

app.get('/homeProduct', async (req, res) => {
  console.log("I am Home PRoduct")
  const result = await Product.aggregate([
    {
      $match: {
        category: { $in: ['Luxury'] }
      }
    },
    {
      $group: {
        _id: "$category",
        products: { $push: "$$ROOT" }
      }
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        products: { $slice: ["$products", 5] }  // Limit to 5 products per category
      }
    }
  ]);
  console.log(result);
  res.send(result);
});

app.get('/fetchClickedCategory', async (req, res) => {
  console.log(req.query);
  const query = req.query.q || 'men';
  const page = parseInt(req.query.page) || 1;

  const regexQuery = new RegExp(`\\b${query}\\b`, 'i');
  console.log(regexQuery);

  Product.find({
    $or: [
      { title: { $regex: regexQuery } },
      { description: { $regex: regexQuery } },
      { category: { $regex: regexQuery } },
      { sub_category: { $regex: regexQuery } },
    ]
  })
    .limit(10)
    .skip((page - 1) * 10)
    .then(products => {
      console.log(products);
      res.json(products);
    })
    .catch(err => {
      console.log(err);

      // Send a proper error response
      res.status(500).json({ message: 'An error occurred while fetching products', error: err.message });
    });
});




// Product.find({
//   $or:[
//     {title:{$regex: /\bwomen\b/i}},
//     {description:{$regex: /\bwomen\b/i}},
//     {category:{$regex: /\bwomen\b/i}},
//     {sub_category:{$regex: /\bwomen\b/i}},
//   ]
// })
// .then(products => {
//   console.log(products);
// })
// .catch(err => {
//   console.log(err);
// })


//signup
app.post('/route/signup',async (req,res) => {
  console.log(req.body)
  try {
      if(req.body.data.email && req.body.data.password && req.body.data.username) {
          const usersEamilExist = await User.findOne({email:req.body.data.email});
          if(usersEamilExist) {
              return res.status(500).json({message:"Email already exist"})             
          }else {
              const hashSalt = await bcrypt.genSalt(10);
              const newPassword = await bcrypt.hash(req.body.data.password,hashSalt);
  
              console.log("I")
              const newUser = await User({username:req.body.data.username,email:req.body.data.email,password:newPassword});
              const savedUser = await newUser.save();
              const savedUserId = savedUser._id;
              const token = await jwt.sign({username:savedUserId},"helloiamnewincoding");
              savedUser.token = token;
              await savedUser.save();
  
              // console.log(newUser);  
              res.status(200).json({message:"Sign up successfullly", token:token, user: {id:savedUser._id }});//email:savedUser.email,username:savedUser.username
          }
      } else {
          return res.status(500).json({message:"bad request"})
      }
  } catch (error) {
      console.log(error);
      res.status(500).json({message:"Something Went Wrong"});
  }
});

//login
app.post('/route/login',async (req,res) => {
  console.log(req.body)
  try {
      if(req.body.data.email && req.body.data.password) {
          // console.log(req.body.data.email," + ", req.body.data.password);
          const userExist = await User.findOne({email:req.body.data.email});
          // console.log(userExist);
          if(!userExist) {
            console.log("EEEEEEE")
              return res.status(500).json({message:"Email not found"})
          }
  
          const comparedPassword = await bcrypt.compare(req.body.data.password,userExist.password); 
          if(comparedPassword) {
              const token = await jwt.sign({username:userExist._id},"helloiamnewincoding",{ expiresIn: '1h' } );
              userExist.token = token;
              await userExist.save();

              // res.status(200).json({message:"Sign up successfullly", token:token, user: {id:savedUser._id }});//email:savedUser.email,username:savedUser.username


              console.log("IIII")
              res.status(200).json({message:"Login Successfully", token:token, user: {id:userExist._id}});//, email:userExist.email,username:userExist.username
  
          } else {
              res.status(401).json({message:"Incorrect Password"});
          }
      }else {
          return res.status(500).json({message:"Something went wrong"})
      }
  } catch (error) {
      console.log(error);
      res.status(500).json({message:"Something went wrong"})
  }
});

app.post('/route/address', async (req, res) => {
  console.log(req.body)
  try {
    if(!req.body.formData.name || req.body.formData.name.trim() == '') return res.status(500).json({message:'name is required'});
  if(!req.body.formData.mobileNumber || req.body.formData.mobileNumber.trim() =='') return res.status(500).json({message:'mobileNumber is required'});
  if(!req.body.formData.country || req.body.formData.country.trim() =='') return res.status(500).json({message:'country is required'});
  if(!req.body.formData.state || req.body.formData.state.trim() =='') return res.status(500).json({message:'state is required'});
  if(!req.body.formData.city || req.body.formData.city.trim() =='') return res.status(500).json({message:'city is required'});
  if(!req.body.formData.street || req.body.formData.street.trim() =='') return res.status(500).json({message:'street is required'});
  if(!req.body.formData.zipCode || req.body.formData.zipCode.trim() =='') return res.status(500).json({message:'zipCode is required'});
  console.log(req.body.formData.country)
  console.log('Address')
  let isExistUser = await User.findById(req.body.isLogin.user.id);
  console.log(isExistUser);
  if(!isExistUser) {
    return res.status(500).json({message:"User not found"})
  }
    const newAddress = await Address({
            name:req.body.formData.name,
            mobileNumber:req.body.formData.mobileNumber,
            country:req.body.formData.country,
            state:req.body.formData.state,
            city:req.body.formData.city,
            user_id:req.body.isLogin.user.id,
            street:req.body.formData.street,
            zipCode:req.body.formData.zipCode
    });
    const savedUser = await newAddress.save();
    console.warn(savedUser,'---------------------------------savwrfxf--s');

  res.json({ message:'Address Saved successfully',savedUser: savedUser })
  } catch (error) {
    res.status(500).json({messahe:'Something went wrong'})
  }
});

app.post('/route/all-address',async(req,res) => {
    console.log(req.body);
    if(!req.body || !req.body.id) {
      return res.status(500).json({message:'id not found'})
    }
    try {
        let isExist = await User.findById(req.body.id);//req.body.id
        // console.log(isExist,'------------------------')
        if(!isExist) {
          return res.status(500).json({message:'user not found'})
        }
        let isAddressExist = await Address.find({user_id:req.body.id});
        // console.log(isAddressExist,'[[[[[[[[');//67baa424cd5b9af0aece700b
        if(!isAddressExist) {
          return res.status(500).json({message:'address not found'})
        }
        // console.log(isAddressExist,'----------');//67baa424cd5b9af0aece700b
        console.log("all address")
        res.status(200).json({message:"done",isAddressExist:isAddressExist})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:'Something went wrong'})
    }
});

app.post('/route/isStockAvailable',async (req,res) => {
    console.log(req.body,'------------406---stock');
    let data = req.body;
    async function getAllDetails(data) {
        let ids = await data.map(async (a) => {
          return await Product.findById(a.item._id)
        })
        return await Promise.all(ids)
            .then(result => {
              return result
            })
    }
    
    let getDetails = await getAllDetails(req.body);
    let newGetDetails = getDetails.filter(x => x!== null)//.map(x => x._id.toString());
    let ids = getDetails.filter(x => x!== null).map(x => x._id.toString());
    data.forEach(obj => {
      if(!ids.includes(obj.item._id)) {
        obj.item.stock = 0
        obj.item.variants = []
        newGetDetails.push(obj.item)
      }
    })
    // 
    // console.log(newGetDetails,'-----------')
    data.map(a => {
      newGetDetails.map(b => {
        if(a.item._id == b._id) {
          a.item = b;
        }
      })
    })

    console.log(data,'-----------')
    return res.status(200).json(data)



    // // console.log('i')
    // let idsOfGetDetails = new Map(getDetails.filter(x => x!== null).map(x => [x._id.toString(),x.stock]));
    // console.log(idsOfGetDetails)
    // let anyUpdate = false;

    // data.forEach(obj => {
    //     let aId = obj.item._id.toString();
    //     if(obj.item.stock > idsOfGetDetails.get(aId) || !idsOfGetDetails.has(aId)) {
    //       obj.item.stock = idsOfGetDetails.get(aId) || 0;
    //       anyUpdate = true;
    //     }
    // })

    // data.map(dataVariant => {
    //   getDetails.map(detail => {
    //     if(dataVariant.item.variants.length > 0 && dataVariant.item?._id == detail._id) {
    //       // dataVariant.item.variants.map(dataStock => {
    //       //   getDetails.variants.map(detailStock => {
    //       //     if(dataVariant.selectedColor == detailStock.color) {

    //       //     }
    //       //   })
    //       // })
    //       detail.map(detailVariant => {
    //           if(detailVariant.color == dataVariant.selectedColor) {
    //               detailVariant.map(sizes => {
    //                 if(sizes.size == dataVariant.selectedSize) {
    //                     if(dataVariant.quantity > sizes.stock) {
                            
    //                     }
    //                 }
    //               })
    //           }
    //       })
          
    //     }
    //   })
    // })
    

    // data.map(isAvailable => {
    //   getDetails.map(isAvailable1 => {
    //       if(isAvailable.item._id == isAvailable1.item._id) {
    //           if(isAvailable.item.stock < isAvailable1.item.stock) {
    //               anyUpdate = true;
    //               isAvailable.item.stock = isAvailable1.item.stock
    //           }

    //       }
    //   })
    // })
    

    // let findAllId = await Product.findById
    // return res.status(200).json('a')
});



let data1 = {
  data: {
    allItem: [
      
        {
          id: '67c1a22ae0a4000f50a13b42',
          item: {
            ratings: [Object],
            _id: '67c1a22ae0a4000f50a13b42',
            title: "Men's Jeans",
            description: 'Blue denim jeans with a slim fit and stretch fabric for comfort.',
            price: 1299,
            images: [Array],
            category: 'Clothing',
            sub_category: 'Jeans',
            brand: 'BrandZ',
            stock: 80,
            variants: [
              {
                color: 'Blue',
                sizes: [ 
                  {
                    size: '30',
                    stock: 30,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b44'
                  },
                  {
                    size: '32',
                    stock: 30,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b45'
                  },
                  {
                    size: '34',
                    stock: 20,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b46'
                  }
                ],
                _id: '67c1a22ae0a4000f50a13b43'
              }
            
            ],
            __v: 0,
            createdAt: '2025-02-28T11:46:50.451Z',
            updatedAt: '2025-02-28T11:46:50.451Z'
          },
          quantity: 1,
          selectedColor: 'Blue',
          selectedSize: '32',
          isExist: true,
          countItems: 3
        },
        {
          id: '67c1a22ae0a4000f50a13b38',
          item: {
            ratings: [Object],
            _id: '67c1a22ae0a4000f50a13b38',
            title: 'Slim Fit T-Shirt',
            description: 'A comfortable and stylish slim fit t-shirt for casual outings.',
            price: 799,
            images: [Array],
            category: 'Clothing',
            sub_category: 'T-Shirt',
            brand: 'BrandX',
            stock: 200,
            variants: [
              {
                color: 'Red',
                sizes: [ 

                  {
                    size: 'S',
                    stock: 50,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b3a'
                  },
                  {
                    size: 'M',
                    stock: 30,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b3b'
                  },
                  {
                    size: 'L',
                    stock: 20,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b3c'
                  }
                 ],
                _id: '67c1a22ae0a4000f50a13b39'
              },
              {
                color: 'Blue',
                sizes: [ 

                  {
                    size: 'S',
                    stock: 50,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b3e'
                  },
                  {
                    size: 'M',
                    stock: 30,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b3f'
                  },
                  {
                    size: 'L',
                    stock: 20,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b40'
                  }
                  

                 ],
                _id: '67c1a22ae0a4000f50a13b3d'
              }
            ],
            __v: 0,
            createdAt: '2025-02-28T11:46:50.450Z',
            updatedAt: '2025-02-28T11:46:50.450Z'
          },
          quantity: 5,
          selectedColor: 'Red',
          selectedSize: 'M',
          isExist: true,
          countItems: 3
        },
        {
          id: '67c1a22ae0a4000f50a13b65',
          item: {
            ratings: [Object],
            _id: '67c1a22ae0a4000f50a13b65',
            title: 'Winter Jacket',
            description: 'Insulated winter jacket for cold weather, with adjustable hoods.',
            price: 2499,
            images: [Array],
            category: 'Clothing',
            sub_category: 'Outerwear',
            brand: 'ColdTech',
            stock: 70,
            variants: [
              {
                color: 'Navy Blue',
                sizes: [ 
                  {
                    size: 'L',
                    stock: 30,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b67'
                  },
                  {
                    size: 'XL',
                    stock: 40,
                    reservedStock: 0,
                    _id: '67c1a22ae0a4000f50a13b68'
                  }
                ],
                _id: '67c1a22ae0a4000f50a13b66'
              }
            ],
            __v: 0,
            createdAt: '2025-02-28T11:46:50.453Z',
            updatedAt: '2025-02-28T11:46:50.453Z'
          },
          quantity: 2,
          selectedColor: 'Navy Blue',
          selectedSize: 'XL',
          isExist: true,
          countItems: 3
        }
      
    ],
    selectedAddress: {
      _id: '67c1a532ead3c02034ce3275',
      user_id: '67baa424cd5b9af0aece700b',
      street: 'New album',
      city: 'New York',
      state: 'New ObjectId',
      country: 'New address',
      zipCode: 'New song',
      isDefault: false,
      name: 'New Address',
      mobileNumber: 9573698028,
      __v: 0
    }
  },
  isLogin: {
    message: 'Login Successfully',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6IjY3YmFhNDI0Y2Q1YjlhZjBhZWNlNzAwYiIsImlhdCI6MTc0MDc0Mzc0NywiZXhwIjoxNzQwNzQ3MzQ3fQ.D7LgKXlM5JCxjwA6s_1nKUSAtqWnoBcloJooaIR1QPo',
    user: { id: '67baa424cd5b9af0aece700b' }
  }
}


app.post('/route/payment',async (req,res) => {

  try {
    console.log(req.body.data.allItem)
    let productIds = req.body.data.allItem.reduce((acc,obj) => {
      acc[obj.item._id] = {quantity:obj.quantity,selectedColor:obj.selectedColor,selectedSize:obj.selectedSize,price:obj.item.price,title:obj.item.title}//image:obj.item.images[0]
      return acc;
    },{});
    console.log(productIds)
    Object.entries(productIds).forEach(([key,value]) => {
      console.log(`Key ${key}, Value ${value.quantity}`)
    })
  
    async function getAllDetails(productIds) {
        let savedPromises = Object.entries(productIds).map(async([key,value]) => {
            let itemData = await Product.findById(key);
            // console.log(itemData,'------itemData--')
            if(itemData._id == null) {
              return res.status(400).json({message:'product not found'});
            }
            if(itemData._id == key) {
              // itemData.stock += value.quantity;
              itemData.stock -= value.quantity;
              if(itemData.variants.length > 0 && (value.selectedColor !== null || value.selectedSize != null)) {
              itemData.variants.map(b => {
                if(b.color == value.selectedColor) {
                  b.sizes.map(c => {
                    // console.log(c,'----c--')
                    if(c.size == value.selectedSize) {
                      // c.stock += value.quantity
                      // c.reservedStock -= value.quantity
                      c.stock -= value.quantity
                      c.reservedStock += value.quantity
                    }
                  })
                }
              })
              }
            }
            return itemData.save();
        })
  
      return await Promise.all(savedPromises)
             .then(async(result) => {
              const addData = new Reserved({
                reserverData: productIds,//req.body.data.allItem
                // reserverData: req.body.data.allItem,
                user_id:req.body.isLogin.user.id,
                address_id:req.body.data.selectedAddress._id
              })
           
              await addData.save();
              console.log(addData)
              return addData._id
              // return result;
             })
             .catch(error => {
              return ('error-------------------------',error)
             })
    }
    const details = await getAllDetails(productIds);
    console.log(details);
    res.status(200).json({message:'Reserver stock',id:details})

  } catch (error) {
    return res.status(500).json({message:'Something went wrong'})
  }
})

app.post('/route/after-payment',async(req,res) => {
    console.log(req.body,'--------------/route/after-payment-----------');
    // let c= { data: 'fail', reserverId: null, price:null, id: };
    try {
        if(!req.body.reserverId) {
            return res.status(500).json({message:"Reserved Id not found"})
        }
        const getReservedData = await Reserved.findById(req.body.reserverId);
        if(!getReservedData) {
          console.log('id not found in reserved database')
          return res.status(410).json({message:'id not found in reserved database'})
        }
        console.log(getReservedData,'-------getReservedData------/route/after-payment------879')

        async function getAllDetails(getReservedData,data,price,id) {
          console.log(getReservedData.reserverData,'----------------------891---')
          let savedPromises = Object.entries(getReservedData.reserverData).map(async([key,value]) => {
              let itemData = await Product.findById(key);
              // console.log(itemData,'------itemData--')
              if(itemData._id == null) {
                throw new Error('product not found')
              }
              if(itemData._id == key && data == 'success') {
                if(itemData.variants.length > 0 && (value.selectedColor !== null || value.selectedSize != null)) {
                itemData.variants.map(b => {
                  if(b.color == value.selectedColor) {
                    b.sizes.map(c => {
                      // console.log(c,'----c--')
                      if(c.size == value.selectedSize) {
                        c.reservedStock -= value.quantity
                      }
                    })
                  }
                })
                }
              } else if(itemData._id == key && data == 'fail') {
                itemData.stock += value.quantity;
                if(itemData.variants.length > 0 && (value.selectedColor !== null || value.selectedSize != null)) {
                itemData.variants.map(b => {
                  if(b.color == value.selectedColor) {
                    b.sizes.map(c => {
                      // console.log(c,'----c--')
                      if(c.size == value.selectedSize) {
                        c.stock += value.quantity
                        c.reservedStock -= value.quantity
                      }
                    })
                  }
                })
                }
              }
              return itemData.save();
          })
    
           return await Promise.all(savedPromises)
               .then(async(result) => {
                console.log(data,'---------------------931')
                if(data == 'success') {
                  console.log('i am success')
                  console.log(getReservedData,'-------------------')
                  const itemsArray = Object.values(getReservedData.reserverData).map((item) => ({
                    product_id: new mongoose.Types.ObjectId(item.id),
                    quantity : Number(item.quantity),
                    price:Number(item.price),
                    title:item.title.toString(),
                    // image:
                  }));
                  console.log(itemsArray,'------------itemsArray ---937')
                  console.log(id,price,getReservedData.address_id,'------------itemsArray ---937')

                  const newOrder = new Order({
                    user_id:id,
                    items:itemsArray,
                    total_price:Number(price),
                    address_id:getReservedData.address_id
                  })
                  console.log(newOrder,'------newOrder-------------')
                  await newOrder.save();
                  console.log(newOrder,'--------newOrder2-----------')
                }
                const removeData = await Reserved.findByIdAndDelete(req.body.reserverId); 
                if(!removeData) {
                  return new Error('Something wrong in remove data')
                }
                return removeData
               })
               .catch(error => {
                return ('error-------------------------',error)
               })
        }

        let details = await getAllDetails(getReservedData,req.body.data,req.body.price,req.body.id);
        if(!details) {
          throw new Error('details missing')
        }
        return res.status(200).json({message:`payment was ${req.body.data}`})

    } catch (error) {
        console.log('---after-payment------927-----',error)
        return res.status(500).json({message:'Something went wrong'})
    }
});

app.post('/route/order',async(req,res) => {
    try {
      let data = await Order.find({user_id:req.body.id})//.populate({path:'items',populate:{path:'title'}});
      return res.status(200).json({message:'Order get successfully',data:data});
    } catch (error) {
      console.log('error')
      return res.status(500).json({message:'Something went wromg'});
    }
});

app.post('/route/add-wishlist',async(req,res) => {
  try {
    // console.log(req.body);
    if((!req.body.user_id) || (!req.body.product_id)) {
      return res.status(400).json({message:'Data must be accurate'})
    }
    let wishListData = await Wishlist.findOne({user_id:req.body.user_id});
    // console.log(wishListData)
    if(!wishListData) {
      const newWishlist = new Wishlist({
        user_id : new mongoose.Types.ObjectId(req.body.user_id),
        products : [{product_id:new mongoose.Types.ObjectId(req.body.product_id)}]
      })
      await newWishlist.save();
    } else {
      let isExist = wishListData.products.some((a) => a.product_id.equals(new mongoose.Types.ObjectId(req.body.product_id)))
      if(!isExist) {
        wishListData.products.push({product_id:new mongoose.Types.ObjectId(req.body.product_id)})
      }
      await wishListData.save()
    }
    let productData = await Product.findById(req.body.product_id);
    if(!productData) {
      return res.status(400).json({message:'Product not found'})
    }
    let wishlistData = await Wishlist.findOne({user_id:req.body.user_id});
      if(!wishlistData) {
        return res.status(200).json({message:wishlistData});
      }
      async function getData(wishListData) {
        let productDetail = wishListData.products.map(async(a) => {
          let productData = await Product.findById(a.product_id)
          return productData
        })
        return await Promise.all(productDetail)
            .then(result => {
                return result;
            })
            .catch(error => {
              throw new Error(error)
            })
      }
      let data = await getData(wishlistData)
      // console.log(data,'-')
      return res.status(200).json({message:'Item added successfully in wishlist',data:data});
  } catch (error) {
    return res.status(500).json({message:'Something went wrong'});
  }
});

app.post('/route/remove-wishlist',async(req,res) => {
  try {
    console.log(req.body);
    if((!req.body.user_id) || (!req.body.product_id)) {
      return res.status(400).json({message:'Data must be accurate'})
    }
    let wishListData = await Wishlist.findOne({user_id:req.body.user_id});
    wishListData.products = wishListData.products.filter(product => product.product_id.toString() !== req.body.product_id);
    await wishListData.save()
    console.log(wishListData,'-')
      return res.status(200).json({message:'Remove successfully'});
  } catch (error) {
    return res.status(200).json({message:'Something went wrong'});
  }
});

app.post('/route/wishlist',async(req,res) => {
    try {
      console.log(req.body);
      let wishListData = await Wishlist.findOne({user_id:req.body.user_id});
      if(!wishListData) {
        return res.status(200).json({message:wishListData});
      }
      async function getData(wishListData) {
        let productDetail = wishListData.products.map(async(a) => {
          let productData = await Product.findById(a.product_id)
          return productData
        })
        return await Promise.all(productDetail)
            .then(result => {
                return result;
            })
            .catch(error => {
              throw new Error(error)
            })
      }
      let data = await getData(wishListData)
      // console.log(data,'-')
      return res.status(200).json({message:data});
    } catch (error) {
      return res.status(500).json({message:'Something went wrong'});
    }
})

app.listen(8080, () => {
  console.log("Server is listing")
})










// [
//   {
//     id: '6794aa98ee718706294ea2de',
//     item: {
//       _id: '6794aa98ee718706294ea2de',
//       title: 'Leather Wallet',
//       description: 'Genuine leather wallet with multiple card slots and a coin pocket.',
//       price: 1499,
//       images: [Array],
//       category: 'Accessories',
//       sub_category: 'Wallet',
//       brand: 'BrandY',
//       stock: 50,
//       variants: [],
//       ratings: [Object],
//       __v: 0,
//       createdAt: '2025-01-25T09:10:48.922Z',
//       updatedAt: '2025-01-25T09:10:48.922Z'
//     },
//     quantity: 1,
//     selectedColor: null,
//     selectedSize: null,
//     isExist: true,
//     countItems: 1
//   },
//   {
//     id: '6794aa98ee718706294ea2d5',
//     item: {
//       _id: '6794aa98ee718706294ea2d5',
//       title: 'Slim Fit T-Shirt',
//       description: 'A comfortable and stylish slim fit t-shirt for casual outings.',
//       price: 799,
//       images: [Array],
//       category: 'Clothing',
//       sub_category: 'T-Shirt',
//       brand: 'BrandX',
//       stock: 100,
//       variants: [Array],
//       ratings: [Object],
//       __v: 0,
//       createdAt: '2025-01-25T09:10:48.920Z',
//       updatedAt: '2025-01-25T09:10:48.920Z'
//     },
//     quantity: 6,
//     selectedColor: 'Red',
//     selectedSize: 'M',
//     isExist: false,
//     countItems: 1
//   },
//   {
//     id: '6794aa98ee718706294ea2e9',
//     item: {
//       _id: '6794aa98ee718706294ea2e9',
//       title: 'Cotton Shirt',
//       description: 'Comfortable and breathable cotton shirt for casual and office wear.',
//       price: 1299,
//       images: [Array],
//       category: 'Clothing',
//       sub_category: 'Shirt',
//       brand: 'BrandA',
//       stock: 90,
//       variants: [Array],
//       ratings: [Object],
//       __v: 0,
//       createdAt: '2025-01-25T09:10:48.923Z',
//       updatedAt: '2025-01-25T09:10:48.923Z'
//     },
//     quantity: 6,
//     selectedColor: 'Black',
//     selectedSize: 'L',
//     isExist: false,
//     countItems: 1
//   }
// ]