import express from "express";
import db from "../db/conn.mjs";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const collection = db.collection("favourites");
    const results = await collection.find({}).sort({ addedDate: -1 }).toArray();
    res.status(200).json(results);
  } catch (error) {
    console.error("Error getting favourites:", error);
    res.status(500).json({
      message: "Could not get favourites",
      error: error.message
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const collection = db.collection("favourites");

    const favourite = {
      heroId: req.body.heroId,
      name: req.body.name,
      imageUrl: req.body.imageUrl,
      publisher: req.body.publisher,
      alignment: req.body.alignment,
      addedDate: new Date()
    };

    const existing = await collection.findOne({ heroId: favourite.heroId });

    if (existing) {
      return res.status(409).json({ message: "Hero is already in favourites" });
    }

    const result = await collection.insertOne(favourite);

    res.status(201).json({
      _id: result.insertedId,
      ...favourite
    });
  } catch (error) {
    console.error("Error adding favourite:", error);
    res.status(500).json({
      message: "Could not add favourite",
      error: error.message
    });
  }
});

router.delete("/:heroId", async (req, res) => {
  try {
    const collection = db.collection("favourites");
    const result = await collection.deleteOne({ heroId: req.params.heroId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Favourite not found" });
    }

    res.status(200).json({ message: "Favourite deleted" });
  } catch (error) {
    console.error("Error deleting favourite:", error);
    res.status(500).json({
      message: "Could not delete favourite",
      error: error.message
    });
  }
});

export default router;