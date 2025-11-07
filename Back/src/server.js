import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import userRouter from './Router/userRouter.js'



const app = express();


app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));
app.use('/api/vp' , userRouter);


const start = async () => {
  try {
    await mongoose.connect("mongodb+srv://vanshparmar:Vansh@cluster0.ubulfus.mongodb.net/?appName=Cluster0");
    console.log(" MongoDB done");
  } catch (error) {
    console.error(" MongoDB Connection Fail:", error);
  }
};


const experienceSchema = new mongoose.Schema({
  company: String,
  position: String,
  experienceType: String,
  difficulty: String,
  rounds: Number,
  experience: String,
  rating: Number,
  status: { type: String, default: "pending" },
  date: { type: Date, default: Date.now },
});


const Experience = mongoose.model("Experience", experienceSchema);


app.post("/api/submit", async (req, res) => {
  try {
    const newExperience = new Experience(req.body);
    await newExperience.save();
    res.status(201).json({ message: "Experience submitted successfully" });
  } catch (err) {
    console.error("Error saving experience:", err);
    res.status(500).json({ message: "Error saving experience" });
  }
});




app.get("/api/experiences", async (req, res) => {
  try {
    const experiences = await Experience.find({ status: "approved" });
    res.json(experiences);
  } catch (err) {
    res.status(500).json({ message: "Error fetching experiences" });
  }
});

app.get("/api/admin/experiences", async (req, res) => {
  try {
    const experiences = await Experience.find();
    res.json(experiences);
  } catch (err) {
    res.status(500).json({ message: "Error fetching all experiences" });
  }
});


app.patch("/api/admin/experience/:id", async (req, res) => {
  try {
    const { status } = req.body; // status = "approved" or "rejected"
    await Experience.findByIdAndUpdate(req.params.id, { status });
    res.json({ message: `Experience ${status}` });
  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
});



const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(` Server run on port ${PORT}`));

start();
