// Meesho Clone Product & Category Data
const MEESHO_DATA = {
  categories: [
    {
      id: "women-ethnic",
      name: "Women Ethnic",
      bannerText: "Trending Ethnic Wear from ₹199",
      subcategories: [
        {
          group: "All Women Ethnic",
          items: ["View All", "Sarees", "Kurtis", "Kurta Sets", "Suits & Dress Material", "Lehengas", "Blouses", "Dupattas", "Ethnic Skirts"]
        },
        {
          group: "Sarees",
          items: ["All Sarees", "Silk Sarees", "Cotton Sarees", "Georgette Sarees", "Chiffon Sarees", "Satin Sarees", "Embroidered Sarees"]
        },
        {
          group: "Kurtis",
          items: ["All Kurtis", "Anarkali Kurtis", "Rayon Kurtis", "Cotton Kurtis", "Embroidered Kurtis", "Short Kurtis", "Printed Kurtis"]
        },
        {
          group: "Kurta Sets",
          items: ["All Kurta Sets", "Kurta Palazzo Sets", "Kurta Pant Sets", "Sharara Sets", "Anarkali Sets"]
        },
        {
          group: "Suits & Material",
          items: ["All Suits", "Cotton Suits", "Chanderi Suits", "Unstitched Suits", "Patiala Suits"]
        }
      ]
    },
    {
      id: "women-western",
      name: "Women Western",
      bannerText: "Chic Western Outfits for Every Mood",
      subcategories: [
        {
          group: "Topwear",
          items: ["Tops", "Dresses", "T-shirts", "Shirts", "Jumpsuits", "Shrugs & Jackets"]
        },
        {
          group: "Bottomwear",
          items: ["Jeans", "Jeggings", "Palazzos", "Shorts & Skirts", "Trousers"]
        },
        {
          group: "Innerwear",
          items: ["Bra", "Briefs", "Shapewear", "Camisoles"]
        },
        {
          group: "Sleepwear",
          items: ["Nightsuits", "Nighties", "Bathrobes"]
        }
      ]
    },
    {
      id: "men",
      name: "Men",
      bannerText: "Men's Fashion Starting at ₹149",
      subcategories: [
        {
          group: "Top Wear",
          items: ["All Top Wear", "Tshirts", "Casual Shirts", "Formal Shirts", "Polo Tshirts"]
        },
        {
          group: "Bottom Wear",
          items: ["Track Pants", "Jeans", "Trousers", "Shorts", "Cargo Pants"]
        },
        {
          group: "Men Accessories",
          items: ["Watches", "Belts", "Wallets", "Jewellery", "Sunglasses", "Caps"]
        },
        {
          group: "Men Footwear",
          items: ["Casual Shoes", "Sports Shoes", "Flip Flops", "Sandals", "Formal Shoes"]
        },
        {
          group: "Ethnic Wear",
          items: ["Men Kurtas", "Ethnic Jackets", "Kurta Pyjama Sets"]
        }
      ]
    },
    {
      id: "kids",
      name: "Kids",
      bannerText: "Adorable Kids Outfits from ₹99",
      subcategories: [
        {
          group: "Boys & Girls 2+ Years",
          items: ["Dresses", "Clothing Sets", "T-shirts & Polos", "Ethnic Wear", "Nightwear"]
        },
        {
          group: "Infant 0-2 Years",
          items: ["Rompers", "Baby Sets", "Baby Care", "Winter Wear"]
        },
        {
          group: "Toys & Games",
          items: ["Soft Toys", "Educational Toys", "Board Games", "Action Figures"]
        },
        {
          group: "Baby Accessories",
          items: ["Bags & Backpacks", "Socks & Caps", "Watches"]
        }
      ]
    },
    {
      id: "home-kitchen",
      name: "Home & Kitchen",
      bannerText: "Home Upgrades at Factory Prices",
      subcategories: [
        {
          group: "Home Furnishing",
          items: ["Bedsheets", "Curtains", "Cushion Covers", "Mattress Protectors", "Blankets"]
        },
        {
          group: "Kitchen & Dining",
          items: ["Cookware", "Kitchen Tools", "Storage Containers", "Dinnerware", "Glasses"]
        },
        {
          group: "Home Decor",
          items: ["Wall Clocks", "Wall Hangings", "Stickers", "Showpieces", "Flower Vases"]
        },
        {
          group: "Storage & Organizers",
          items: ["Shoe Racks", "Cloth Racks", "Storage Baskets", "Wardrobe Organizers"]
        }
      ]
    },
    {
      id: "beauty-health",
      name: "Beauty & Health",
      bannerText: "Glow with Verified Beauty Essentials",
      subcategories: [
        {
          group: "Makeup",
          items: ["Lipsticks", "Kajal & Eyeliner", "Foundation", "Nail Polish", "Makeup Kits"]
        },
        {
          group: "Skincare",
          items: ["Face Wash", "Moisturizers", "Serums", "Sunscreen", "Face Mask"]
        },
        {
          group: "Haircare",
          items: ["Shampoo", "Hair Oil", "Hair Serum", "Conditioner", "Hair Dryer"]
        },
        {
          group: "Fragrances",
          items: ["Perfumes", "Deodorants", "Body Mists"]
        }
      ]
    },
    {
      id: "jewellery",
      name: "Jewellery & Accessories",
      bannerText: "Sparkling Artificial Jewellery from ₹79",
      subcategories: [
        {
          group: "Jewellery",
          items: ["Jewellery Sets", "Earrings", "Mangalsutras", "Bangles & Bracelets", "Necklaces", "Anklets", "Rings"]
        },
        {
          group: "Women Accessories",
          items: ["Bags & Clutches", "Hair Accessories", "Socks & Stockings", "Sunglasses"]
        }
      ]
    },
    {
      id: "bags-footwear",
      name: "Bags & Footwear",
      bannerText: "Trendy Footwear & Bags",
      subcategories: [
        {
          group: "Women Footwear",
          items: ["Flats", "Heels", "Wedges", "Casual Shoes", "Boots", "Juttis"]
        },
        {
          group: "Women Bags",
          items: ["Handbags", "Sling Bags", "Tote Bags", "Wallets", "Backpacks"]
        },
        {
          group: "Men Footwear",
          items: ["Sneakers", "Loafers", "Slippers", "Running Shoes"]
        }
      ]
    },
    {
      id: "electronics",
      name: "Electronics",
      bannerText: "Smart Gadgets at Unbeatable Rates",
      subcategories: [
        {
          group: "Mobile Accessories",
          items: ["Phone Cases", "Cables & Adapters", "Screen Protectors", "Power Banks", "Holders"]
        },
        {
          group: "Smart Technology",
          items: ["Smartwatches", "Fitness Bands", "Bluetooth Earbuds", "Neckbands", "Speakers"]
        },
        {
          group: "Appliances",
          items: ["Trimmers", "Straighteners", "Electric Kettles", "Lint Removers"]
        }
      ]
    }
  ],

  // Circle Category highlights on homepage
  circleCategories: [
    { title: "Ethnic Wear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80", categoryId: "women-ethnic" },
    { title: "Western Wear", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&q=80", categoryId: "women-western" },
    { title: "Men Fashion", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80", categoryId: "men" },
    { title: "Kids", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=300&q=80", categoryId: "kids" },
    { title: "Home & Kitchen", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=300&q=80", categoryId: "home-kitchen" },
    { title: "Beauty & Health", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=80", categoryId: "beauty-health" },
    { title: "Jewellery", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80", categoryId: "jewellery" },
    { title: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=300&q=80", categoryId: "bags-footwear" },
    { title: "Electronics", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=300&q=80", categoryId: "electronics" }
  ],

  // Products Database
  products: [
    {
      id: "prod-001",
      title: "Aagyeyi Graceful Embroidered Georgette Saree With Blouse",
      category: "women-ethnic",
      subCategory: "Sarees",
      gender: "Women",
      price: 349,
      mrp: 999,
      discount: "65% off",
      rating: 4.2,
      reviewsCount: 3450,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Pink",
      colorCode: "#f43397",
      fabric: "Georgette",
      sizes: ["Free Size"],
      images: [
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Gorgeous designer georgette saree featuring intricate embroidery border work. Perfect for weddings, festive occasions, and parties. Comes with unstitched blouse piece.",
      details: {
        "Saree Fabric": "Heavy Georgette",
        "Blouse Fabric": "Banglori Silk",
        "Saree Length": "5.5 meters",
        "Blouse Length": "0.8 meter",
        "Pattern": "Embroidered Lace Border",
        "Occasion": "Festive, Wedding, Party",
        "Country of Origin": "India",
        "Sold By": "Varnita Tex Surat (Rating: 4.3 ★)"
      }
    },
    {
      id: "prod-002",
      title: "Charvi Alluring Floral Printed Anarkali Rayon Kurti Set with Dupatta",
      category: "women-ethnic",
      subCategory: "Kurta Sets",
      gender: "Women",
      price: 499,
      mrp: 1499,
      discount: "66% off",
      rating: 4.4,
      reviewsCount: 8912,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Blue",
      colorCode: "#2563eb",
      fabric: "Rayon",
      sizes: ["S", "M", "L", "XL", "XXL"],
      images: [
        "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Premium breathable 14kg rayon fabric with beautiful floral gold prints, comfortable matching pant and printed dupatta. Hand wash recommended.",
      details: {
        "Kurti Fabric": "14 Kg Heavy Rayon",
        "Bottom Fabric": "Rayon with Elasticated Waistband",
        "Dupatta Fabric": "Mulmul Cotton",
        "Sleeve Length": "3/4 Sleeves",
        "Pattern": "Floral Foil Print",
        "Occasion": "Daily Wear & Festive",
        "Country of Origin": "India",
        "Sold By": "Radhika Creations Jaipur (Rating: 4.5 ★)"
      }
    },
    {
      id: "prod-003",
      title: "Comfy Sensational Trendy Men Round Neck Cotton T-Shirt (Pack of 2)",
      category: "men",
      subCategory: "Tshirts",
      gender: "Men",
      price: 289,
      mrp: 799,
      discount: "63% off",
      rating: 4.1,
      reviewsCount: 5240,
      isMall: false,
      isTrusted: true,
      freeDelivery: true,
      color: "Black",
      colorCode: "#111827",
      fabric: "Cotton",
      sizes: ["S", "M", "L", "XL", "XXL"],
      images: [
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Ultra-comfortable regular fit 100% bio-washed cotton T-shirt combo. Breathable fabric suitable for casual wear and daily use.",
      details: {
        "Fabric": "100% Combed Cotton",
        "Neck Style": "Round Neck",
        "Sleeve": "Half Sleeve",
        "Fit": "Regular Fit",
        "Pattern": "Solid Minimalist",
        "Country of Origin": "India",
        "Sold By": "Tirupur Garments Hub (Rating: 4.2 ★)"
      }
    },
    {
      id: "prod-004",
      title: "Stylish Smart Bluetooth Calling Smartwatch with Heart Rate & SpO2",
      category: "electronics",
      subCategory: "Smart Technology",
      gender: "Unisex",
      price: 849,
      mrp: 2999,
      discount: "71% off",
      rating: 4.3,
      reviewsCount: 1420,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Black",
      colorCode: "#0f172a",
      fabric: "Silicone",
      sizes: ["Free Size"],
      images: [
        "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80"
      ],
      description: "1.85-inch HD Display, crystal clear Bluetooth calling, 100+ sports modes, 7 days battery standby, IP68 water resistance with multiple watch faces.",
      details: {
        "Display Size": "1.85 Inch Curved HD",
        "Battery Life": "Up to 7 Days",
        "Water Resistance": "IP68 Water & Dust Proof",
        "Sensors": "Heart Rate, SpO2, Sleep Monitor",
        "Warranty": "1 Year Replacement Warranty",
        "Country of Origin": "India",
        "Sold By": "Apex Tech Solutions (Rating: 4.4 ★)"
      }
    },
    {
      id: "prod-005",
      title: "Zaveri Pearls Kundan & Green Pearls Choker Traditional Jewellery Set",
      category: "jewellery",
      subCategory: "Jewellery",
      gender: "Women",
      price: 199,
      mrp: 699,
      discount: "71% off",
      rating: 4.5,
      reviewsCount: 12480,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Green",
      colorCode: "#15803d",
      fabric: "Brass Alloy",
      sizes: ["Free Size"],
      images: [
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Exquisite handcrafted kundan choker set with matching dangling jhumka earrings and maang tikka. 24K gold plated brass base.",
      details: {
        "Base Metal": "Brass Alloy",
        "Plating": "Gold Plated",
        "Stone Type": "Kundan & Faux Emeralds",
        "Includes": "1 Choker Necklace, 1 Pair Earrings, 1 Maang Tikka",
        "Occasion": "Bridal, Festive, Karwa Chauth, Diwali",
        "Country of Origin": "India",
        "Sold By": "Shree Shringar Mumbai (Rating: 4.6 ★)"
      }
    },
    {
      id: "prod-006",
      title: "Glance Trendy Women Solid A-Line Casual Western Midi Dress",
      category: "women-western",
      subCategory: "Dresses",
      gender: "Women",
      price: 369,
      mrp: 999,
      discount: "63% off",
      rating: 4.0,
      reviewsCount: 2130,
      isMall: false,
      isTrusted: true,
      freeDelivery: true,
      color: "Red",
      colorCode: "#dc2626",
      fabric: "Polyester",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Elegant waist-cinching flared midi dress for women. Soft touch crepe fabric, sweetheart neckline with puff sleeves.",
      details: {
        "Fabric": "Heavy Georgette Crepe",
        "Length": "Midi / Knee Length",
        "Fit": "Fit and Flare",
        "Neck": "Sweetheart Neck",
        "Country of Origin": "India",
        "Sold By": "Trendy Fits Delhi (Rating: 4.1 ★)"
      }
    },
    {
      id: "prod-007",
      title: "Urban Style Men Casual Slim Fit Pure Cotton Checked Shirt",
      category: "men",
      subCategory: "Casual Shirts",
      gender: "Men",
      price: 379,
      mrp: 1199,
      discount: "68% off",
      rating: 4.2,
      reviewsCount: 4670,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Blue",
      colorCode: "#1d4ed8",
      fabric: "Cotton",
      sizes: ["M", "L", "XL", "XXL"],
      images: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Trendy yarn-dyed checks casual shirt tailored from 100% fine cotton. Features spread collar, curved hemline and front pocket.",
      details: {
        "Fabric": "100% Premium Cotton",
        "Pattern": "Classic Windowpane Checks",
        "Collar": "Spread Collar",
        "Fit": "Slim Fit",
        "Country of Origin": "India",
        "Sold By": "Cotton Crafts Ahmedabad (Rating: 4.3 ★)"
      }
    },
    {
      id: "prod-008",
      title: "Elite Glace Cotton King Size Double Bedsheet with 2 Pillow Covers",
      category: "home-kitchen",
      subCategory: "Bedsheets",
      gender: "Unisex",
      price: 279,
      mrp: 899,
      discount: "68% off",
      rating: 4.3,
      reviewsCount: 6540,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Yellow",
      colorCode: "#eab308",
      fabric: "Cotton",
      sizes: ["King Size (90x100)"],
      images: [
        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Ultra-soft 210 TC glace cotton bedsheet with vibrant botanical print. Color fade resistant and shrinkage free.",
      details: {
        "Fabric": "Glace Cotton (210 TC)",
        "Bedsheet Size": "90 inch x 100 inch",
        "Pillow Cover Size": "18 inch x 28 inch",
        "Package Contents": "1 Flat Double Bedsheet + 2 Pillow Covers",
        "Country of Origin": "India",
        "Sold By": "Panipat Weaves (Rating: 4.4 ★)"
      }
    },
    {
      id: "prod-009",
      title: "Latest Lightweight Mesh Running & Walking Sports Shoes for Men",
      category: "bags-footwear",
      subCategory: "Men Footwear",
      gender: "Men",
      price: 399,
      mrp: 1299,
      discount: "69% off",
      rating: 4.1,
      reviewsCount: 7890,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "White",
      colorCode: "#e2e8f0",
      fabric: "Mesh",
      sizes: ["6", "7", "8", "9", "10"],
      images: [
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Breathable air-mesh upper with shock-absorbing EVA foam sole. Memory foam insole provides all-day cushioning for jogging and training.",
      details: {
        "Upper Material": "Breathable Flyknit Mesh",
        "Sole Material": "Ultra-light EVA Sole",
        "Closure": "Lace-Up",
        "Toe Shape": "Round Toe",
        "Country of Origin": "India",
        "Sold By": "Agra Footwear Syndicate (Rating: 4.2 ★)"
      }
    },
    {
      id: "prod-010",
      title: "Swiss Beauty Non-Transfer Matte Liquid Waterproof Lipstick",
      category: "beauty-health",
      subCategory: "Lipsticks",
      gender: "Women",
      price: 179,
      mrp: 349,
      discount: "48% off",
      rating: 4.6,
      reviewsCount: 18450,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Red",
      colorCode: "#991b1b",
      fabric: "Matte Liquid",
      sizes: ["6 ml"],
      images: [
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
      ],
      description: "12 hours long-lasting transfer-proof liquid matte lipstick enriched with Vitamin E. Highly pigmented single swipe intense color.",
      details: {
        "Finish": "Velvety Matte",
        "Duration": "Up to 12 Hours",
        "Features": "Smudge-proof, Waterproof, Cruelty Free",
        "Country of Origin": "India",
        "Sold By": "Beauty Glam Hub (Rating: 4.7 ★)"
      }
    },
    {
      id: "prod-011",
      title: "Fancy Baby Boy & Girl Cute Cotton Printed Romper Dungaree Set",
      category: "kids",
      subCategory: "Infant 0-2 Years",
      gender: "Kids",
      price: 249,
      mrp: 699,
      discount: "64% off",
      rating: 4.4,
      reviewsCount: 3120,
      isMall: false,
      isTrusted: true,
      freeDelivery: true,
      color: "Yellow",
      colorCode: "#facc15",
      fabric: "100% Cotton",
      sizes: ["0-6 M", "6-12 M", "12-18 M", "18-24 M"],
      images: [
        "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Soft skin-friendly baby cotton dungaree with printed inner tee. Nickel-free snap buttons for easy diaper changing.",
      details: {
        "Fabric": "100% Organic Hosiery Cotton",
        "Closure": "Snap Buttons",
        "Included": "1 Dungaree + 1 Inner T-shirt",
        "Country of Origin": "India",
        "Sold By": "Little Stars Babywear (Rating: 4.4 ★)"
      }
    },
    {
      id: "prod-012",
      title: "Classic Non-Stick Dosa Tawa & Fry Pan Combo with Wooden Spatula",
      category: "home-kitchen",
      subCategory: "Cookware",
      gender: "Unisex",
      price: 449,
      mrp: 1299,
      discount: "65% off",
      rating: 4.2,
      reviewsCount: 4200,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Black",
      colorCode: "#18181b",
      fabric: "Aluminium",
      sizes: ["28cm Tawa + 24cm Pan"],
      images: [
        "https://images.unsplash.com/photo-1584990347449-346764493392?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
      ],
      description: "3-layer granite non-stick coating for oil-free healthy cooking. Heat-resistant soft touch bakelite handle, gas stove compatible.",
      details: {
        "Material": "Heavy Gauge Forged Aluminium",
        "Coating": "PFOA Free 3 Layer German Non-stick",
        "Base": "Spiral Gas Stove Compatible",
        "Country of Origin": "India",
        "Sold By": "HomeChef Appliances (Rating: 4.3 ★)"
      }
    },
    {
      id: "prod-013",
      title: "Women Stylish Embossed PU Leather Shoulder Handbag with Sling",
      category: "bags-footwear",
      subCategory: "Women Bags",
      gender: "Women",
      price: 319,
      mrp: 999,
      discount: "68% off",
      rating: 4.3,
      reviewsCount: 5610,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Pink",
      colorCode: "#be185d",
      fabric: "PU Leather",
      sizes: ["Free Size"],
      images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Spacious 3-compartment designer satchel handbag with detachable long sling strap. Metallic zip pullers and sturdy grab handles.",
      details: {
        "Material": "Premium Synthetic Leather",
        "Compartments": "3 Main + 2 Inner Pockets",
        "Closure": "Heavy Duty Smooth Zip",
        "Dimensions": "30 cm x 24 cm x 10 cm",
        "Country of Origin": "India",
        "Sold By": "Bagverse Trends (Rating: 4.4 ★)"
      }
    },
    {
      id: "prod-014",
      title: "Trending Heavy Embroidered Semi-Stitched Net Bridal Lehenga Choli",
      category: "women-ethnic",
      subCategory: "Lehengas",
      gender: "Women",
      price: 999,
      mrp: 3499,
      discount: "71% off",
      rating: 4.6,
      reviewsCount: 3890,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Red",
      colorCode: "#b91c1c",
      fabric: "Net & Silk",
      sizes: ["Semi-Stitched (Up to 44 Bust)"],
      images: [
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Glamorous partywear lehenga choli with dori, zari and sequin embroidery work. Heavy flair with can-can attached underneath.",
      details: {
        "Lehenga Fabric": "Butterfly Net with Satin Silk Inner",
        "Flair": "3.5 Meters Grand Flair",
        "Blouse Fabric": "Net with Heavy Embroidery Work",
        "Dupatta": "2.2 Meters Net with Four-Side Cutwork Lace",
        "Country of Origin": "India",
        "Sold By": "Surat Textile Hub (Rating: 4.6 ★)"
      }
    },
    {
      id: "prod-015",
      title: "Noise Cancelling Wireless Bluetooth Neckband with 40H Playtime",
      category: "electronics",
      subCategory: "Smart Technology",
      gender: "Unisex",
      price: 349,
      mrp: 1299,
      discount: "73% off",
      rating: 4.2,
      reviewsCount: 8900,
      isMall: false,
      isTrusted: true,
      freeDelivery: true,
      color: "Blue",
      colorCode: "#1e3a8a",
      fabric: "Silicone & Metal",
      sizes: ["Free Size"],
      images: [
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Deep bass 10mm drivers, instant type-C fast charging (10 min charge gives 10 hours playtime), magnetic earbuds and ENC mic.",
      details: {
        "Playtime": "40 Hours Battery Life",
        "Bluetooth Version": "5.3 Instant Pairing",
        "Features": "Magnetic Hall Switch, IPX5 Splashproof",
        "Country of Origin": "India",
        "Sold By": "Volt Audio India (Rating: 4.3 ★)"
      }
    },
    {
      id: "prod-016",
      title: "Men Stretchable Slim Fit Clean Look Dark Blue Denim Jeans",
      category: "men",
      subCategory: "Jeans",
      gender: "Men",
      price: 499,
      mrp: 1599,
      discount: "68% off",
      rating: 4.3,
      reviewsCount: 9240,
      isMall: true,
      isTrusted: true,
      freeDelivery: true,
      color: "Blue",
      colorCode: "#172554",
      fabric: "Denim",
      sizes: ["28", "30", "32", "34", "36"],
      images: [
        "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
      ],
      description: "Comfortable power-stretch denim jeans crafted with 98% cotton and 2% elastane. Deep pockets and anti-fade wash.",
      details: {
        "Fabric": "98% Cotton, 2% Spandex",
        "Fit": "Slim Fit with Stretch",
        "Waist Rise": "Mid Rise",
        "Country of Origin": "India",
        "Sold By": "Denim Den Bellary (Rating: 4.4 ★)"
      }
    }
  ],

  // Active Promo Codes / Coupons
  coupons: [
    { code: "MEESHO50", discountType: "flat", value: 50, minOrder: 299, desc: "Flat ₹50 Off on orders above ₹299" },
    { code: "FIRST100", discountType: "flat", value: 100, minOrder: 499, desc: "Flat ₹100 Off for First Order above ₹499" },
    { code: "SAVEMORE", discountType: "percent", value: 15, minOrder: 399, desc: "15% Extra Off on all fashion & home items" },
    { code: "MEESHODEAL", discountType: "flat", value: 30, minOrder: 199, desc: "Flat ₹30 Off on minimum cart value of ₹199" }
  ],

  // Sample Customer Reviews
  sampleReviews: [
    {
      author: "Pooja Sharma",
      city: "Jaipur",
      rating: 5,
      date: "2 days ago",
      verified: true,
      comment: "Bilkul waisa hi aaya jaisa picture me dikhaya tha! Fabric quality bahut achha hai aur delivery bhi time pe ho gayi. Paisa vasool!",
      helpful: 48
    },
    {
      author: "Rakesh Verma",
      city: "Lucknow",
      rating: 5,
      date: "5 days ago",
      verified: true,
      comment: "Best shopping experience on Meesho! Is price me itna badhiya product market me nahi milta. Fitting ekdam perfect hai.",
      helpful: 32
    },
    {
      author: "Anjali Gupta",
      city: "Indore",
      rating: 4,
      date: "1 week ago",
      verified: true,
      comment: "Color matches the photos. Packaging was very neat. Very soft cloth, my mother loved it. Thank you Meesho!",
      helpful: 19
    }
  ]
};
