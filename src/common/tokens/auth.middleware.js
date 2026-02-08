import jwt from "jsonwebtoken";
import userModel from "../../DB/models/user.model.js";
import * as db_service from "../../DB/DB.service.js";

export const auth = async (req, res, next) => {
    try {
        const { authorization } = req.headers;

        if (!authorization) {
            return res.status(401).json({ message: "token not provided" });
        }

        const token = authorization.split(" ")[1];
        const decoded = jwt.verify(token, "secret");

        const user = await db_service.findById({
            model: userModel,
            id: decoded.userId
        });

        if (!user) {
            return res.status(401).json({ message: "user not found" });
        }

        req.userId = user._id;
        req.user = user;

        next();
    } catch (error) {
        return res.status(401).json({ message: "invalid token" });
    }
};
