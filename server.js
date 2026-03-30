const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://db_service:27017/portfolio";

mongoose
    .connect(MONGO_URI)
    .then(() => console.log(`Connected to MongoDB: ${MONGO_URI}`))
    .catch((err) => console.error("Connection error:", err));

const ProjectSchema = new mongoose.Schema({
    title: String,
    slug: String,
    category: String,
    featured: Boolean,
});

const Project = mongoose.model("Project", ProjectSchema, "projects");

app.get("/api/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch projects" });
    }
});

app.listen(PORT, () => {
    console.log(`API service listening on port ${PORT}`);
});