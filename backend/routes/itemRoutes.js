import protect from "../middleware/authMiddleware.js";
import express from "express";
import Item from "../models/item.js";

const router = express.Router();

// Get all lost and found items
// Search and filter lost and found items
router.get("/", async (req, res) => {
    try {
        const { keyword, category, location, type } = req.query;

        const filter = {};

        if (keyword) {
            filter.$or = [
                { name: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        if (location) {
            filter.location = { $regex: location, $options: "i" };
        }

        if (type) {
            filter.type = type;
        }

        const items = await Item.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Add a new lost or found item
router.post("/", protect, async (req, res) => {
    try {
        const {
            name,
            category,
            description,
            location,
            date,
            type,
            image
        } = req.body;

        const newItem = new Item({
            name,
            category,
            description,
            location,
            date,
            type,
            image
        });

        const savedItem = await newItem.save();

        res.status(201).json({
            message: "Item added successfully!",
            item: savedItem
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;