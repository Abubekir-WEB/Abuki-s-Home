
import jwt from "jsonwebtoken";
export default function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authorization header is missing or malformed"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        req.user = decoded;
        next();

    } catch (error) {
        console.error("JWT verification failed:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}
