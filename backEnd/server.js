import express from "express";
import env from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
const app = express();
const port = 3000;

env.config();
app.use(cors());
app.use(express.json());

let mongoURI = process.env.MONGO_URI;

const connectDB = async () => {
  await mongoose.connect(mongoURI);
  console.log("Successfully connected to db");
};
connectDB();

const dataSchema = new mongoose.Schema({
  site: String,
  username: String,
  password: String,
});

const Data = new mongoose.model("Password", dataSchema);

app.get("/", async (req, res) => {
  let password = await Data.find();
  res.send(password);
});

app.post("/", async (req, res) => {
  let password = await Data.create(req.body);
  res.send(password);
});

app.put("/", async (req, res) => {
  let { id, ...updateData } = req.body;
  let password = await Data.findByIdAndUpdate(id, updateData, { new: true });
  res.send(password);
});

app.delete("/", async (req, res) => {
  let { id } = req.body;
  await Data.deleteOne({ _id: id });
  res.send("You data is successfully deleted");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
