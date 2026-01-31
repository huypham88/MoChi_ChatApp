import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protectedRoute = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res
                .status(401)
                .json({ message: "Không tìm thấy access token" });
        }

        const token = authHeader.split(" ")[1];

        // Verify token
        const decodedUser = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        // Tìm user
        const user = await User.findById(decodedUser.userId).select(
            "-hashPassword",
        );

        if (!user) {
            return res.status(404).json({ message: "User không tồn tại" });
        }

        req.user = user;

        next();
    } catch (error) {
        console.error("JWT verify error:", error);
        return res.status(403).json({
            message: "Access token không hợp lệ hoặc đã hết hạn",
        });
    }
};
