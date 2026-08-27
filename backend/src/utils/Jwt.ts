import jwt, { SignOptions } from "jsonwebtoken";

export interface JwtPayload {
    userId: string;
    role: string;
}
const JWT_SECRET = process.env.JWT_SECRET as string;
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"];

class JwtUtil {
    public generateAccessToken(
        payload: JwtPayload
    ) {
        return jwt.sign(
            payload,
            JWT_SECRET,
            {
                expiresIn: JWT_EXPIRES_IN
            }
        );
    }
    public verifyAccessToken(token: string) {
        return jwt.verify(
            token,
            JWT_SECRET
        ) as JwtPayload;
    }
}

export default new JwtUtil();