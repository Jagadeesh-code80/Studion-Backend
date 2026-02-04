const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const bannerRoutes = require("./routes/banners");
const serviceRoutes = require("./routes/services");
const galleryRoutes = require("./routes/gallery");
const reviewRoutes = require("./routes/reviews");
const imageUploadRoutes = require("./routes/image_upload");
const bookingRoutes = require("./routes/booking");
const contactUsRoutes = require("./routes/contactUs");
const subscriptionPlanRoutes = require("./routes/subscriptionPlans");
const teamRoutes = require("./routes/team");
const videoRoutes = require("./routes/videos");
const testimonialRoutes = require("./routes/testimonials");
const connectDB = require("./database/dbConnection");
const bodyParser = require('body-parser');



dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// Connect MongoDB
connectDB();

// Middlewares
app.use(cors());

// app.use(cors({
//   origin: [
//     'https://ecom-admin-51da0.web.app',
//     'https://hms-software-c541f.web.app',
//   ],
//   credentials: true
// }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/images", imageUploadRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/contact", contactUsRoutes);
app.use("/api/subscription-plans", subscriptionPlanRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/testimonials", testimonialRoutes);

// Test route
app.get("/", (req, res) => res.send("API is running"));

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
