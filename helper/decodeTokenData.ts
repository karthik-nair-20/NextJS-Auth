import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function decodeTokenData(req: NextRequest) {
  const token = req.cookies.get("token")?.value || "";
  const decodeToken = jwt.verify(token, process.env.JWT_SECRET_KEY!) as { _id: string };
  return decodeToken._id;
}