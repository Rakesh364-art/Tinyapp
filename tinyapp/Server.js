const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { nanoid } = require("nanoid");
const Url = require("./models/Url");

const app = express();

const PORT = 5000;
const BASE_URL = "http://localhost:5000";

const MONGO_URI =
  "mongodb+srv://Rakeshpatel:nikki@mern.ciuiu.mongodb.net/";

app.use(cors());
app.use(express.json());

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("Mongo Error:", err));


 
app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ message: "URL is required" });
  }

  try {
    const shortId = nanoid(6);
    const shortUrl = `${BASE_URL}/${shortId}`;

    const newUrl = await Url.create({
      originalUrl,
      shortId,
      shortUrl,
    });

     
    return res.json({ data: newUrl });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

 
 
app.get("/stats/:shortId", async (req, res) => {
  const { shortId } = req.params;

  try {
    const stats = await Url.findOne({ shortId });

    if (!stats) return res.status(404).json({ message: "URL not found" });

    return res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
 
app.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;

  try {
    const urlData = await Url.findOne({ shortId });

    if (!urlData) return res.status(404).json({ message: "URL not found" });

    urlData.clicks += 1;
    await urlData.save();

    return res.redirect(urlData.originalUrl);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});



 
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
