
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const userRoutes = require("./routes/userRoutes");
// const todoRoutes = require("./routes/todoRoutes");

// const app = express();

// // ✅ Middleware
// app.use(cors());
// app.use(express.json());

// // ✅ Connect to MongoDB (your database: payal)
// mongoose
//   .connect("mongodb://127.0.0.1:27017/payal", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB Connected to 'payal' database"))
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// // ✅ Routes
// app.use("/api", userRoutes);
// app.use("/api", todoRoutes);

// // ✅ Start Server
// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });



// const express = require('express');
// const cors = require('cors');
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const authRoutes = require('./routes/authRoutes');
// const todoRoutes = require('./routes/todoRoutes');

// dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('MongoDB connected'))
//   .catch((err) => console.log(err));

// app.use('/api', authRoutes);
// app.use('/api', todoRoutes);

// app.listen(3000, () => console.log('✅ Server running on port 3000'));


// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const cors = require("cors");

// dotenv.config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// const userRoutes = require("./routes/userRoutes");
// const todoRoutes = require("./routes/todoRoutes");

// app.use("/api/users", userRoutes);
// app.use("/api/todos", todoRoutes);

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected to payal"))
//   .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // ✅ Middleware
// app.use(cors({
//   origin: "*", // allow all origins (or set your Flutter app's origin)
// }));
// app.use(express.json());

// // ✅ Import routes
// const userRoutes = require("./routes/userRoutes");
// const todoRoutes = require("./routes/todoRoutes");

// // ✅ Use routes
// // Example:
// //  POST /api/users          → Register new user
// //  POST /api/users/login    → Login existing user
// app.use("/api/users", userRoutes);
// app.use("/api/todos", todoRoutes);

// // ✅ Default route
// app.get("/", (req, res) => {
//   res.send("Server is running ✅");
// });

// const PORT = process.env.PORT || 3000;

// // ✅ Connect to MongoDB
// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log("✅ MongoDB Connected");
//     app.listen(PORT, "0.0.0.0", () => // 👈 important for Android access
//       console.log(`🚀 Server running on http://0.0.0.0:${PORT}`)
//     );
//   })
//   .catch((err) => console.error("❌ MongoDB connection error:", err));




// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// // ✅ Middleware
// app.use(
//   cors({
//     origin: "*", // for local dev; restrict later if needed
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );
// app.use(express.json());

// // ✅ Import routes
// const userRoutes = require("./routes/userRoutes");
// const todoRoutes = require("./routes/todoRoutes");


// // ✅ API routes
// // Example:
// //  POST /api/users          → Register new user
// //  POST /api/users/login    → Login existing user
// //  GET  /api/todos          → Get todos
// app.use("/api/users", userRoutes);
// app.use("/api/todos", todoRoutes);


// // ✅ Default root route (for health check)
// app.get("/", (req, res) => {
//   res.status(200).send("✅ ToDo App Server is Running Successfully!");
// });

// // ✅ Catch-all for unknown routes
// app.use((req, res) => {
//   res.status(404).json({ message: "Route not found" });
// });

// const PORT = process.env.PORT || 3000;

// // ✅ Connect to MongoDB and Start Server
// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log("✅ MongoDB Connected Successfully!");
//     app.listen(PORT, "0.0.0.0", () =>
//       console.log(`🚀 Server running at: http://localhost:${PORT}`)
//     );
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB Connection Error:", err.message);
//     process.exit(1);
//   });

//   // ✅ STEP 3 — Handle invalid URLs
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found. Please check the URL.",
//   });
// });

// // ✅ STEP 3 — Global error handler
// app.use((err, req, res, next) => {
//   console.error("💥 Error:", err);
//   res.status(500).json({
//     success: false,
//     message: "Internal server error.",
//   });
// });




const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ Middleware
app.use(
  cors({
    origin: "*", // for local dev; restrict later if needed
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
 
// ✅ Import routes
const userRoutes = require("./routes/userRoutes");

// ✅ Use routes
app.use("/api/users", userRoutes);
app.use("/api/todos", require("./routes/todoRoutes")); // 👈 updated line

// ✅ Default root route (for health check)
app.get("/", (req, res) => {
  res.status(200).send("✅ ToDo App Server is Running Successfully!");
});

// ✅ Catch-all for invalid URLs
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found. Please check the URL.",
  });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error("💥 Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
});

const PORT = process.env.PORT || 3000;

// ✅ Connect to MongoDB and Start Server
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB Connected Successfully!");
    app.listen(PORT, "0.0.0.0", () =>
      console.log(`🚀 Server running at: http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });
