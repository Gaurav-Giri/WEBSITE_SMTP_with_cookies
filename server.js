

// Middleware
// app.use(cors());
// const corsOptions = {
//   origin: "http://localhost:3000", // frontend origin
//   credentials: true, // allow cookies/auth headers
// };

// dynamic origin function
// app.use(cors({
//   origin: (origin, callback) => {
//     // allow requests with no origin (like mobile apps, curl, Postman)
//     if (!origin) return callback(null, true);

//     // Example: allow localhost:3000 and any LAN IP :3000
//     if (
//       origin.startsWith("http://localhost:3000") ||
//       /^http:\/\/10\.\d+\.\d+\.\d+:3000$/.test(origin)
//     ) {
//       callback(null, true);  // ✅ allow
//     } else {
//       callback(new Error("CORS not allowed for this origin: " + origin));
//     }
//   },
//   methods: "GET,POST,PUT,DELETE",
//   credentials: true
// }));


// app.use(cors({
//   origin: (origin, callback) => {
//     if (!origin) return callback(null, true);

//     if (
//       origin.startsWith("http://localhost:3000") || 
//       /^http:\/\/10\.\d+\.\d+\.\d+:3000$/.test(origin) ||
//       origin === "https://ppjqq76x-3000.inc1.devtunnels.ms"  // ✅ allow your frontend tunnel
//     ) {
//       callback(null, true);
//     } else {
//       callback(new Error("CORS not allowed for this origin: " + origin));
//     }
//   },
//   methods: "GET,POST,PUT,DELETE",
//   credentials: true
// }));

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// const http = require("http");
// const { Server } = require("socket.io");
const authRoutes = require('./routes/authRoutes');


const app = express();
// const server = http.createServer(app);


// const io = new Server(server, {
//   cors: {
//     origin: [
//       "http://localhost:3000",
//       "https://ppjqq76x-3000.inc1.devtunnels.ms"
//     ],
//     methods: ["GET", "POST"],
//     credentials:true
//   }
// });

app.use(express.json());


app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    const allowedOrigins = [
      "http://localhost:3000",
      "https://ppjqq76x-3000.inc1.devtunnels.ms"
    ];

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS not allowed for this origin: " + origin));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


// app.use(cors(corsOptions));



//---------- Database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api', authRoutes);






//----------- Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!' });
});


// -------------------- Socket.IO --------------------


// io.on("connection", (socket) => {
//   console.log("🔌 Client connected:", socket.id);

//   // Example event: receive + broadcast message
//   socket.on("message", (msg) => {
//     console.log("📩 Message from client:", msg);
//     socket.broadcast.emit("message", msg);
//   });

//   socket.on("disconnect", () => {
//     console.log("❌ Client disconnected:", socket.id);
//   });
// });

// -------------------- Start Server --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));