import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "10mb" }));

// Upload route
app.post("/upload", (req, res) => {
  const { image } = req.body;
  const base64Data = image.replace(/^data:image\/png;base64,/, "");

  fs.writeFile("uploads/issue.png", base64Data, "base64", (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Image uploaded successfully" });
  });
});

app.listen(5000, () => console.log("Server running on port 5000 🚀"));
