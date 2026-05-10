import express from "express";
import db from "../db/conn.mjs";
import { ObjectId } from "mongodb";

const router = express.Router();

router.get("/:heroId", async (req, res) => {
  const collection = await db.collection("comments");
  const results = await collection
    .find({ heroId: req.params.heroId })
    .sort({ date: -1 })
    .toArray();

  res.status(200).json(results);
});

router.post("/:heroId", async (req, res) => {
  const collection = await db.collection("comments");

  const comment = {
    heroId: req.params.heroId,
    heroName: req.body.heroName,
    userName: req.body.userName,
    commentText: req.body.commentText,
    date: new Date()
  };

  const result = await collection.insertOne(comment);

  res.status(201).json({
    _id: result.insertedId,
    ...comment
  });
});

router.delete("/:commentId", async (req, res) => {
  const collection = await db.collection("comments");

  const result = await collection.deleteOne({
    _id: new ObjectId(req.params.commentId)
  });

  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Comment not found" });
  }

  res.status(200).json({ message: "Comment deleted" });
});

export default router;