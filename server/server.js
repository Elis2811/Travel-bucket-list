
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const app = express();
const PORT = process.env.PORT || 5000;
const reviewRoutes = require("./routes/reviewRoutes");

app.use(cors({
  origin: true
}));


app.use(express.json());
app.use("/api/reviews", reviewRoutes);

// ================================
// DESTINATION MODEL
// ================================

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  country: { type: String, default: "" },
  category: { type: String, default: "" },
  price: { type: Number, default: 0 },
  days: { type: Number, default: 1 },
  emoji: { type: String, default: "🌍" },
  image: { type: String, default: "" },
  description: { type: String, default: "" },
  foods: [
    {
      name: { type: String, default: "" },
      info: { type: String, default: "" }
    }
  ],
  bestTime: { type: String, default: "" },
  tip: { type: String, default: "" }
}, { timestamps: true });

const Destination = mongoose.model(
  "Destination",
  destinationSchema
);

/* ================================
   ADMIN MODEL
================================ */

const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Admin = mongoose.model("Admin", adminSchema);
// ================================
// USER MODEL
// ================================

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

/* ================================
   ADMIN LOGIN
================================ */

app.post("/api/admin/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required."
      });
    }

    const admin = await Admin.findOne({ username });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password."
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      admin.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password."
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "JWT_SECRET is missing in .env."
      });
    }

    const token = jwt.sign(
      { adminId: admin._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      success: true,
      message: "Admin login successful.",
      token,
      username: admin.username
    });
  } catch (error) {
    console.error("Admin login error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during admin login."
    });
  }
});


/* ================================
   ADMIN AUTHENTICATION MIDDLEWARE
================================ */

function verifyAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Admin login required."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.adminId = decoded.adminId;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired admin token."
    });
  }
}
// ================================
// USER AUTHENTICATION
// ================================

function verifyUser(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Please login first."
    });
  }

  try {
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (!decoded.userId) {
      return res.status(401).json({
        success: false,
        message: "Invalid user token."
      });
    }

    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired login. Please login again."
    });
  }
}
// ================================
// USER REGISTER
// ================================

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters."
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: cleanEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered. Please login."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword
    });

    const token = jwt.sign(
      { userId: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      success: true,
      message: "Registration successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Register error:", error);

    res.status(500).json({
      success: false,
      message: "Registration failed."
    });
  }
});


// ================================
// USER LOGIN
// ================================

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = jwt.sign(
      { userId: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("User login error:", error);

    res.status(500).json({
      success: false,
      message: "Login failed."
    });
  }
});


// ================================
// GET LOGGED-IN USER
// ================================

app.get("/api/auth/me", verifyUser, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    res.json({
      success: true,
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================================
// BUCKET LIST MODEL
// ================================
const bucketListSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false
  },
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Destination",
    required: true
  },
  destinationName: {
    type: String,
    required: true
  }
}, { timestamps: true });

const BucketList = mongoose.model("BucketList", bucketListSchema);

// ================================
// WISHLIST MODEL
// ================================
const wishlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false
  },
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Destination",
    required: true
  },
  destinationName: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Wishlist = mongoose.model("Wishlist", wishlistSchema);

// ================================
// FIND OR CREATE DESTINATION
// ================================
async function findOrCreateDestination(name) {
  const cleanName = String(name || "").trim();

  if (!cleanName) {
    return null;
  }

  const escapedName = cleanName.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  let destination = await Destination.findOne({
    name: {
      $regex: `^${escapedName}$`,
      $options: "i"
    }
  });

  if (!destination) {
    destination = await Destination.create({
      name: cleanName
    });
  }

  return destination;
}

// ================================
// HEALTH CHECK
// ================================
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Travel Bucket List backend is running!"
  });
});

/* ================================
   ADMIN: VIEW ALL BUCKET LIST ITEMS
================================ */

app.get("/api/admin/bucket-list", verifyAdmin, async (req, res) => {
  try {
    const items = await BucketList.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


/* ================================
   ADMIN: DELETE BUCKET LIST ITEM
================================ */

app.delete("/api/admin/bucket-list/:id", verifyAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Bucket List item ID."
      });
    }

    const item = await BucketList.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Bucket List item not found."
      });
    }

    res.json({
      success: true,
      message: "Bucket List item deleted."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


/* ================================
   ADMIN: VIEW ALL WISHLIST ITEMS
================================ */

app.get("/api/admin/wishlist", verifyAdmin, async (req, res) => {
  try {
    const items = await Wishlist.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


/* ================================
   ADMIN: DELETE WISHLIST ITEM
================================ */

app.delete("/api/admin/wishlist/:id", verifyAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Wishlist item ID."
      });
    }

    const item = await Wishlist.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Wishlist item not found."
      });
    }

    res.json({
      success: true,
      message: "Wishlist item deleted."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================================
// GET DESTINATIONS
// ================================
app.get("/api/destinations", async (req, res) => {
  try {
    const destinations = await Destination.find()
      .sort({ name: 1 });

    res.json({
      success: true,
      count: destinations.length,
      data: destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/* ================================
   ADMIN: ADD DESTINATION
================================ */

app.post("/api/admin/destinations", verifyAdmin, async (req, res) => {
  try {
    const {
      name, country, category, price, days,
      emoji, image, description, foods, bestTime, tip
    } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({
        success: false,
        message: "Destination name is required."
      });
    }

    const destination = await Destination.create({
      name: String(name).trim(),
      country,
      category,
      price,
      days,
      emoji,
      image,
      description,
      foods,
      bestTime,
      tip
    });

    res.status(201).json({
      success: true,
      message: "Destination added successfully.",
      data: destination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


/* ================================
   ADMIN: EDIT DESTINATION
================================ */

app.put("/api/admin/destinations/:id", verifyAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid destination ID."
      });
    }

    const allowedFields = [
      "name", "country", "category", "price", "days",
      "emoji", "image", "description", "foods", "bestTime", "tip"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found."
      });
    }

    res.json({
      success: true,
      message: "Destination updated successfully.",
      data: destination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


/* ================================
   ADMIN: DELETE DESTINATION
================================ */

app.delete("/api/admin/destinations/:id", verifyAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid destination ID."
      });
    }

    const destination = await Destination.findByIdAndDelete(
      req.params.id
    );

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found."
      });
    }

    await BucketList.deleteMany({
      destinationId: destination._id
    });

    await Wishlist.deleteMany({
      destinationId: destination._id
    });

    res.json({
      success: true,
      message: "Destination and its saved list entries deleted."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});



// ================================
// GET USER BUCKET LIST
// ================================
app.get("/api/bucket-list", verifyUser, async (req, res) => {
  try {
    const items = await BucketList.find({
      userId: req.userId
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ================================
// ADD TO USER BUCKET LIST
// ================================
app.post("/api/bucket-list", verifyUser, async (req, res) => {
  try {
    const destinationName =
      req.body.destinationName || req.body.name;

    if (!destinationName || !String(destinationName).trim()) {
      return res.status(400).json({
        success: false,
        message: "Destination name is required."
      });
    }

    const destination =
      await findOrCreateDestination(destinationName);

    if (!destination) {
      return res.status(400).json({
        success: false,
        message: "Could not find or create destination."
      });
    }

    const existing = await BucketList.findOne({
      userId: req.userId,
      destinationId: destination._id
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Destination is already in your Bucket List.",
        data: existing
      });
    }

    const item = await BucketList.create({
      userId: req.userId,
      destinationId: destination._id,
      destinationName: destination.name
    });

    res.status(201).json({
      success: true,
      message: "Destination added to Bucket List.",
      data: item
    });
  } catch (error) {
    console.error("Bucket List error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ================================
// REMOVE FROM USER BUCKET LIST
// ================================
app.delete(
  "/api/bucket-list/name/:name",
  verifyUser,
  async (req, res) => {
    try {
      const escapedName = req.params.name.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const item = await BucketList.findOneAndDelete({
        userId: req.userId,
        destinationName: {
          $regex: `^${escapedName}$`,
          $options: "i"
        }
      });

      if (!item) {
        return res.status(404).json({
          success: false,
          message: "Destination not found in Bucket List."
        });
      }

      res.json({
        success: true,
        message: `${item.destinationName} removed from Bucket List.`
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);


// ================================
// GET USER WISHLIST
// ================================
app.get("/api/wishlist", verifyUser, async (req, res) => {
  try {
    const items = await Wishlist.find({
      userId: req.userId
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ================================
// ADD TO USER WISHLIST
// ================================
app.post("/api/wishlist", verifyUser, async (req, res) => {
  try {
    const destinationName =
      req.body.destinationName || req.body.name;

    if (!destinationName || !String(destinationName).trim()) {
      return res.status(400).json({
        success: false,
        message: "Destination name is required."
      });
    }

    const destination =
      await findOrCreateDestination(destinationName);

    if (!destination) {
      return res.status(400).json({
        success: false,
        message: "Could not find or create destination."
      });
    }

    const existing = await Wishlist.findOne({
      userId: req.userId,
      destinationId: destination._id
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Destination is already in your Wishlist.",
        data: existing
      });
    }

    const item = await Wishlist.create({
      userId: req.userId,
      destinationId: destination._id,
      destinationName: destination.name
    });

    res.status(201).json({
      success: true,
      message: "Destination added to Wishlist.",
      data: item
    });
  } catch (error) {
    console.error("Wishlist error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ================================
// REMOVE FROM USER WISHLIST
// ================================
app.delete("/api/wishlist/:id", verifyUser, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Wishlist item ID."
      });
    }

    const item = await Wishlist.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Wishlist item not found."
      });
    }

    res.json({
      success: true,
      message: "Removed from Wishlist."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================================
// GET WISHLIST
// ================================
app.get("/api/wishlist", async (req, res) => {
  try {
    const items = await Wishlist.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================================
// ADD TO WISHLIST
// ================================
app.post("/api/wishlist", async (req, res) => {
  try {
    const destinationName =
      req.body.destinationName || req.body.name;

    if (!destinationName || !String(destinationName).trim()) {
      return res.status(400).json({
        success: false,
        message: "Destination name is required."
      });
    }

    const destination =
      await findOrCreateDestination(destinationName);

    if (!destination) {
      return res.status(400).json({
        success: false,
        message: "Could not find or create destination."
      });
    }

    const existing = await Wishlist.findOne({
      destinationId: destination._id
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Destination is already in your Wishlist.",
        data: existing
      });
    }

    const item = await Wishlist.create({
      destinationId: destination._id,
      destinationName: destination.name
    });

    res.status(201).json({
      success: true,
      message: "Destination added to Wishlist.",
      data: item
    });
  } catch (error) {
    console.error("Wishlist error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================================
// REMOVE FROM WISHLIST
// ================================
app.delete("/api/wishlist/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Wishlist item ID."
      });
    }

    const item = await Wishlist.findByIdAndDelete(
      req.params.id
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Wishlist item not found."
      });
    }

    res.json({
      success: true,
      message: "Removed from Wishlist."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ================================
// ADD SAMPLE DESTINATIONS
// ================================

/* ================================
   CREATE INITIAL ADMIN
================================ */

async function createInitialAdmin() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error(
      "ADMIN_USERNAME or ADMIN_PASSWORD missing in .env"
    );
  }

  const existingAdmin = await Admin.findOne({ username });

  if (existingAdmin) {
    console.log("Admin account already exists.");
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await Admin.create({
    username,
    password: hashedPassword
  });

  console.log("Initial admin account created.");
}

async function addSampleData() {
  const sampleDestinations = [
    {
      name: "Bali",
      country: "Indonesia",
      category: "Beach",
      price: 25000,
      days: 5,
      emoji: "🏝️",
      image: "photo-1537996194471-e657df975ab4",
      description: "Discover tropical beaches, green rice terraces, beautiful temples and relaxing island life.",
      foods: [
        { name: "Nasi Goreng", info: "Indonesian fried rice with vegetables and seasonings." },
        { name: "Satay", info: "Grilled marinated meat skewers with peanut sauce." },
        { name: "Mie Goreng", info: "Indonesian stir-fried noodles with vegetables." }
      ],
      bestTime: "April to October",
      tip: "Visit Ubud for rice terraces and cultural experiences."
    },
    {
      name: "Swiss Alps",
      country: "Switzerland",
      category: "Mountains",
      price: 85000,
      days: 7,
      emoji: "🏔️",
      image: "photo-1531366936337-7c912a4589a7",
      description: "Experience snow-covered mountains, alpine villages, scenic train rides and crystal-clear lakes.",
      foods: [
        { name: "Cheese Fondue", info: "Melted Swiss cheese traditionally served with bread." },
        { name: "Rösti", info: "A crispy Swiss potato dish." },
        { name: "Swiss Chocolate", info: "Famous smooth and rich chocolate." }
      ],
      bestTime: "June to September",
      tip: "Check mountain railway schedules before travelling."
    },
    {
      name: "Paris",
      country: "France",
      category: "City",
      price: 65000,
      days: 6,
      emoji: "🗼",
      image: "photo-1502602898657-3e91760cbb34",
      description: "Explore the Eiffel Tower, art museums, romantic streets, charming cafes and French culture.",
      foods: [
        { name: "Croissant", info: "A buttery, flaky French pastry." },
        { name: "Crêpes", info: "Thin pancakes with sweet or savoury fillings." },
        { name: "French Onion Soup", info: "Traditional onion soup topped with bread and cheese." }
      ],
      bestTime: "April to June",
      tip: "Explore smaller streets and bakeries beyond major tourist attractions."
    },
    {
      name: "Kyoto",
      country: "Japan",
      category: "Culture",
      price: 75000,
      days: 6,
      emoji: "⛩️",
      image: "photo-1493976040374-85c8e12f0c0e",
      description: "Visit traditional temples, peaceful gardens, bamboo forests and historic Japanese streets.",
      foods: [
        { name: "Matcha Desserts", info: "Cakes and sweets made with green tea powder." },
        { name: "Yudofu", info: "Traditional Kyoto tofu simmered in broth." },
        { name: "Ramen", info: "Japanese noodles served in flavourful broth." }
      ],
      bestTime: "March to May",
      tip: "Visit Arashiyama Bamboo Grove early to avoid crowds."
    },
    {
      name: "Manali",
      country: "India",
      category: "Mountains",
      price: 12000,
      days: 4,
      emoji: "🏔️",
      image: "photo-1626621341517-bbf3d9990a23",
      description: "Enjoy Himalayan mountain views, pine forests, snow activities and peaceful valleys.",
      foods: [
        { name: "Siddu", info: "Traditional Himachali steamed bread." },
        { name: "Dham", info: "A festive Himachali meal with regional dishes." },
        { name: "Trout Fish", info: "A popular regional fish dish." }
      ],
      bestTime: "March to June",
      tip: "Carry warm clothing because mountain weather can change quickly."
    },
    {
      name: "Maldives",
      country: "Maldives",
      category: "Beach",
      price: 55000,
      days: 5,
      emoji: "🏝️",
      image: "photo-1514282401047-d79a71a590e8",
      description: "Relax on white-sand beaches, explore coral reefs and enjoy turquoise tropical waters.",
      foods: [
        { name: "Mas Huni", info: "Tuna, coconut, onion and chilli traditionally eaten at breakfast." },
        { name: "Garudhiya", info: "A clear fish broth commonly made with tuna." },
        { name: "Bis Keemiya", info: "A savoury pastry with egg, cabbage or tuna." }
      ],
      bestTime: "November to April",
      tip: "Respect local customs when visiting inhabited islands."
    },
    {
      name: "Dubai",
      country: "United Arab Emirates",
      category: "City",
      price: 45000,
      days: 5,
      emoji: "🏙️",
      image: "photo-1512453979798-5ea266f8880c",
      description: "Experience modern architecture, desert safaris, shopping destinations and waterfront views.",
      foods: [
        { name: "Shawarma", info: "Seasoned meat wrapped in flatbread." },
        { name: "Machboos", info: "Spiced rice cooked with meat or seafood." },
        { name: "Luqaimat", info: "Sweet fried dumplings with date syrup." }
      ],
      bestTime: "November to March",
      tip: "Book outdoor activities for cooler morning or evening hours."
    },
    {
      name: "Santorini",
      country: "Greece",
      category: "Beach",
      price: 70000,
      days: 6,
      emoji: "🌅",
      image: "photo-1613395877344-13d4a8e0d49e",
      description: "Discover whitewashed villages, blue-domed churches, volcanic landscapes and sunset views.",
      foods: [
        { name: "Fava", info: "A creamy Greek dish made from yellow split peas." },
        { name: "Tomatokeftedes", info: "Local tomato fritters with herbs." },
        { name: "Greek Salad", info: "Tomato, cucumber, olives and feta cheese." }
      ],
      bestTime: "May to October",
      tip: "Explore quieter villages beyond Oia."
    },
    {
      name: "Jaipur",
      country: "India",
      category: "Culture",
      price: 10000,
      days: 3,
      emoji: "🏰",
      image: "photo-1599661046827-dacff0c0f09a",
      description: "Explore royal palaces, colourful bazaars, historic forts and Rajasthan's rich heritage.",
      foods: [
        { name: "Dal Baati Churma", info: "A traditional Rajasthani lentil and wheat-based meal." },
        { name: "Ghewar", info: "A traditional Rajasthani sweet." },
        { name: "Pyaaz Kachori", info: "Crispy pastry filled with spiced onion." }
      ],
      bestTime: "October to March",
      tip: "Visit Hawa Mahal and Amber Fort early in the day."
    },
    {
      name: "Mumbai",
      country: "India",
      category: "City",
      price: 14000,
      days: 3,
      emoji: "🌆",
      image: "photo-1570168007204-dfb528c6958f",
      description: "Experience Marine Drive, historic architecture, bustling markets and a lively coastal atmosphere.",
      foods: [
        { name: "Vada Pav", info: "Spicy potato fritter served in a bread roll." },
        { name: "Pav Bhaji", info: "Vegetable curry served with toasted bread rolls." },
        { name: "Bombay Sandwich", info: "Layered vegetable sandwich with chutney and spices." }
      ],
      bestTime: "November to February",
      tip: "Allow extra travel time during local train rush hour."
    },
    {
      name: "Rome",
      country: "Italy",
      category: "Culture",
      price: 60000,
      days: 5,
      emoji: "🏛️",
      image: "photo-1552832230-c0197dd311b5",
      description: "Explore the Colosseum, ancient ruins, grand piazzas and famous Italian neighbourhoods.",
      foods: [
        { name: "Carbonara", info: "Roman pasta with eggs, cheese and black pepper." },
        { name: "Supplì", info: "Fried rice croquettes often filled with mozzarella." },
        { name: "Pizza al Taglio", info: "Roman pizza sold by the slice or weight." }
      ],
      bestTime: "April to June",
      tip: "Reserve tickets in advance for popular historic sites."
    },
    {
      name: "Tokyo",
      country: "Japan",
      category: "City",
      price: 80000,
      days: 6,
      emoji: "🏙️",
      image: "photo-1540959733332-eab4deabeeaf",
      description: "Discover neon-lit streets, traditional shrines, shopping districts and modern Japanese culture.",
      foods: [
        { name: "Sushi", info: "Vinegared rice with seafood or other toppings." },
        { name: "Ramen", info: "Noodles served in a flavourful broth." },
        { name: "Tempura", info: "Lightly battered and deep-fried seafood or vegetables." }
      ],
      bestTime: "March to May",
      tip: "Get an IC transport card for easier local travel."
    },
    {
      name: "London",
      country: "United Kingdom",
      category: "City",
      price: 90000,
      days: 6,
      emoji: "🇬🇧",
      image: "photo-1513635269975-59663e0ac1ad",
      description: "Visit royal landmarks, world-famous museums, riverside attractions and historic neighbourhoods.",
      foods: [
        { name: "Fish and Chips", info: "Battered fried fish served with chips." },
        { name: "Sunday Roast", info: "Roasted meat or an alternative with vegetables and gravy." },
        { name: "Afternoon Tea", info: "Tea served with sandwiches, scones and sweet treats." }
      ],
      bestTime: "May to September",
      tip: "Many major museums offer free general admission."
    },
    {
      name: "New York",
      country: "USA",
      category: "City",
      price: 120000,
      days: 7,
      emoji: "🗽",
      image: "photo-1496442226666-8d4d0e62e6e9",
      description: "Experience skyscrapers, Central Park, Broadway, museums and diverse neighbourhoods.",
      foods: [
        { name: "New York Pizza", info: "Large, thin pizza slices with a foldable crust." },
        { name: "Bagels", info: "Ring-shaped bread served with various fillings." },
        { name: "Cheesecake", info: "A rich dessert with creamy cheese filling." }
      ],
      bestTime: "April to June",
      tip: "Use the subway to travel around the city efficiently."
    },
    {
      name: "Iceland",
      country: "Iceland",
      category: "Nature",
      price: 110000,
      days: 7,
      emoji: "🌋",
      image: "photo-1476610182048-b716b8518aae",
      description: "Explore waterfalls, glaciers, volcanic landscapes, hot springs and dramatic coastlines.",
      foods: [
        { name: "Icelandic Lamb Soup", info: "Hearty soup with lamb and vegetables." },
        { name: "Skyr", info: "A thick Icelandic dairy product often eaten with fruit." },
        { name: "Plokkfiskur", info: "A fish dish mixed with potatoes and creamy sauce." }
      ],
      bestTime: "June to August",
      tip: "Check road and weather conditions before long drives."
    },
    {
      name: "Agra",
      country: "India",
      category: "Culture",
      price: 8000,
      days: 2,
      emoji: "🕌",
      image: "photo-1564507592333-c60657eea523",
      description: "Discover the Taj Mahal, Mughal architecture, historic gardens and traditional markets.",
      foods: [
        { name: "Petha", info: "A famous Agra sweet made from ash gourd." },
        { name: "Bedai and Jalebi", info: "A popular breakfast of spicy fried bread and sweet jalebi." },
        { name: "Mughlai Cuisine", info: "Rich regional dishes influenced by Mughal cooking." }
      ],
      bestTime: "October to March",
      tip: "Check the Taj Mahal's weekly closing day before visiting."
    },
    {
      name: "Goa",
      country: "India",
      category: "Beach",
      price: 16000,
      days: 4,
      emoji: "🏖️",
      image: "photo-1512343879784-a960bf40e7f2",
      description: "Enjoy sandy beaches, Portuguese-influenced architecture, coastal scenery and vibrant markets.",
      foods: [
        { name: "Goan Fish Curry", info: "A coastal curry with fish, coconut and spices." },
        { name: "Bebinca", info: "A traditional layered Goan dessert." },
        { name: "Ros Omelette", info: "An omelette served with spicy curry gravy." }
      ],
      bestTime: "November to February",
      tip: "Explore local markets and heritage areas as well as beaches."
    },
    {
      name: "Ahmedabad",
      country: "India",
      category: "Culture",
      price: 7000,
      days: 2,
      emoji: "🏙️",
      image: "photo-1595658658481-d53d3f999875",
      description: "Explore the old city, stepwells, riverside attractions and Gujarat's vibrant food culture.",
      foods: [
        { name: "Dhokla", info: "A soft, savoury steamed gram-flour snack." },
        { name: "Fafda-Jalebi", info: "Crispy savoury strips served with sweet jalebi." },
        { name: "Gujarati Thali", info: "A meal with dal, vegetables, roti and rice." }
      ],
      bestTime: "November to February",
      tip: "Explore the old city heritage area and local food markets."
    },
    {
      name: "Singapore",
      country: "Singapore",
      category: "City",
      price: 55000,
      days: 4,
      emoji: "🌆",
      image: "photo-1525625293386-3f8f99389edd",
      description: "Visit waterfront gardens, modern landmarks, multicultural neighbourhoods and lively food centres.",
      foods: [
        { name: "Hainanese Chicken Rice", info: "Chicken served with fragrant rice and dipping sauces." },
        { name: "Chilli Crab", info: "Crab in a spicy-sweet sauce." },
        { name: "Laksa", info: "Noodle soup with a spiced broth." }
      ],
      bestTime: "February to April",
      tip: "Visit hawker centres to sample local dishes."
    },
    {
      name: "Istanbul",
      country: "Turkey",
      category: "Culture",
      price: 50000,
      days: 5,
      emoji: "🕌",
      image: "photo-1524231757912-21f4fe3a7200",
      description: "Experience historic mosques, bustling bazaars, Bosphorus views and a blend of cultures.",
      foods: [
        { name: "Döner Kebab", info: "Seasoned meat cooked on a rotating spit." },
        { name: "Baklava", info: "Layered pastry with nuts and syrup." },
        { name: "Simit", info: "Circular sesame-crusted bread." }
      ],
      bestTime: "April to May",
      tip: "Explore both the historic and modern parts of the city."
    }
  ];

  for (const sample of sampleDestinations) {
    const existing = await Destination.findOne({
      name: {
        $regex: `^${sample.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i"
      }
    });

    if (!existing) {
      await Destination.create(sample);
    } else {
      // Fill missing details without overwriting existing admin edits.
      const updates = {};

      for (const [key, value] of Object.entries(sample)) {
        const currentValue = existing[key];

        const isMissing =
          currentValue === undefined ||
          currentValue === null ||
          currentValue === "" ||
          (Array.isArray(value) &&
            Array.isArray(currentValue) &&
            currentValue.length === 0);

        if (isMissing) {
          updates[key] = value;
        }
      }

      if (Object.keys(updates).length > 0) {
        await Destination.updateOne(
          { _id: existing._id },
          { $set: updates }
        );
      }
    }
  }

  console.log("All 20 destinations checked in MongoDB.");
}
// ================================
// START SERVER
// ================================
async function startServer() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ||
      "mongodb://127.0.0.1:27017/wanderlist"
    );

    console.log("Connected to MongoDB.");

await createInitialAdmin();
await addSampleData();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(
        `Travel Bucket List API running at http://localhost:${PORT}`
      );

    });
  } catch (error) {
    console.error("Server startup error:", error.message);
    process.exit(1);
  }
}

startServer();
