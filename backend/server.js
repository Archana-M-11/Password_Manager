import express from "express";
import dotenv from "dotenv";
import { connect, getDb } from "./config/connection.js";
import cors from "cors"; // 👈 add this
import { ObjectId } from "mongodb";

dotenv.config();

const app = express();
const port = 3000;

// ✅ Middlewares
app.use(cors());          // allow React frontend to access APIs
app.use(express.json());  // replaces body-parser.json()

async function startServer() {
  try {
    await connect();
    console.log("✅ Database connected!");

    // GET all passwords
    app.get("/", async (req, res) => {
      try {
        const db = getDb();
        const collection = db.collection("passwords");
        const findResult = await collection.find({}).toArray();
        res.json(findResult);
      } catch (err) {
        console.error("Error fetching data:", err);
        res.status(500).send("Internal Server Error");
      }
    });

    // POST new password
    app.post("/", async (req, res) => {
      try {
        const db = getDb();
        const password = req.body;
        const collection = db.collection("passwords");
        const result = await collection.insertOne(password);
        res.send({ success: true, insertedId: result.insertedId });
      } catch (err) {
        console.error("Error inserting data:", err);
        res.status(500).send("Internal Server Error");
      }
    });

    // DELETE password by ID
    app.delete("/:id", async (req, res) => {
      try {
        const db = getDb();
        const collection = db.collection("passwords");
        const id = req.params.id;

        const result = await collection.deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 1) {
          res.send({ success: true, message: "Password deleted" });
        } else {
          res.status(404).send({ success: false, message: "Password not found" });
        }
      } catch (err) {
        console.error("Error deleting data:", err);
        res.status(500).send("Internal Server Error");
      }
    });

    // Start server
    app.listen(port, () => {
      console.log(`🚀 Server listening on port ${port}`);
    });
  } catch (err) {
    console.error("❌ Failed to connect to database:", err);
  }
}

startServer();
