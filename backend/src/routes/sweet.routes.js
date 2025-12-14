import express from "express";
import Sweet from "../models/Sweet.js";
import auth from "../middleware/auth.middleware.js";
import admin from "../middleware/admin.middleware.js";

const router = express.Router();

router.post("/", auth, admin, async (req, res) => {
    const sweet = await Sweet.create(req.body);
    res.json(sweet);
});

router.get("/", auth, async (req, res) => {
    const sweets = await Sweet.find();
    res.json(sweets);
});

router.put("/:id", auth, async (req, res) => {
    const sweet = await Sweet.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(sweet);
});

router.delete("/:id", auth, admin, async (req, res) => {
    await Sweet.findByIdAndDelete(req.params.id);
    res.json("Deleted");
});

router.post("/:id/purchase", auth, async (req, res) => {
    const sweet = await Sweet.findById(req.params.id);
    if (sweet.quantity === 0) return res.json("Out of stock");
    sweet.quantity--;
    await sweet.save();
    res.json(sweet);
});

router.post("/:id/restock", auth, admin, async (req, res) => {
    const sweet = await Sweet.findById(req.params.id);
    sweet.quantity += req.body.amount;
    await sweet.save();
    res.json(sweet);
});

export default router;
