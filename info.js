const products = [
    {
      title: "Slim Fit T-Shirt",
      description: "A comfortable and stylish slim fit t-shirt for casual outings.",
      price: 799,
      images: ["image1.jpg", "image2.jpg", "image3.jpg"],
      category: "Clothing",
      sub_category: "T-Shirt",
      brand: "BrandX",
      stock: 200,
      variants: [
        {
          color: "Red",
          sizes: [
            { size: "S", stock: 50 },
            { size: "M", stock: 30 },
            { size: "L", stock: 20 },
          ]
        },
        {
          color: "Blue",
          sizes: [
            { size: "S", stock: 50 },
            { size: "M", stock: 30 },
            { size: "L", stock: 20 },
          ]
        }
      ],
      ratings: {
        average: 4.5,
        count: 120
      },
    },
    {
      title: "Leather Wallet",
      description: "Genuine leather wallet with multiple card slots and a coin pocket.",
      price: 1499,
      images: ["wallet1.jpg", "wallet2.jpg", "wallet3.jpg"],
      category: "Accessories",
      sub_category: "Wallet",
      brand: "BrandY",
      stock: 50,
      variants: [],
      ratings: {
        average: 4.7,
        count: 200
      },
    },
    {
      title: "Men's Jeans",
      description: "Blue denim jeans with a slim fit and stretch fabric for comfort.",
      price: 1299,
      images: ["jeans1.jpg", "jeans2.jpg", "jeans3.jpg"],
      category: "Clothing",
      sub_category: "Jeans",
      brand: "BrandZ",
      stock: 80,
      variants: [
        {
          color: "Blue",
          sizes: [
            { size: "30", stock: 30 },
            { size: "32", stock: 30 },
            { size: "34", stock: 20 },
          ]
        }
      ],
      ratings: {
        average: 4.2,
        count: 150
      },
    },
    {
      title: "Bluetooth Earbuds",
      description: "Wireless Bluetooth earbuds with noise cancellation and superior sound quality.",
      price: 1999,
      images: ["earbuds1.jpg", "earbuds2.jpg", "earbuds3.jpg"],
      category: "Electronics",
      sub_category: "Earphones",
      brand: "AudioPro",
      stock: 200,
      variants: [],
      ratings: {
        average: 4.6,
        count: 350
      },
    },
    {
      title: "Smartphone Case",
      description: "Shockproof and slim-fit phone case for all major smartphone models.",
      price: 699,
      images: ["case1.jpg", "case2.jpg", "case3.jpg"],
      category: "Accessories",
      sub_category: "Phone Case",
      brand: "CaseMaster",
      stock: 150,
      variants: [
        {
          color: "Black",
          sizes: [
            {stock:50}
          ]
        },
        {
          color: "Red",
          sizes: [
            {stock:100}
          ]
        }
      ],
      ratings: {
        average: 4.0,
        count: 80
      },
    },
    {
      title: "Smartwatch",
      description: "Fitness smartwatch with heart rate monitor, sleep tracker, and notifications.",
      price: 3499,
      images: ["watch1.jpg", "watch2.jpg", "watch3.jpg"],
      category: "Electronics",
      sub_category: "Smartwatch",
      brand: "FitTrack",
      stock: 60,
      variants: [],
      ratings: {
        average: 4.3,
        count: 250
      },
    },
    {
      title: "Cotton Shirt",
      description: "Comfortable and breathable cotton shirt for casual and office wear.",
      price: 1299,
      images: ["shirt1.jpg", "shirt2.jpg", "shirt3.jpg"],
      category: "Clothing",
      sub_category: "Shirt",
      brand: "BrandA",
      stock: 90,
      variants: [
        {
          color: "White",
          sizes: [
            { size: "M", stock: 10 },
            { size: "L", stock: 10 },
            { size: "XL", stock: 10 },
          ]
        },
        {
          color: "Black",
          sizes: [
            { size: "M", stock: 30 },
            { size: "L", stock: 10 },
            { size: "XL", stock: 20 },
          ]
        }
      ],
      ratings: {
        average: 4.4,
        count: 200
      },
    },
    {
      title: "Electric Kettle",
      description: "1.7L electric kettle with automatic shutoff and fast boiling technology.",
      price: 799,
      images: ["kettle1.jpg", "kettle2.jpg", "kettle3.jpg"],
      category: "Home Appliances",
      sub_category: "Kitchen",
      brand: "HomePro",
      stock: 120,
      variants: [],
      ratings: {
        average: 4.1,
        count: 90
      },
    },
    {
      title: "Gaming Mouse",
      description: "Ergonomic gaming mouse with customizable RGB lighting and 7 buttons.",
      price: 899,
      images: ["mouse1.jpg", "mouse2.jpg", "mouse3.jpg"],
      category: "Electronics",
      sub_category: "Computer Accessories",
      brand: "GameGear",
      stock: 150,
      variants: [],
      ratings: {
        average: 4.5,
        count: 220
      },
    },
    {
      title: "Power Bank",
      description: "Portable power bank with 10,000mAh capacity, compatible with smartphones and tablets.",
      price: 1199,
      images: ["powerbank1.jpg", "powerbank2.jpg", "powerbank3.jpg"],
      category: "Electronics",
      sub_category: "Mobile Accessories",
      brand: "ChargeMax",
      stock: 180,
      variants: [],
      ratings: {
        average: 4.8,
        count: 300
      },
    },
    {
      title: "Laptop Sleeve",
      description: "Stylish and durable laptop sleeve for 15-inch laptops.",
      price: 599,
      images: ["sleeve1.jpg", "sleeve2.jpg", "sleeve3.jpg"],
      category: "Accessories",
      sub_category: "Laptop Bags",
      brand: "TechGuard",
      stock: 100,
      variants: [
        {
          color: "Grey",
          sizes: [
            {stock:50}
          ]
        },
        {
          color: "Blue",
          sizes: [
            {stock:50}
          ]
        }
      ],
      ratings: {
        average: 4.2,
        count: 140
      },
    },
    {
      title: "Formal Dress Shoes",
      description: "Black leather formal shoes for office and business meetings.",
      price: 2499,
      images: ["shoes1.jpg", "shoes2.jpg", "shoes3.jpg"],
      category: "Footwear",
      sub_category: "Men's Shoes",
      brand: "ElegantFeet",
      stock: 80,
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "8", stock: 30 },
            { size: "9", stock: 30 },
            { size: "10", stock: 20 },
          ]
        }
      ],
      ratings: {
        average: 4.6,
        count: 220
      },
    },
    {
      title: "Wireless Charger",
      description: "Fast wireless charging pad compatible with most smartphones.",
      price: 999,
      images: ["charger1.jpg", "charger2.jpg", "charger3.jpg"],
      category: "Electronics",
      sub_category: "Phone Accessories",
      brand: "PowerFlow",
      stock: 200,
      variants: [],
      ratings: {
        average: 4.3,
        count: 250
      },
    },
    {
      title: "Winter Jacket",
      description: "Insulated winter jacket for cold weather, with adjustable hoods.",
      price: 2499,
      images: ["jacket1.jpg", "jacket2.jpg", "jacket3.jpg"],
      category: "Clothing",
      sub_category: "Outerwear",
      brand: "ColdTech",
      stock: 70,
      variants: [
        {
          color: "Navy Blue",
          sizes: [
            { size: "L", stock: 30 },
            { size: "XL", stock: 40 },
          ]
        }
      ],
      ratings: {
        average: 4.5,
        count: 180
      },
    },
    {
      title: "Wireless Bluetooth Speaker",
      description: "Compact and powerful Bluetooth speaker with superior sound quality.",
      price: 1299,
      images: ["speaker1.jpg", "speaker2.jpg", "speaker3.jpg"],
      category: "Electronics",
      sub_category: "Speakers",
      brand: "SoundWave",
      stock: 150,
      variants: [],
      ratings: {
        average: 4.4,
        count: 310
      },
    },
    {
      title: "Women's Heels",
      description: "Stylish and elegant heels for formal occasions.",
      price: 1999,
      images: ["heels1.jpg", "heels2.jpg", "heels3.jpg"],
      category: "Footwear",
      sub_category: "Women's Shoes",
      brand: "GlamourWalk",
      stock: 90,
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "6", stock: 40 },
            { size: "7", stock: 30 },
            { size: "8", stock: 20 },
          ]
        }
      ],
      ratings: {
        average: 4.5,
        count: 250
      },
    },
    {
      title: "Smartphone Stand",
      description: "Adjustable smartphone stand for hands-free viewing.",
      price: 399,
      images: ["stand1.jpg", "stand2.jpg", "stand3.jpg"],
      category: "Electronics",
      sub_category: "Mobile Accessories",
      brand: "TechEase",
      stock: 250,
      variants: [],
      ratings: {
        average: 4.2,
        count: 180
      },
    },
    {
      title: "Cotton Sweatshirt",
      description: "Cozy and comfortable cotton sweatshirt perfect for winter wear.",
      price: 1599,
      images: ["sweatshirt1.jpg", "sweatshirt2.jpg", "sweatshirt3.jpg"],
      category: "Clothing",
      sub_category: "Sweatshirt",
      brand: "CozyWear",
      stock: 110,
      variants: [
        {
          color: "Gray",
          sizes: [
            { size: "M", stock: 40 },
            { size: "L", stock: 40 },
            { size: "XL", stock: 30 },
          ]
        }
      ],
      ratings: {
        average: 4.3,
        count: 210
      },
    }
  ];
  
const electronicProducts = [
    {
      title: "Smartphone 128GB",
      description: "A premium smartphone with high-resolution camera, long battery life, and fast processing.",
      price: 29999,
      category: "Electronics",
      sub_category: "Mobile Phones",
      brand: "TechElite",
      stock: 150,
      variants: [],
      ratings: { average: 4.7, count: 200 },
    },
    {
      title: "Wireless Noise Cancelling Headphones",
      description: "High-quality wireless headphones with noise-cancelling feature and superior sound quality.",
      price: 8999,
      category: "Electronics",
      sub_category: "Audio & Headphones",
      brand: "SoundMaster",
      stock: 100,
      variants: [],
      ratings: { average: 4.8, count: 150 },
    },
    {
      title: "4K Ultra HD Smart TV",
      description: "A 55-inch smart TV with 4K resolution and streaming services for an immersive viewing experience.",
      price: 44999,
      category: "Electronics",
      sub_category: "Home Appliances",
      brand: "VisionaryTech",
      stock: 50,
      variants: [],
      ratings: { average: 4.9, count: 120 },
    },
    {
      title: "Smartwatch with Heart Rate Monitor",
      description: "Stylish smartwatch with fitness tracking, heart rate monitor, and waterproof design.",
      price: 7999,
      category: "Electronics",
      sub_category: "Wearable Technology",
      brand: "FitTime",
      stock: 80,
      variants: [],
      ratings: { average: 4.7, count: 180 },
    },
    {
      title: "Bluetooth Smart Speaker",
      description: "Portable Bluetooth speaker with deep bass and 360-degree sound for any occasion.",
      price: 4999,
      category: "Electronics",
      sub_category: "Audio & Headphones",
      brand: "SoundSphere",
      stock: 120,
      variants: [],
      ratings: { average: 4.6, count: 250 },
    },
    {
      title: "Laptop 15.6-inch i7 Processor",
      description: "Powerful laptop with a 15.6-inch display, Intel i7 processor, and 512GB SSD for high performance.",
      price: 59999,
      category: "Electronics",
      sub_category: "Laptops & Computers",
      brand: "ProTech",
      stock: 40,
      variants: [],
      ratings: { average: 4.8, count: 70 },
    },
    {
      title: "Wireless Gaming Mouse",
      description: "A high-performance wireless gaming mouse with customizable buttons and RGB lighting.",
      price: 2499,
      category: "Electronics",
      sub_category: "Computer Accessories",
      brand: "GameMaster",
      stock: 200,
      variants: [],
      ratings: { average: 4.7, count: 300 },
    },
    {
      title: "Portable Power Bank 20000mAh",
      description: "A high-capacity portable power bank with fast charging support for all your devices.",
      price: 1599,
      category: "Electronics",
      sub_category: "Mobile Accessories",
      brand: "PowerMax",
      stock: 250,
      variants: [],
      ratings: { average: 4.6, count: 400 },
    },
    {
      title: "Smart Home Security Camera",
      description: "1080p HD smart home security camera with motion detection and real-time alerts.",
      price: 2999,
      category: "Electronics",
      sub_category: "Home Appliances",
      brand: "SafeHome",
      stock: 100,
      variants: [],
      ratings: { average: 4.7, count: 150 },
    },
    {
      title: "Air Fryer 5L Capacity",
      description: "A 5L air fryer for healthy cooking with no oil, easy-to-use and fast cooking time.",
      price: 3999,
      category: "Electronics",
      sub_category: "Home Appliances",
      brand: "HealthyCook",
      stock: 60,
      variants: [],
      ratings: { average: 4.8, count: 120 },
    },
  ];
  

const luxuryFootwear = [
    {
      title: "Men's Designer Leather Boots",
      description: "Handcrafted leather boots with a luxurious design, ideal for casual and formal wear.",
      price: 4999,
      category: "Luxury",
      sub_category: "Footwear",
      brand: "LeatherElite",
      stock: 40,
      variants: [
        {
          color: "Brown",
          sizes: [
            { size: "8", stock: 20 },
            { size: "9", stock: 10 },
            { size: "10", stock: 10 },
          ],
        },
      ],
      ratings: { average: 4.8, count: 120 },
    },
    {
      title: "Women's Stiletto Heels",
      description: "Elegant stiletto heels for special occasions, crafted from the finest materials.",
      price: 5999,
      category: "Luxury",
      sub_category: "Footwear",
      brand: "LuxHeels",
      stock: 30,
      variants: [
        {
          color: "Red",
          sizes: [
            { size: "6", stock: 15 },
            { size: "7", stock: 10 },
            { size: "8", stock: 5 },
          ],
        },
      ],
      ratings: { average: 4.7, count: 100 },
    },
    {
      title: "Luxury Designer Sneakers",
      description: "Stylish designer sneakers made with premium materials, perfect for both comfort and style.",
      price: 7999,
      category: "Luxury",
      sub_category: "Footwear",
      brand: "SneakerLux",
      stock: 25,
      variants: [
        {
          color: "White",
          sizes: [
            { size: "7", stock: 10 },
            { size: "8", stock: 10 },
            { size: "9", stock: 5 },
          ],
        },
      ],
      ratings: { average: 4.9, count: 80 },
    },
    {
      title: "Luxury Ankle Boots",
      description: "Chic ankle boots made from soft leather and designed for both style and comfort.",
      price: 4999,
      category: "Luxury",
      sub_category: "Footwear",
      brand: "BootLux",
      stock: 40,
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "6", stock: 20 },
            { size: "7", stock: 10 },
            { size: "8", stock: 10 },
          ],
        },
      ],
      ratings: { average: 4.8, count: 110 },
    },
    {
      title: "Designer Espadrilles",
      description: "Luxurious espadrilles with intricate design and soft suede material.",
      price: 3999,
      category: "Luxury",
      sub_category: "Footwear",
      brand: "EspadrilleElite",
      stock: 50,
      variants: [
        {
          color: "Navy Blue",
          sizes: [
            { size: "7", stock: 25 },
            { size: "8", stock: 15 },
            { size: "9", stock: 10 },
          ],
        },
      ],
      ratings: { average: 4.7, count: 130 },
    },
  ];
  

const luxuryWatches = [
    {
      title: "Luxury Gold-Plated Watch",
      description: "A stunning gold-plated watch with diamond hour markers and a stainless steel band.",
      price: 14999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "TimeRoyal",
      stock: 10,
      variants: [],
      ratings: { average: 4.9, count: 100 },
    },
    {
      title: "Platinum Luxury Watch",
      description: "A premium platinum watch with Swiss movement and high-end finish.",
      price: 24999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "PlatinumWatch",
      stock: 5,
      variants: [],
      ratings: { average: 5.0, count: 60 },
    },
    {
      title: "Luxury Chronograph Watch",
      description: "A chronograph watch with precision features and a modern aesthetic design.",
      price: 17999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "ChronoLux",
      stock: 8,
      variants: [],
      ratings: { average: 4.8, count: 90 },
    },
    {
      title: "Diamond Luxury Watch",
      description: "A diamond-encrusted luxury watch that is the epitome of elegance and style.",
      price: 39999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "LuxTime",
      stock: 3,
      variants: [],
      ratings: { average: 5.0, count: 50 },
    },
    {
      title: "Swiss Luxury Watch",
      description: "A Swiss-made luxury watch with a leather strap and automatic movement.",
      price: 21999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "SwissElite",
      stock: 6,
      variants: [],
      ratings: { average: 4.9, count: 70 },
    },
  ];
  

const womenLuxuryProducts = [
    {
      title: "Women's Designer Handbag",
      description: "A timeless designer handbag crafted with high-quality leather and gold hardware.",
      price: 6999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "LuxBag",
      stock: 40,
      variants: [],
      ratings: { average: 4.9, count: 130 },
    },
    {
      title: "Luxury Silk Evening Dress",
      description: "An exquisite silk dress designed for elegant evenings and special occasions.",
      price: 11999,
      category: "Luxury",
      sub_category: "Clothing",
      brand: "ChicSilk",
      stock: 25,
      variants: [
        {
          color: "Emerald Green",
          sizes: [
            { size: "S", stock: 10 },
            { size: "M", stock: 10 },
            { size: "L", stock: 5 },
          ],
        },
      ],
      ratings: { average: 4.8, count: 90 },
    },
    {
      title: "Luxury Diamond Earrings",
      description: "Elegant diamond earrings that add a touch of luxury to any outfit.",
      price: 7999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "LuxDiamonds",
      stock: 30,
      variants: [],
      ratings: { average: 4.9, count: 80 },
    },
    {
      title: "Women's Cashmere Coat",
      description: "A premium cashmere coat that combines warmth and elegance for the winter season.",
      price: 8999,
      category: "Luxury",
      sub_category: "Clothing",
      brand: "CozyLux",
      stock: 20,
      variants: [
        {
          color: "Camel",
          sizes: [
            { size: "S", stock: 5 },
            { size: "M", stock: 10 },
            { size: "L", stock: 5 },
          ],
        },
      ],
      ratings: { average: 4.7, count: 110 },
    },
    {
      title: "Luxury Leather Boots",
      description: "Handcrafted leather boots with a sleek design and comfortable fit, perfect for winter.",
      price: 4999,
      category: "Luxury",
      sub_category: "Footwear",
      brand: "LuxBoots",
      stock: 60,
      variants: [],
      ratings: { average: 4.8, count: 140 },
    },
  ];


const menLuxuryProducts = [
    {
      title: "Men's Luxury Leather Jacket",
      description: "A premium leather jacket for a bold and stylish look. Handcrafted with the finest materials.",
      price: 8999,
      category: "Luxury",
      sub_category: "Clothing",
      brand: "LeatherKing",
      stock: 40,
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "M", stock: 15 },
            { size: "L", stock: 10 },
            { size: "XL", stock: 15 },
          ],
        },
      ],
      ratings: { average: 4.9, count: 120 },
    },
    {
      title: "Men's Cashmere Sweater",
      description: "A soft, luxurious cashmere sweater perfect for cold weather and stylish outings.",
      price: 4999,
      category: "Luxury",
      sub_category: "Clothing",
      brand: "PureCashmere",
      stock: 30,
      variants: [
        {
          color: "Charcoal Gray",
          sizes: [
            { size: "S", stock: 10 },
            { size: "M", stock: 10 },
            { size: "L", stock: 10 },
          ],
        },
      ],
      ratings: { average: 4.8, count: 150 },
    },
    {
      title: "Luxury Designer Belt",
      description: "A high-end leather belt with a sleek, gold-plated buckle.",
      price: 2499,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "BeltLux",
      stock: 50,
      variants: [],
      ratings: { average: 4.7, count: 80 },
    },
    {
      title: "Men's Diamond Studded Cufflinks",
      description: "Elegant cufflinks with diamonds for a touch of luxury and sophistication.",
      price: 3999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "LuxGems",
      stock: 25,
      variants: [],
      ratings: { average: 4.8, count: 60 },
    },
    {
      title: "Luxury Watch with Leather Strap",
      description: "A classic luxury watch with a sleek leather strap and precision engineering.",
      price: 7999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "EliteTime",
      stock: 15,
      variants: [],
      ratings: { average: 4.9, count: 110 },
    },
  ];

const luxuryProducts = [
    {
      title: "Luxury Leather Handbag",
      description: "Handcrafted leather handbag from premium materials, featuring gold-tone hardware.",
      price: 7999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "EliteDesigns",
      stock: 30,
      variants: [],
      ratings: { average: 4.8, count: 150 },
    },
    {
      title: "Diamond Studded Watch",
      description: "An elegant timepiece with diamond accents for a refined look.",
      price: 12999,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "TimeLux",
      stock: 20,
      variants: [],
      ratings: { average: 4.9, count: 100 },
    },
    {
      title: "Cashmere Wool Sweater",
      description: "Soft and luxurious cashmere sweater perfect for cold weather, designed for comfort and style.",
      price: 3999,
      category: "Luxury",
      sub_category: "Clothing",
      brand: "PureCashmere",
      stock: 50,
      variants: [
        {
          color: "Ivory",
          sizes: [
            { size: "S", stock: 20 },
            { size: "M", stock: 15 },
            { size: "L", stock: 15 },
          ],
        },
      ],
      ratings: { average: 4.7, count: 80 },
    },
    {
      title: "Luxury Silk Robe",
      description: "A soft and luxurious silk robe with intricate embroidery, perfect for relaxation.",
      price: 4999,
      category: "Luxury",
      sub_category: "Clothing",
      brand: "SilkElegance",
      stock: 25,
      variants: [],
      ratings: { average: 4.8, count: 50 },
    },
    {
      title: "Gourmet Chocolate Gift Box",
      description: "A selection of fine chocolates from the best artisans, presented in a beautiful gift box.",
      price: 1499,
      category: "Luxury",
      sub_category: "Food & Beverage",
      brand: "ChocoLux",
      stock: 100,
      variants: [],
      ratings: { average: 4.6, count: 120 },
    },
    {
      title: "Designer Sunglasses",
      description: "Stylish sunglasses with a luxurious finish, perfect for a fashionable summer look.",
      price: 2499,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "LuxeShades",
      stock: 70,
      variants: [],
      ratings: { average: 4.7, count: 200 },
    },
    {
      title: "Exclusive Perfume",
      description: "A signature fragrance, made from rare ingredients for a refined and long-lasting scent.",
      price: 5999,
      category: "Luxury",
      sub_category: "Beauty",
      brand: "ScentDeluxe",
      stock: 40,
      variants: [],
      ratings: { average: 4.9, count: 150 },
    },
    {
      title: "Premium Leather Wallet",
      description: "A sleek and elegant leather wallet with multiple card slots and a premium feel.",
      price: 2499,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "LuxLeather",
      stock: 80,
      variants: [],
      ratings: { average: 4.8, count: 90 },
    },
    {
      title: "Luxury Pen Set",
      description: "A high-end pen set featuring fine writing instruments with gold accents and a premium feel.",
      price: 3499,
      category: "Luxury",
      sub_category: "Accessories",
      brand: "WriteLux",
      stock: 60,
      variants: [],
      ratings: { average: 4.7, count: 110 },
    },
  ];

 const fashionProducts = [
    {
      title: "Men's Slim Fit T-Shirt",
      description: "A comfortable and stylish slim fit t-shirt for casual outings.",
      price: 799,
      category: "Fashion",
      sub_category: "Clothing",
      brand: "BrandX",
      stock: 100,
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "S", stock: 50 },
            { size: "M", stock: 30 },
            { size: "L", stock: 20 },
          ],
        },
        {
          color: "White",
          sizes: [
            { size: "S", stock: 50 },
            { size: "M", stock: 30 },
            { size: "L", stock: 20 },
          ],
        },
      ],
      ratings: { average: 4.5, count: 150 },
    },
    {
      title: "Women's Denim Jacket",
      description: "A classic denim jacket perfect for layering over your casual outfits.",
      price: 1499,
      category: "Fashion",
      sub_category: "Clothing",
      brand: "DenimVibe",
      stock: 75,
      variants: [
        {
          color: "Blue",
          sizes: [
            { size: "S", stock: 30 },
            { size: "M", stock: 25 },
            { size: "L", stock: 20 },
          ],
        },
      ],
      ratings: { average: 4.7, count: 220 },
    },
    {
      title: "Leather Biker Boots",
      description: "Stylish black leather boots designed for a rugged biker look.",
      price: 2499,
      category: "Fashion",
      sub_category: "Footwear",
      brand: "RuggedGear",
      stock: 50,
      variants: [],
      ratings: { average: 4.6, count: 180 },
    },
    {
      title: "Men's Casual Sneakers",
      description: "Comfortable sneakers perfect for everyday wear.",
      price: 1299,
      category: "Fashion",
      sub_category: "Footwear",
      brand: "SportFlex",
      stock: 120,
      variants: [
        {
          color: "Grey",
          sizes: [
            { size: "8", stock: 40 },
            { size: "9", stock: 50 },
            { size: "10", stock: 30 },
          ],
        },
      ],
      ratings: { average: 4.4, count: 250 },
    },
    {
      title: "Women's Leather Handbag",
      description: "A sophisticated leather handbag for everyday use.",
      price: 1999,
      category: "Fashion",
      sub_category: "Accessories",
      brand: "ChicBag",
      stock: 150,
      variants: [],
      ratings: { average: 4.5, count: 100 },
    },
    {
      title: "Men's Polo Shirt",
      description: "Classic polo shirt with a neat collar and soft fabric.",
      price: 899,
      category: "Fashion",
      sub_category: "Clothing",
      brand: "SmartFit",
      stock: 80,
      variants: [
        {
          color: "Red",
          sizes: [
            { size: "M", stock: 30 },
            { size: "L", stock: 40 },
            { size: "XL", stock: 10 },
          ],
        },
      ],
      ratings: { average: 4.3, count: 130 },
    },
    {
      title: "Stylish Sunglasses",
      description: "Trendy sunglasses with UV protection for the perfect summer look.",
      price: 799,
      category: "Fashion",
      sub_category: "Accessories",
      brand: "SunShade",
      stock: 200,
      variants: [],
      ratings: { average: 4.6, count: 300 },
    },
    {
      title: "Women's High Heels",
      description: "Elegant high heels perfect for parties and evening events.",
      price: 1999,
      category: "Fashion",
      sub_category: "Footwear",
      brand: "ElegantStep",
      stock: 90,
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "6", stock: 40 },
            { size: "7", stock: 30 },
            { size: "8", stock: 20 },
          ],
        },
      ],
      ratings: { average: 4.7, count: 210 },
    },
    {
      title: "Canvas Tote Bag",
      description: "Eco-friendly and stylish tote bag perfect for shopping or casual outings.",
      price: 499,
      category: "Fashion",
      sub_category: "Accessories",
      brand: "EcoTote",
      stock: 180,
      variants: [],
      ratings: { average: 4.4, count: 150 },
    },
    {
      title: "Men's Jogger Pants",
      description: "Comfortable jogger pants with an elastic waistband for relaxed fit.",
      price: 999,
      category: "Fashion",
      sub_category: "Clothing",
      brand: "ActiveWear",
      stock: 110,
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "S", stock: 50 },
            { size: "M", stock: 40 },
            { size: "L", stock: 20 },
          ],
        },
      ],
      ratings: { average: 4.6, count: 160 },
    },
  ];

 const beautyProducts = [
    {
      title: "Face Moisturizer",
      description: "A hydrating moisturizer for smooth, soft, and radiant skin.",
      price: 599,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "GlowUp",
      stock: 150,
      variants: [],
      ratings: { average: 4.3, count: 120 }
    },
    {
      title: "Organic Lip Balm",
      description: "Made with organic beeswax, this lip balm will keep your lips hydrated and soft.",
      price: 199,
      category: "Beauty",
      sub_category: "Lip Care",
      brand: "BeeLovely",
      stock: 200,
      variants: [],
      ratings: { average: 4.7, count: 80 }
    },
    {
      title: "Hair Growth Shampoo",
      description: "A natural shampoo that promotes healthy hair growth and strengthens hair follicles.",
      price: 799,
      category: "Beauty",
      sub_category: "Hair Care",
      brand: "NaturaVibe",
      stock: 50,
      variants: [],
      ratings: { average: 4.5, count: 200 }
    },
    {
      title: "Anti-Aging Serum",
      description: "Fights wrinkles and restores youthful skin with our advanced anti-aging serum.",
      price: 1200,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "EternalYouth",
      stock: 100,
      variants: [],
      ratings: { average: 4.6, count: 300 }
    },
    {
      title: "Makeup Primer",
      description: "A smooth primer that preps your skin for flawless makeup application.",
      price: 899,
      category: "Beauty",
      sub_category: "Makeup",
      brand: "FlawlessBase",
      stock: 80,
      variants: [],
      ratings: { average: 4.4, count: 220 }
    },
    {
      title: "Nail Polish Set",
      description: "A set of vibrant nail polishes in different shades for perfect nails.",
      price: 499,
      category: "Beauty",
      sub_category: "Nail Care",
      brand: "ColorPop",
      stock: 150,
      variants: [],
      ratings: { average: 4.2, count: 60 }
    },
    {
      title: "Exfoliating Body Scrub",
      description: "Exfoliate your skin with this nourishing body scrub for smooth and glowing skin.",
      price: 749,
      category: "Beauty",
      sub_category: "Body Care",
      brand: "SmoothSkin",
      stock: 90,
      variants: [],
      ratings: { average: 4.3, count: 110 }
    },
    {
      title: "Sunscreen SPF 50",
      description: "Protect your skin from harmful UV rays with this high SPF sunscreen.",
      price: 899,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "SunGuard",
      stock: 120,
      variants: [],
      ratings: { average: 4.6, count: 180 }
    },
    {
      title: "Facial Cleanser",
      description: "A gentle facial cleanser that removes dirt and impurities without drying the skin.",
      price: 499,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "PureSkin",
      stock: 200,
      variants: [],
      ratings: { average: 4.7, count: 250 }
    },
    {
      title: "Hydrating Face Mask",
      description: "Deeply hydrate and refresh your skin with this soothing face mask.",
      price: 650,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "HydraGlow",
      stock: 60,
      variants: [],
      ratings: { average: 4.8, count: 140 }
    },
    {
      title: "Face Serum with Vitamin C",
      description: "Brighten and even your skin tone with this potent Vitamin C serum.",
      price: 1099,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "GlowUp",
      stock: 80,
      variants: [],
      ratings: { average: 4.5, count: 220 }
    },
    {
      title: "Eyebrow Kit",
      description: "Shape and define your eyebrows with this easy-to-use eyebrow kit.",
      price: 499,
      category: "Beauty",
      sub_category: "Makeup",
      brand: "BrowMaster",
      stock: 100,
      variants: [],
      ratings: { average: 4.3, count: 130 }
    },
    {
      title: "Body Lotion with Shea Butter",
      description: "Nourish your skin with this rich body lotion infused with shea butter.",
      price: 499,
      category: "Beauty",
      sub_category: "Body Care",
      brand: "SheaGlow",
      stock: 150,
      variants: [],
      ratings: { average: 4.6, count: 200 }
    },
    {
      title: "Dry Shampoo",
      description: "Revive your hair between washes with this dry shampoo for fresh-looking hair.",
      price: 599,
      category: "Beauty",
      sub_category: "Hair Care",
      brand: "FreshLocks",
      stock: 130,
      variants: [],
      ratings: { average: 4.4, count: 170 }
    },
    {
      title: "Lip Scrub",
      description: "Exfoliate and hydrate your lips with this natural lip scrub.",
      price: 299,
      category: "Beauty",
      sub_category: "Lip Care",
      brand: "SmoothLips",
      stock: 200,
      variants: [],
      ratings: { average: 4.3, count: 90 }
    },
    {
      title: "Eye Cream",
      description: "Reduce puffiness and dark circles with this soothing eye cream.",
      price: 849,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "BrightEyes",
      stock: 80,
      variants: [],
      ratings: { average: 4.5, count: 120 }
    },
    {
      title: "Makeup Remover Wipes",
      description: "Efficiently remove makeup with these gentle makeup remover wipes.",
      price: 350,
      category: "Beauty",
      sub_category: "Skincare",
      brand: "ClearFace",
      stock: 200,
      variants: [],
      ratings: { average: 4.7, count: 150 }
    },
    {
      title: "Hair Serum for Frizz Control",
      description: "Tame frizz and add shine with this nourishing hair serum.",
      price: 799,
      category: "Beauty",
      sub_category: "Hair Care",
      brand: "FrizzFree",
      stock: 100,
      variants: [],
      ratings: { average: 4.6, count: 210 }
    },
    {
      title: "Hydrating Lip Gloss",
      description: "Add a touch of color and shine to your lips with this hydrating lip gloss.",
      price: 399,
      category: "Beauty",
      sub_category: "Makeup",
      brand: "GlossyLips",
      stock: 250,
      variants: [],
      ratings: { average: 4.4, count: 180 }
    },
    {
      title: "Shampoo Bar",
      description: "An eco-friendly shampoo bar that cleanses and nourishes hair naturally.",
      price: 399,
      category: "Beauty",
      sub_category: "Hair Care",
      brand: "EcoLocks",
      stock: 120,
      variants: [],
      ratings: { average: 4.2, count: 140 }
    }
  ];
  module.exports = {luxuryFootwear,beautyProducts,fashionProducts,luxuryProducts,menLuxuryProducts,womenLuxuryProducts,products ,electronicProducts,luxuryFootwear,luxuryWatches
  };

