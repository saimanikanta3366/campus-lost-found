import express from "express";
import User from "../models/user.js";
import Item from "../models/item.js";
import Claim from "../models/Claim.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin dashboard statistics
router.get("/stats", protect, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const totalItems = await Item.countDocuments();
        const lostItems = await Item.countDocuments({ type: "Lost" });
        const foundItems = await Item.countDocuments({ type: "Found" });

        const totalClaims = await Claim.countDocuments();
        const pendingClaims = await Claim.countDocuments({ status: "Pending" });
        const approvedClaims = await Claim.countDocuments({ status: "Approved" });
        const rejectedClaims = await Claim.countDocuments({ status: "Rejected" });

        res.status(200).json({
            totalStudents,
            totalItems,
            lostItems,
            foundItems,
            totalClaims,
            pendingClaims,
            approvedClaims,
            rejectedClaims
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;