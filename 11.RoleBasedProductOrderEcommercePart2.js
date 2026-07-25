//model
const mongoose =require("mongoose");
const productSchema = 
new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
 
    stock: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
); 

module.exports =mongoose.model
("ProductsCollection",productSchema);

//middleware role
// Role-based access
module.exports = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return res.status(403).json({
        message: "Access denied",
      });

    next();
  };
};
//productMw
const validateproduct = (req, res, next) => {
  const { name, price, stock, category } = req.body;
  if (!name || price === undefined || stock === undefined || !category) {
    return res.status(400).json({ message: "ALL fields required " });
  }

  next();
};
module.exports = validateproduct;

//..........productcontroller
 // # Product CRUD & search
const productModel = require("../models2/product");
 
exports.createProduct = async (req, res) => {
  try {
    const newProduct = await productModel.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: newProduct,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await productModel.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.GetProductById = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const updateProduct = await productModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    ); //new-true will return updated existing one or return same original one
    if (!updateProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res
      .status(200)
      .json({
        success: true,
        message: "Product updated successfully",
        data: updateProduct,
      });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await productModel.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

 // Search Products
exports.searchProducts = async (req, res) => {
    let result = await productModel.find();

    // Filter by category
    if (req.query.category) {
        result = result.filter(
            item =>
                item.category.toLowerCase() ===
                req.query.category.toLowerCase()
        );
    }

    // Filter by quantity
    if (req.query.stock) {
        result = result.filter(
            item => item.stock == req.query.stock
        );
    }

    // Search by item name
    if (req.query.search) {
        result = result.filter(item =>
            item.name
                .toLowerCase()
                .includes(req.query.search.toLowerCase())
        );
    }

    // Sort
    if (req.query.sort) {
        switch (req.query.sort) {
            case "name":
                result.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                break;

            case "price":
                result.sort((a, b) =>
                    a.price - b.price
                );
                break;

            case "stock":
                result.sort((a, b) =>
                    a.stock - b.stock
                );
                break;
        }
    }

    res.status(200).json({
        message: "Products fetched successfully",
        data: result
    });
};
//.............productRoutes
const express = require("express");
const router = express.Router();

const Validateproduct = require("../middlewares5/product.middleware");
const auth = require("../middlewares5/auth.middleware");
const role = require("../middlewares5/role.middleware");

const productController = require("../controller3/product.controller");
 
//http://localhost:3000/products/
//Request--  Tokenverify--Admincheck--Validate body--Create product
router.post("/",auth,role("admin"),Validateproduct,productController.createProduct);
router.get("/",productController.getProducts);
router.get("/search", productController.searchProducts);
router.get("/:id", productController.GetProductById);
//http://localhost:3000/products/update/:id
router.put("/:id",auth, role("admin"),productController.updateProduct);
router.delete("/:id",auth, role("admin"),productController.deleteProduct);

module.exports = router;

//.........ordercontroller
// Order management

const Order = require("../models2/order");
const Product = require("../models2/product");

exports.createOrder = async (req, res) => {
  try {
    const { products } = req.body;

    const productIds = products.map((item) => item.product);

  console.log("BODY:", products);
  console.log("IDS:", productIds);

  const dbProducts = await Product.find({
    _id: { $in: productIds },
  });

  console.log("FOUND:", dbProducts);
    if (dbProducts.length !== productIds.length) {
      return res.status(404).json({
        message: "One or more products not found",
      });
    }

    let totalAmount = 0;

    for (const item of products) {
      const product = dbProducts.find((p) => p._id.toString() === item.product);

      totalAmount += product.price * item.quantity;
    }

    const order = await Order.create({
      user: req.user._id,
      products,
      totalAmount,
    });

    res.status(201).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).populate("products.product");

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update orders
exports.updateOrder = async (req, res) => {
  try {
    const { products } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    const productIds = products.map((item) => item.product);

    const dbProducts = await Product.find({
      _id: { $in: productIds },
    });

    if (dbProducts.length !== productIds.length) {
      return res.status(404).json({
        message: "One or more products not found",
      });
    }

    let totalAmount = 0;

    for (const item of products) {
      const product = dbProducts.find((p) => p._id.toString() === item.product);

      totalAmount += product.price * item.quantity;
    }

    order.products = products;
    order.totalAmount = totalAmount;

    await order.save();

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update order status (admin only)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All orders (admin only)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product");

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//oder routes
const router = require("express").Router();


const auth = require("../middlewares5/auth.middleware");
const role = require("../middlewares5/role.middleware");

const {
  createOrder,
  getMyOrders,
  updateOrder,
  deleteOrder,
  updateOrderStatus,
  getAllOrders,
} = require("../controller3/order.controller");

//// GENERIC ROUTES LAST
router.post("/", auth, createOrder);
router.get("/my-orders", auth, getMyOrders);

// status and order view (admin only)
router.get("/all", auth, role("admin"), getAllOrders);
router.put("/:id/status", auth, role("admin"), updateOrderStatus);


router.put("/:id", auth, updateOrder);
router.delete("/:id", auth, deleteOrder);



module.exports = router;

//.......userprofile routes
 const router = require("express").Router();
const auth = require("../middlewares5/auth.middleware");
// const role = require("../middlewares5/role.middleware");
const { getProfile } = require("../controller3/usersProfile.controller");

router.get("/profile", auth, getProfile);//because auth only checks login.//not role
// router.get("/profile", auth, role("admin"), getProfile);
module.exports = router;


//..................server.js
const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors");
app.use(cors());

const connectDB = require("./config1/db.config");
connectDB();

app.use(express.json());
//basic handler for server 500code
const errorHandler = require("./middlewares5/error.middleware");
app.use(errorHandler);

const authroutes = require("./routes4/auth.routes")
app.use("/api/users",authroutes  );
   
 const productRoutes = require("./routes4/product.routes");
  app.use("/api/products", productRoutes);

 const orderRoutes = require("./routes4/order.routes");
 app.use("/api/orders", orderRoutes);
 
const userRoutes = require("./routes4/userProfile.routes");
 app.use("/api/users", userRoutes);


app.listen(process.env.PORT, () => {
  console.log(`server running on port ${process.env.PORT}`);
});