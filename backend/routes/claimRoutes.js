import express from "express";
import Claim from "../models/Claim.js";
import Item from "../models/item.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit a claim
router.post("/:itemId", protect, async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                message: "Please provide a claim message"
            });
        }

        const item = await Item.findById(req.params.itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        const claim = await Claim.create({
            item: item._id,
            student: req.user._id,
            message
        });

        res.status(201).json({
            message: "Claim submitted successfully",
            claim
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get claims submitted by the logged-in student
router.get("/my-claims", protect, async (req, res) => {
    try {
        const claims = await Claim.find({
            student: req.user._id
        })
            .populate("item")
            .sort({ createdAt: -1 });

        res.status(200).json(claims);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all claims (Admin only)
router.get("/", protect, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        const claims = await Claim.find()
            .populate("item")
            .populate("student", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(claims);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin approves or rejects a claim
router.put("/:claimId", protect, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        const { status } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Approved or Rejected"
            });
        }

        const claim = await Claim.findByIdAndUpdate(
            req.params.claimId,
            { status },
            { new: true }
        );

        if (!claim) {
            return res.status(404).json({
                message: "Claim not found"
            });
        }

        res.status(200).json({
            message: `Claim ${status.toLowerCase()} successfully`,
            claim
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;